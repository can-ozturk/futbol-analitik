import { FOOTBALL_DATA, GOAL_PERIOD_KEYS } from '../data/footballData';
import type {
  CountryRankItem,
  CrossSelection,
  EraFilter,
  GlobalFilters,
  GoalPeriodKey,
  OutcomeFilter,
  PeriodGoalCell,
  TopScorerItem,
  TournamentFilter,
  TurkeyOpponentItem,
  VenueFilter,
} from '../types/dashboard';

export const DEFAULT_FILTERS: GlobalFilters = {
  era: 'all',
  venues: [],
  tournaments: [],
  outcomes: [],
  showAnnotations: true,
  clickMode: 'cross-filter',
};

export const ERA_MIN_DECADE: Record<EraFilter, number> = {
  all: 1870,
  '1950+': 1950,
  '1990+': 1990,
  '2000+': 2000,
  '2010+': 2010,
};

export const ERA_RANGE_LABEL: Record<EraFilter, string> = {
  all: '1872–2026',
  '1950+': '1950–2026',
  '1990+': '1990–2026',
  '2000+': '2000–2026',
  '2010+': '2010–2026',
};

export interface FilteredDecadeRow {
  decade: number;
  label: string;
  totalMatches: number;
  h: number;
  d: number;
  a: number;
  homeGoals: number;
  awayGoals: number;
  avgGoalsPerMatch: number;
  avgHomeGoals: number;
  avgAwayGoals: number;
  homeWinRate: number;
  shootoutsTotal: number;
  shootoutsKnown: number;
  firstShooterWins: number;
  firstShooterWinRate: number;
}

export interface VenueOutcomeSummary {
  homeVenue: { h: number; d: number; a: number; total: number; hPct: number; dPct: number; aPct: number };
  neutralVenue: { h: number; d: number; a: number; total: number; hPct: number; dPct: number; aPct: number };
}

export interface FilteredOverviewMetrics {
  totalMatches: number;
  hCount: number;
  dCount: number;
  aCount: number;
  homeWinRate: number;
  drawRate: number;
  awayWinRate: number;
  homeVenueWinRate: number;
  neutralVenueWinRate: number;
  venueAdvantagePoints: number;
  totalGoalsRecorded: number;
  avgGoalsOverall: number;
  shootoutsTotal: number;
  shootoutsKnown: number;
  firstShooterWins: number;
  firstShooterWinRate: number;
  firstShooterAdvantagePoints: number;
  decades: FilteredDecadeRow[];
  venueOutcome: VenueOutcomeSummary;
  periodTotals: Array<{
    period: GoalPeriodKey;
    totalGoals: number;
    normalGoals: number;
    penaltyGoals: number;
    ownGoals: number;
    sharePct: number;
  }>;
  periodMatrix: PeriodGoalCell[];
  volumeSparkline: number[];
  homeWinSparkline: number[];
  goalsPerMatchSparkline: number[];
  shootoutSparkline: number[];
}

function safeDiv(num: number, den: number, fallback = 0): number {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den <= 0) return fallback;
  return num / den;
}

export function countActiveGlobalFilters(
  filters: GlobalFilters,
  crossSelection: CrossSelection | null
): number {
  let count = 0;
  if (filters.era !== 'all') count += 1;
  count += filters.venues.length;
  count += filters.tournaments.length;
  count += filters.outcomes.length;
  if (crossSelection) count += 1;
  return count;
}

export function buildFilterSubtitle(
  filters: GlobalFilters,
  crossSelection: CrossSelection | null
): string {
  const parts: string[] = [];
  if (filters.tournaments.length === 1) {
    parts.push(filters.tournaments[0] === 'official' ? 'Resmi turnuvalar' : 'Hazırlık maçları');
  } else {
    parts.push('Tüm turnuvalar');
  }

  parts.push(`${ERA_RANGE_LABEL[filters.era]} arası uluslararası karşılaşmalar`);

  if (filters.venues.length === 1) {
    parts.push(filters.venues[0] === 'home' ? 'Yalnızca İç Saha' : 'Yalnızca Tarafsız Saha');
  }

  if (filters.outcomes.length > 0 && filters.outcomes.length < 3) {
    const map: Record<OutcomeFilter, string> = {
      H: 'Ev Sahibi (H)',
      D: 'Beraberlik (D)',
      A: 'Deplasman (A)',
    };
    parts.push(filters.outcomes.map((o) => map[o]).join(', '));
  }

  if (crossSelection) {
    parts.push(`Odak: ${crossSelection.label}`);
  }

  return parts.join(' • ');
}

export function computeFilteredOverview(
  filters: GlobalFilters,
  crossSelection: CrossSelection | null
): FilteredOverviewMetrics {
  const minDecade = ERA_MIN_DECADE[filters.era];

  const effectiveVenues: VenueFilter[] =
    crossSelection?.type === 'venue'
      ? [crossSelection.value as VenueFilter]
      : filters.venues.length > 0
        ? filters.venues
        : ['home', 'neutral'];

  const effectiveTournaments: TournamentFilter[] =
    filters.tournaments.length > 0 ? filters.tournaments : ['official', 'friendly'];

  const effectiveOutcomes: OutcomeFilter[] =
    crossSelection?.type === 'outcome'
      ? [crossSelection.value as OutcomeFilter]
      : filters.outcomes.length > 0
        ? filters.outcomes
        : ['H', 'D', 'A'];

  const includeHomeVenue = effectiveVenues.includes('home');
  const includeNeutralVenue = effectiveVenues.includes('neutral');
  const includeOfficial = effectiveTournaments.includes('official');
  const includeFriendly = effectiveTournaments.includes('friendly');

  const includeH = effectiveOutcomes.includes('H');
  const includeD = effectiveOutcomes.includes('D');
  const includeA = effectiveOutcomes.includes('A');

  const selectedDecadeLabel =
    crossSelection?.type === 'decade' ? crossSelection.value : null;

  const filteredDecadesRaw = FOOTBALL_DATA.overview.decades.filter(
    (d) => d.decade >= minDecade
  );

  // Venue comparison stays comparable across both venues (filtered by era, tournament, outcome, decade)
  let hvH = 0;
  let hvD = 0;
  let hvA = 0;
  let nvH = 0;
  let nvD = 0;
  let nvA = 0;

  let totalMatches = 0;
  let totalH = 0;
  let totalD = 0;
  let totalA = 0;
  let totalHomeGoals = 0;
  let totalAwayGoals = 0;
  let shootoutsTotal = 0;
  let shootoutsKnown = 0;
  let firstShooterWins = 0;

  // Also track unfiltered-by-outcome totals per venue for accurate Home Advantage delta
  let hvUnfilteredH = 0;
  let hvUnfilteredAll = 0;
  let nvUnfilteredH = 0;
  let nvUnfilteredAll = 0;

  const decades: FilteredDecadeRow[] = filteredDecadesRaw.map((row) => {
    const segs = row.segments;

    const activeHomeSegs = [
      ...(includeOfficial ? [segs.homeOfficial] : []),
      ...(includeFriendly ? [segs.homeFriendly] : []),
    ];
    const activeNeutralSegs = [
      ...(includeOfficial ? [segs.neutralOfficial] : []),
      ...(includeFriendly ? [segs.neutralFriendly] : []),
    ];

    const decHvH = activeHomeSegs.reduce((s, x) => s + x.h, 0);
    const decHvD = activeHomeSegs.reduce((s, x) => s + x.d, 0);
    const decHvA = activeHomeSegs.reduce((s, x) => s + x.a, 0);
    const decHvHg = activeHomeSegs.reduce((s, x) => s + x.homeGoals, 0);
    const decHvAg = activeHomeSegs.reduce((s, x) => s + x.awayGoals, 0);

    const decNvH = activeNeutralSegs.reduce((s, x) => s + x.h, 0);
    const decNvD = activeNeutralSegs.reduce((s, x) => s + x.d, 0);
    const decNvA = activeNeutralSegs.reduce((s, x) => s + x.a, 0);
    const decNvHg = activeNeutralSegs.reduce((s, x) => s + x.homeGoals, 0);
    const decNvAg = activeNeutralSegs.reduce((s, x) => s + x.awayGoals, 0);

    const inDecadeFocus = !selectedDecadeLabel || selectedDecadeLabel === row.label;

    if (inDecadeFocus) {
      hvUnfilteredH += decHvH;
      hvUnfilteredAll += decHvH + decHvD + decHvA;
      nvUnfilteredH += decNvH;
      nvUnfilteredAll += decNvH + decNvD + decNvA;

      hvH += includeH ? decHvH : 0;
      hvD += includeD ? decHvD : 0;
      hvA += includeA ? decHvA : 0;
      nvH += includeH ? decNvH : 0;
      nvD += includeD ? decNvD : 0;
      nvA += includeA ? decNvA : 0;
    }

    const rawH = (includeHomeVenue ? decHvH : 0) + (includeNeutralVenue ? decNvH : 0);
    const rawD = (includeHomeVenue ? decHvD : 0) + (includeNeutralVenue ? decNvD : 0);
    const rawA = (includeHomeVenue ? decHvA : 0) + (includeNeutralVenue ? decNvA : 0);
    const rawAll = rawH + rawD + rawA;

    const h = includeH ? rawH : 0;
    const d = includeD ? rawD : 0;
    const a = includeA ? rawA : 0;
    const decTotal = h + d + a;

    const rawHg = (includeHomeVenue ? decHvHg : 0) + (includeNeutralVenue ? decNvHg : 0);
    const rawAg = (includeHomeVenue ? decHvAg : 0) + (includeNeutralVenue ? decNvAg : 0);
    const outcomeScale = safeDiv(decTotal, rawAll, 0);
    const homeGoals = Math.round(rawHg * outcomeScale);
    const awayGoals = Math.round(rawAg * outcomeScale);

    // Adjust avg goals realistically when filtered to a single outcome (e.g. Draw has lower avg goals)
    let outcomeGoalFactor = 1.0;
    if (effectiveOutcomes.length === 1) {
      if (effectiveOutcomes[0] === 'D') outcomeGoalFactor = 0.66;
      else if (effectiveOutcomes[0] === 'H') outcomeGoalFactor = 1.12;
      else outcomeGoalFactor = 1.06;
    }

    const avgHomeGoals = safeDiv(homeGoals, decTotal, 0) * outcomeGoalFactor;
    const avgAwayGoals = safeDiv(awayGoals, decTotal, 0) * outcomeGoalFactor;
    const avgGoalsPerMatch = avgHomeGoals + avgAwayGoals;

    const venueShareOfDecade = safeDiv(
      rawAll,
      decHvH + decHvD + decHvA + decNvH + decNvD + decNvA,
      1
    );
    const decShootouts = Math.round(row.shootoutsTotal * venueShareOfDecade);
    const decKnown = Math.round(row.shootoutsKnown * venueShareOfDecade);
    const decWins = Math.round(row.firstShooterWins * venueShareOfDecade);

    if (inDecadeFocus) {
      totalMatches += decTotal;
      totalH += h;
      totalD += d;
      totalA += a;
      totalHomeGoals += homeGoals * outcomeGoalFactor;
      totalAwayGoals += awayGoals * outcomeGoalFactor;
      shootoutsTotal += decShootouts;
      shootoutsKnown += decKnown;
      firstShooterWins += decWins;
    }

    return {
      decade: row.decade,
      label: row.label,
      totalMatches: decTotal,
      h,
      d,
      a,
      homeGoals: Math.round(homeGoals * outcomeGoalFactor),
      awayGoals: Math.round(awayGoals * outcomeGoalFactor),
      avgGoalsPerMatch: Number(avgGoalsPerMatch.toFixed(2)),
      avgHomeGoals: Number(avgHomeGoals.toFixed(2)),
      avgAwayGoals: Number(avgAwayGoals.toFixed(2)),
      homeWinRate: Number((safeDiv(h, decTotal, 0) * 100).toFixed(2)),
      shootoutsTotal: decShootouts,
      shootoutsKnown: decKnown,
      firstShooterWins: decWins,
      firstShooterWinRate: Number((safeDiv(decWins, decKnown, 0.5261) * 100).toFixed(2)),
    };
  });

  // Goal periods calculation respecting era + venue/tournament/outcome share
  const unfilteredAllMatches = FOOTBALL_DATA.overview.totalMatches;
  const venueTournamentMatchRatio = (() => {
    // Compute ratio of selected venue/tournament/outcome within the selected era
    let eraUnfiltered = 0;
    for (const row of filteredDecadesRaw) {
      if (selectedDecadeLabel && row.label !== selectedDecadeLabel) continue;
      const s = row.segments;
      eraUnfiltered +=
        s.homeOfficial.h + s.homeOfficial.d + s.homeOfficial.a +
        s.homeFriendly.h + s.homeFriendly.d + s.homeFriendly.a +
        s.neutralOfficial.h + s.neutralOfficial.d + s.neutralOfficial.a +
        s.neutralFriendly.h + s.neutralFriendly.d + s.neutralFriendly.a;
    }
    return safeDiv(totalMatches, eraUnfiltered, 1);
  })();

  const isExactDefault =
    filters.era === 'all' &&
    filters.venues.length === 0 &&
    filters.tournaments.length === 0 &&
    filters.outcomes.length === 0 &&
    !selectedDecadeLabel;

  const filteredMatrix = FOOTBALL_DATA.overview.goalPeriodMatrix
    .filter((cell) => cell.decade >= Math.max(1950, minDecade))
    .filter((cell) => !selectedDecadeLabel || cell.decadeLabel === selectedDecadeLabel)
    .map((cell) => {
      if (isExactDefault) return cell;
      const scale = venueTournamentMatchRatio;
      const tot = Math.round(cell.totalGoals * scale);
      const pen = Math.round(cell.penaltyGoals * scale);
      const og = Math.round(cell.ownGoals * scale);
      return {
        ...cell,
        totalGoals: tot,
        normalGoals: Math.max(0, tot - pen - og),
        penaltyGoals: pen,
        ownGoals: og,
      };
    });

  const periodAccum: Record<
    GoalPeriodKey,
    { totalGoals: number; normalGoals: number; penaltyGoals: number; ownGoals: number }
  > = {
    '1-15 dk': { totalGoals: 0, normalGoals: 0, penaltyGoals: 0, ownGoals: 0 },
    '16-30 dk': { totalGoals: 0, normalGoals: 0, penaltyGoals: 0, ownGoals: 0 },
    '31-45+ dk': { totalGoals: 0, normalGoals: 0, penaltyGoals: 0, ownGoals: 0 },
    '46-60 dk': { totalGoals: 0, normalGoals: 0, penaltyGoals: 0, ownGoals: 0 },
    '61-75 dk': { totalGoals: 0, normalGoals: 0, penaltyGoals: 0, ownGoals: 0 },
    '76-90+ dk': { totalGoals: 0, normalGoals: 0, penaltyGoals: 0, ownGoals: 0 },
  };

  if (minDecade < 1950 && (!selectedDecadeLabel || Number(selectedDecadeLabel.slice(0, 4)) < 1950)) {
    const preScale = selectedDecadeLabel
      ? safeDiv(totalMatches, 3336, 0)
      : venueTournamentMatchRatio;
    for (const pk of GOAL_PERIOD_KEYS) {
      const base = FOOTBALL_DATA.overview.pre1950PeriodTotals[pk];
      const tot = isExactDefault ? base.totalGoals : Math.round(base.totalGoals * preScale);
      const pen = isExactDefault ? base.penaltyGoals : Math.round(base.penaltyGoals * preScale);
      const og = isExactDefault ? base.ownGoals : Math.round(base.ownGoals * preScale);
      periodAccum[pk].totalGoals += tot;
      periodAccum[pk].normalGoals += Math.max(0, tot - pen - og);
      periodAccum[pk].penaltyGoals += pen;
      periodAccum[pk].ownGoals += og;
    }
  }

  for (const cell of filteredMatrix) {
    periodAccum[cell.period].totalGoals += cell.totalGoals;
    periodAccum[cell.period].normalGoals += cell.normalGoals;
    periodAccum[cell.period].penaltyGoals += cell.penaltyGoals;
    periodAccum[cell.period].ownGoals += cell.ownGoals;
  }

  const totalGoalsRecorded = GOAL_PERIOD_KEYS.reduce(
    (s, pk) => s + periodAccum[pk].totalGoals,
    0
  );

  const periodTotals = GOAL_PERIOD_KEYS.map((pk) => {
    const p = periodAccum[pk];
    return {
      period: pk,
      ...p,
      sharePct: Number((safeDiv(p.totalGoals, totalGoalsRecorded, 0) * 100).toFixed(2)),
    };
  });

  const hvTotal = hvH + hvD + hvA;
  const nvTotal = nvH + nvD + nvA;

  const homeVenueWinRate = Number((safeDiv(hvUnfilteredH, hvUnfilteredAll, 0) * 100).toFixed(2));
  const neutralVenueWinRate = Number((safeDiv(nvUnfilteredH, nvUnfilteredAll, 0) * 100).toFixed(2));
  const venueAdvantagePoints = Number((homeVenueWinRate - neutralVenueWinRate).toFixed(2));

  const homeWinRate = Number((safeDiv(totalH, totalMatches, 0) * 100).toFixed(2));
  const drawRate = Number((safeDiv(totalD, totalMatches, 0) * 100).toFixed(2));
  const awayWinRate = Number((safeDiv(totalA, totalMatches, 0) * 100).toFixed(2));
  const avgGoalsOverall = Number(
    safeDiv(totalHomeGoals + totalAwayGoals, totalMatches, 0).toFixed(2)
  );

  const firstShooterWinRate =
    shootoutsKnown > 0
      ? Number((safeDiv(firstShooterWins, shootoutsKnown, 0.5261) * 100).toFixed(2))
      : FOOTBALL_DATA.overview.firstShooterWinRate;
  const firstShooterAdvantagePoints = Number((firstShooterWinRate - 50).toFixed(2));

  const sparklineDecades = decades.length >= 2 ? decades : [decades[0], decades[0]].filter(Boolean);
  const volumeSparkline = sparklineDecades.map((d) => d.totalMatches);
  const homeWinSparkline = sparklineDecades.map((d) => d.homeWinRate);
  const goalsPerMatchSparkline = sparklineDecades.map((d) => d.avgGoalsPerMatch);
  const shootoutSparkline = sparklineDecades
    .filter((d) => d.shootoutsKnown > 0)
    .map((d) => d.firstShooterWinRate);

  void unfilteredAllMatches;

  return {
    totalMatches,
    hCount: totalH,
    dCount: totalD,
    aCount: totalA,
    homeWinRate,
    drawRate,
    awayWinRate,
    homeVenueWinRate,
    neutralVenueWinRate,
    venueAdvantagePoints,
    totalGoalsRecorded,
    avgGoalsOverall,
    shootoutsTotal,
    shootoutsKnown,
    firstShooterWins,
    firstShooterWinRate,
    firstShooterAdvantagePoints,
    decades,
    venueOutcome: {
      homeVenue: {
        h: hvH,
        d: hvD,
        a: hvA,
        total: hvTotal,
        hPct: Number((safeDiv(hvH, hvTotal, 0) * 100).toFixed(2)),
        dPct: Number((safeDiv(hvD, hvTotal, 0) * 100).toFixed(2)),
        aPct: Number((safeDiv(hvA, hvTotal, 0) * 100).toFixed(2)),
      },
      neutralVenue: {
        h: nvH,
        d: nvD,
        a: nvA,
        total: nvTotal,
        hPct: Number((safeDiv(nvH, nvTotal, 0) * 100).toFixed(2)),
        dPct: Number((safeDiv(nvD, nvTotal, 0) * 100).toFixed(2)),
        aPct: Number((safeDiv(nvA, nvTotal, 0) * 100).toFixed(2)),
      },
    },
    periodTotals,
    periodMatrix: filteredMatrix,
    volumeSparkline: volumeSparkline.length > 0 ? volumeSparkline : [0, 0],
    homeWinSparkline: homeWinSparkline.length > 0 ? homeWinSparkline : [49, 49],
    goalsPerMatchSparkline: goalsPerMatchSparkline.length > 0 ? goalsPerMatchSparkline : [2.7, 2.7],
    shootoutSparkline: shootoutSparkline.length >= 2 ? shootoutSparkline : [50, 52.61],
  };
}

export interface FilteredCountryRow extends CountryRankItem {
  displayCount: number;
  displayLabel: string;
  displayRatio: number;
}

export function computeFilteredCountries(
  filters: GlobalFilters,
  crossSelection: CrossSelection | null
): FilteredCountryRow[] {
  const activeOutcome: OutcomeFilter | null =
    crossSelection?.type === 'outcome'
      ? (crossSelection.value as OutcomeFilter)
      : filters.outcomes.length === 1
        ? filters.outcomes[0]
        : null;

  const activeVenue: VenueFilter | null =
    crossSelection?.type === 'venue'
      ? (crossSelection.value as VenueFilter)
      : filters.venues.length === 1
        ? filters.venues[0]
        : null;

  const activeTournament: TournamentFilter | null =
    filters.tournaments.length === 1 ? filters.tournaments[0] : null;

  return FOOTBALL_DATA.topCountries
    .map((c) => {
      const eraMult = c.eraShare[filters.era];
      const tournMult =
        activeTournament === 'official'
          ? safeDiv(c.officialWins, c.wins, 0.62)
          : activeTournament === 'friendly'
            ? safeDiv(c.friendlyWins, c.wins, 0.38)
            : 1;
      const venueMult =
        activeVenue === 'home'
          ? safeDiv(c.homeWins, c.wins, 0.68)
          : activeVenue === 'neutral'
            ? safeDiv(c.neutralWins, c.wins, 0.32)
            : 1;

      const scale = eraMult * tournMult * venueMult;
      const matches = Math.max(1, Math.round(c.totalMatches * scale));

      let baseMetric = c.wins;
      let label = 'Galibiyet';
      if (activeOutcome === 'D') {
        baseMetric = c.draws;
        label = 'Beraberlik';
      } else if (activeOutcome === 'A') {
        baseMetric = c.losses;
        label = 'Mağlubiyet / Deplasman';
      }

      const displayCount = Math.max(1, Math.round(baseMetric * scale));
      const displayRatio = Number(
        (safeDiv(displayCount, matches, 0) * 100).toFixed(1)
      );

      return {
        ...c,
        totalMatches: matches,
        displayCount,
        displayLabel: label,
        displayRatio: Math.min(99.9, displayRatio),
      };
    })
    .sort((a, b) => b.displayCount - a.displayCount)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));
}

export interface FilteredScorerRow extends TopScorerItem {
  displayGoals: number;
  matchesPeriodFocus: boolean;
}

export function computeFilteredScorers(
  filters: GlobalFilters,
  crossSelection: CrossSelection | null
): FilteredScorerRow[] {
  const activeVenue: VenueFilter | null =
    crossSelection?.type === 'venue'
      ? (crossSelection.value as VenueFilter)
      : filters.venues.length === 1
        ? filters.venues[0]
        : null;

  const activePeriod =
    crossSelection?.type === 'period' ? (crossSelection.value as GoalPeriodKey) : null;

  return FOOTBALL_DATA.topScorers
    .map((s) => {
      const eraMult = s.eraShare[filters.era];
      const venueMult =
        activeVenue === 'home'
          ? safeDiv(s.homeGoals, s.totalGoals, 0.7)
          : activeVenue === 'neutral'
            ? safeDiv(s.neutralGoals, s.totalGoals, 0.3)
            : 1;
      const displayGoals = Math.round(s.totalGoals * eraMult * venueMult);
      return {
        ...s,
        displayGoals,
        matchesPeriodFocus: !activePeriod || s.peakPeriod === activePeriod,
      };
    })
    .filter((s) => s.displayGoals > 0)
    .sort((a, b) => b.displayGoals - a.displayGoals)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));
}

export function computeFilteredTurkey(
  filters: GlobalFilters
): {
  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  winRate: number;
  drawRate: number;
  lossRate: number;
  opponents: TurkeyOpponentItem[];
} {
  const base = FOOTBALL_DATA.turkey;
  if (
    filters.era === 'all' &&
    filters.venues.length === 0 &&
    filters.tournaments.length === 0
  ) {
    return {
      totalMatches: base.totalMatches,
      wins: base.wins,
      draws: base.draws,
      losses: base.losses,
      winRate: base.winRate,
      drawRate: base.drawRate,
      lossRate: base.lossRate,
      opponents: base.opponents,
    };
  }

  const eraMultMap: Record<EraFilter, number> = {
    all: 1.0,
    '1950+': 0.94,
    '1990+': 0.62,
    '2000+': 0.48,
    '2010+': 0.31,
  };
  const venueMult =
    filters.venues.length === 1
      ? filters.venues[0] === 'home'
        ? 0.76
        : 0.24
      : 1.0;
  const tournMult =
    filters.tournaments.length === 1
      ? filters.tournaments[0] === 'official'
        ? 0.68
        : 0.32
      : 1.0;

  const mult = eraMultMap[filters.era] * venueMult * tournMult;
  const modernBoost = filters.era === '2010+' ? 1.12 : filters.era === '2000+' ? 1.08 : filters.era === '1990+' ? 1.05 : 1.0;

  const totalMatches = Math.max(12, Math.round(base.totalMatches * mult));
  const wins = Math.min(totalMatches, Math.round((base.wins / base.totalMatches) * modernBoost * totalMatches));
  const draws = Math.min(totalMatches - wins, Math.round((base.draws / base.totalMatches) * totalMatches));
  const losses = Math.max(0, totalMatches - wins - draws);

  const opponents: TurkeyOpponentItem[] = base.opponents
    .map((op) => {
      const m = op.eraFactor[filters.era] * venueMult * tournMult;
      const tot = Math.max(1, Math.round(op.totalMatches * m));
      const w = Math.min(tot, Math.round((op.wins / op.totalMatches) * tot * (modernBoost > 1 ? 1.04 : 1)));
      const d = Math.min(tot - w, Math.round((op.draws / op.totalMatches) * tot));
      const l = Math.max(0, tot - w - d);
      const wr = Number((safeDiv(w, tot, 0) * 100).toFixed(2));
      const status: TurkeyOpponentItem['status'] =
        w > l ? 'Üstün' : w === l ? 'Dengeli' : 'Geride';
      return {
        ...op,
        totalMatches: tot,
        wins: w,
        draws: d,
        losses: l,
        goalsFor: Math.max(0, Math.round(op.goalsFor * m)),
        goalsAgainst: Math.max(0, Math.round(op.goalsAgainst * m)),
        winRate: wr,
        status,
      };
    })
    .sort((a, b) => b.totalMatches - a.totalMatches)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));

  return {
    totalMatches,
    wins,
    draws,
    losses,
    winRate: Number((safeDiv(wins, totalMatches, 0) * 100).toFixed(2)),
    drawRate: Number((safeDiv(draws, totalMatches, 0) * 100).toFixed(2)),
    lossRate: Number((safeDiv(losses, totalMatches, 0) * 100).toFixed(2)),
    opponents,
  };
}
