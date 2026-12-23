import { FOOTBALL_DATA } from '../data/footballData';
import type {
  CountryRankItem,
  FeatureImportanceItem,
  GoalPeriodKey,
  InspectorPayload,
  ModelKey,
  OutcomeFilter,
  TopScorerItem,
  TurkeyOpponentItem,
  VenueFilter,
} from '../types/dashboard';
import type { FilteredDecadeRow, FilteredOverviewMetrics } from './filterEngine';
import {
  formatTrDecimal,
  formatTrInt,
  formatTrPercent,
  formatTrSignedDelta,
  formatTrSignedPoints,
} from './formatters';

export function buildDecadeInspector(
  decadeRow: FilteredDecadeRow,
  overview: FilteredOverviewMetrics
): InspectorPayload {
  const rawDecade = FOOTBALL_DATA.overview.decades.find((d) => d.decade === decadeRow.decade);
  const sharePct = overview.totalMatches > 0 ? (decadeRow.totalMatches / overview.totalMatches) * 100 : 0;
  const deltaGoals = decadeRow.avgGoalsPerMatch - overview.avgGoalsOverall;
  const topNations = rawDecade?.topNations ?? [];

  return {
    id: `decade-${decadeRow.decade}`,
    breadcrumb: 'Genel Bakış › Dönemsel Gol Trendi',
    title: `${decadeRow.label} Uluslararası Futbol Analizi`,
    categoryLabel: 'On Yıllık Dönem',
    categoryColor: '#6366F1',
    subtitle: `${decadeRow.label} döneminde oynanan ${formatTrInt(decadeRow.totalMatches)} uluslararası maçın skor, sonuç ve lider ülke kırılımı.`,
    kpis: [
      { label: 'Dönem Maç Hacmi', value: formatTrInt(decadeRow.totalMatches), accent: '#F8FAFC' },
      { label: 'Veri Seti Payı', value: formatTrPercent(sharePct, 1), accent: '#6366F1' },
      {
        label: 'Genel Gol Ort. Farkı',
        value: `${formatTrSignedDelta(deltaGoals, 2)} gol`,
        deltaTone: deltaGoals >= 0 ? 'positive' : 'negative',
      },
    ],
    primaryChartTitle: `${decadeRow.label} Maç Sonuç Dağılımı`,
    primaryChartModeLabels: ['Adet', 'Oran (%)'],
    primarySeries: [
      {
        label: 'Ev Sahibi (H)',
        countValue: decadeRow.h,
        pctValue: decadeRow.totalMatches > 0 ? Number(((decadeRow.h / decadeRow.totalMatches) * 100).toFixed(2)) : 0,
        color: '#10B981',
        highlighted: true,
      },
      {
        label: 'Beraberlik (D)',
        countValue: decadeRow.d,
        pctValue: decadeRow.totalMatches > 0 ? Number(((decadeRow.d / decadeRow.totalMatches) * 100).toFixed(2)) : 0,
        color: '#F59E0B',
      },
      {
        label: 'Deplasman (A)',
        countValue: decadeRow.a,
        pctValue: decadeRow.totalMatches > 0 ? Number(((decadeRow.a / decadeRow.totalMatches) * 100).toFixed(2)) : 0,
        color: '#F43F5E',
      },
    ],
    drilldownTitle: `${decadeRow.label} Döneminin En Golcü ve Lider Ülkeleri (Maç Başı Gol)`,
    drilldownType: 'bar',
    drilldownData: topNations.map((n, i) => ({
      label: `${n.name} (${formatTrInt(n.wins)} G)`,
      value: n.goalsPerMatch,
      color: i === 0 ? '#6366F1' : i === 1 ? '#14B8A6' : '#8B5CF6',
      unit: 'gol/maç',
    })),
    insights: [
      `${decadeRow.label} döneminde maç başına ortalama ${formatTrDecimal(decadeRow.avgGoalsPerMatch, 2)} gol kaydedildi (Ev Sahibi: ${formatTrDecimal(decadeRow.avgHomeGoals, 2)} • Deplasman: ${formatTrDecimal(decadeRow.avgAwayGoals, 2)}).`,
      `Ev sahibi galibiyet oranı bu dönemde ${formatTrPercent(decadeRow.homeWinRate, 2)} seviyesinde gerçekleşti.`,
      decadeRow.shootoutsTotal > 0
        ? `Bu dönemde ${formatTrInt(decadeRow.shootoutsTotal)} penaltı serisi oynandı; bilinen serilerde ilk vuruş avantajı ${formatTrPercent(decadeRow.firstShooterWinRate, 2)} oldu.`
        : 'Penaltı serisi uygulaması 1970 öncesinde henüz FIFA turnuvalarında standartlaşmamıştı.',
    ],
    applyFilterAction: {
      label: `${decadeRow.label} Dönemini Çapraz Filtre Olarak Uygula`,
      patch: {},
      crossSelection: {
        type: 'decade',
        value: decadeRow.label,
        label: decadeRow.label,
        color: '#6366F1',
      },
    },
  };
}

export function buildVenueOutcomeInspector(
  venue: VenueFilter,
  outcome: OutcomeFilter | null,
  overview: FilteredOverviewMetrics
): InspectorPayload {
  const isNeutral = venue === 'neutral';
  const stats = isNeutral ? overview.venueOutcome.neutralVenue : overview.venueOutcome.homeVenue;
  const totalAll = overview.venueOutcome.homeVenue.total + overview.venueOutcome.neutralVenue.total;
  const sharePct = totalAll > 0 ? (stats.total / totalAll) * 100 : 0;
  const winRateDelta = isNeutral
    ? -overview.venueAdvantagePoints
    : overview.venueAdvantagePoints;

  const outcomeNameMap: Record<OutcomeFilter, string> = {
    H: 'Ev Sahibi Galibiyeti (H)',
    D: 'Beraberlik (D)',
    A: 'Deplasman Galibiyeti (A)',
  };

  const title = outcome
    ? `${isNeutral ? 'Tarafsız Saha' : 'İç Saha'} — ${outcomeNameMap[outcome]}`
    : `${isNeutral ? 'Tarafsız Saha' : 'İç Saha'} Maç Sonuç Analizi`;

  const decadeEvolution = overview.decades.map((d) => {
    const raw = FOOTBALL_DATA.overview.decades.find((x) => x.decade === d.decade);
    if (!raw) return { label: d.label, value: 0 };
    const s = isNeutral
      ? {
          h: raw.segments.neutralOfficial.h + raw.segments.neutralFriendly.h,
          d: raw.segments.neutralOfficial.d + raw.segments.neutralFriendly.d,
          a: raw.segments.neutralOfficial.a + raw.segments.neutralFriendly.a,
        }
      : {
          h: raw.segments.homeOfficial.h + raw.segments.homeFriendly.h,
          d: raw.segments.homeOfficial.d + raw.segments.homeFriendly.d,
          a: raw.segments.homeOfficial.a + raw.segments.homeFriendly.a,
        };
    const tot = s.h + s.d + s.a;
    const targetVal = outcome === 'D' ? s.d : outcome === 'A' ? s.a : s.h;
    return {
      label: d.label,
      value: tot > 0 ? Number(((targetVal / tot) * 100).toFixed(1)) : 0,
      unit: '%',
    };
  });

  return {
    id: `venue-${venue}-${outcome ?? 'all'}`,
    breadcrumb: 'Genel Bakış › Saha Avantajı & Sonuçlar',
    title,
    categoryLabel: isNeutral ? 'Tarafsız Saha' : 'İç Saha',
    categoryColor: isNeutral ? '#06B6D4' : '#6366F1',
    subtitle: 'İç saha ve tarafsız saha koşullarının ev sahibi, beraberlik ve deplasman oranlarına yapısal etkisi.',
    kpis: [
      {
        label: outcome ? `${outcomeNameMap[outcome]}` : 'Saha Maç Hacmi',
        value: formatTrInt(
          outcome === 'H' ? stats.h : outcome === 'D' ? stats.d : outcome === 'A' ? stats.a : stats.total
        ),
        accent: '#F8FAFC',
      },
      { label: 'Toplam Maç Payı', value: formatTrPercent(sharePct, 1), accent: isNeutral ? '#06B6D4' : '#6366F1' },
      {
        label: 'Ev Sahibi Avantaj Farkı',
        value: formatTrSignedPoints(winRateDelta, 2),
        deltaTone: winRateDelta >= 0 ? 'positive' : 'negative',
      },
    ],
    primaryChartTitle: `${isNeutral ? 'Tarafsız Saha' : 'İç Saha'} Sonuç Kırılımı`,
    primaryChartModeLabels: ['Adet', 'Oran (%)'],
    primarySeries: [
      {
        label: 'Ev Sahibi (H)',
        countValue: stats.h,
        pctValue: stats.hPct,
        color: '#10B981',
        highlighted: !outcome || outcome === 'H',
      },
      {
        label: 'Beraberlik (D)',
        countValue: stats.d,
        pctValue: stats.dPct,
        color: '#F59E0B',
        highlighted: outcome === 'D',
      },
      {
        label: 'Deplasman (A)',
        countValue: stats.a,
        pctValue: stats.aPct,
        color: '#F43F5E',
        highlighted: outcome === 'A',
      },
    ],
    drilldownTitle: `${isNeutral ? 'Tarafsız Sahada' : 'İç Sahada'} ${outcome ? outcomeNameMap[outcome] : 'Ev Sahibi Galibiyeti'} Oranının On Yıllık Seyri (%)`,
    drilldownType: 'line',
    drilldownData: decadeEvolution,
    insights: [
      `İç sahada ev sahibi galibiyet oranı ${formatTrPercent(overview.homeVenueWinRate, 2)} iken tarafsız sahada ${formatTrPercent(overview.neutralVenueWinRate, 2)} seviyesine geriliyor.`,
      `Seyirci desteği, seyahat yorgunluğu ve saha alışkanlığı toplam ${formatTrSignedPoints(overview.venueAdvantagePoints, 2)} istatistiksel iç saha avantajı üretiyor.`,
      'Beraberlik oranı her iki saha koşulunda da yaklaşık %22,4–%22,8 bandında kalarak saha faktöründen neredeyse bağımsız davranıyor.',
    ],
    applyFilterAction: {
      label: isNeutral ? 'Tarafsız Saha Filtresini Global Uygula' : 'İç Saha Filtresini Global Uygula',
      patch: { venues: [venue] },
      crossSelection: outcome
        ? {
            type: 'outcome',
            value: outcome,
            label: outcomeNameMap[outcome],
            color: outcome === 'H' ? '#10B981' : outcome === 'D' ? '#F59E0B' : '#F43F5E',
          }
        : null,
    },
  };
}

export function buildPeriodInspector(
  period: GoalPeriodKey,
  overview: FilteredOverviewMetrics,
  focusDecade?: string
): InspectorPayload {
  const row = overview.periodTotals.find((p) => p.period === period) ?? overview.periodTotals[5];
  const avgPerPeriod = overview.totalGoalsRecorded / 6;
  const deltaGoals = row.totalGoals - avgPerPeriod;
  const deltaPct = avgPerPeriod > 0 ? (deltaGoals / avgPerPeriod) * 100 : 0;

  const normalPct = row.totalGoals > 0 ? (row.normalGoals / row.totalGoals) * 100 : 0;
  const penaltyPct = row.totalGoals > 0 ? (row.penaltyGoals / row.totalGoals) * 100 : 0;
  const ownPct = row.totalGoals > 0 ? (row.ownGoals / row.totalGoals) * 100 : 0;

  return {
    id: `period-${period}-${focusDecade ?? 'all'}`,
    breadcrumb: 'Genel Bakış › Gol Dakika Analizi',
    title: focusDecade ? `${period} • ${focusDecade} Gol Yoğunluğu` : `${period} Maç Periyodu Gol Analizi`,
    categoryLabel: '15 Dakikalık Periyot',
    categoryColor: '#6366F1',
    subtitle: `${period} aralığında kaydedilen ${formatTrInt(row.totalGoals)} golün normal oyun, penaltı ve kendi kalesine dağılımı.`,
    kpis: [
      { label: 'Periyot Toplam Golü', value: formatTrInt(row.totalGoals), accent: '#F8FAFC' },
      { label: 'Tüm Goller İçindeki Pay', value: formatTrPercent(row.sharePct, 2), accent: '#6366F1' },
      {
        label: 'Periyot Ort. Sapması',
        value: `${formatTrSignedDelta(deltaPct, 1)}%`,
        deltaTone: deltaPct >= 0 ? 'positive' : 'negative',
      },
    ],
    primaryChartTitle: 'Tüm 15 Dakikalık Periyotlarla Karşılaştırma',
    primaryChartModeLabels: ['Gol Adedi', 'Pay (%)'],
    primarySeries: overview.periodTotals.map((p) => ({
      label: p.period,
      countValue: p.totalGoals,
      pctValue: p.sharePct,
      color: p.period === period ? '#6366F1' : '#313956',
      highlighted: p.period === period,
    })),
    drilldownTitle: `${period} Aralığında Gol Türü Dağılımı (Normal • Penaltı • Kendi Kalesine)`,
    drilldownType: 'bar',
    drilldownData: [
      { label: `Akan Oyun / Normal (${formatTrPercent(normalPct, 1)})`, value: row.normalGoals, color: '#6366F1', unit: 'gol' },
      { label: `Penaltı (${formatTrPercent(penaltyPct, 1)})`, value: row.penaltyGoals, color: '#F59E0B', unit: 'gol' },
      { label: `Kendi Kalesine (${formatTrPercent(ownPct, 1)})`, value: row.ownGoals, color: '#F43F5E', unit: 'gol' },
    ],
    insights: [
      period === '76-90+ dk'
        ? `76-90+ dk dilimi toplam gollerin ${formatTrPercent(row.sharePct, 2)}’ini oluşturarak maçın en yüksek skor üretim penceresi oluyor (uzatma dakikaları + yorgunluk + risk alma etkisi).`
        : `${period} aralığı tüm gollerin ${formatTrPercent(row.sharePct, 2)}’ini temsil ediyor; toplam ${formatTrInt(row.totalGoals)} gol kaydedildi.`,
      `Bu periyotta atılan gollerin ${formatTrPercent(penaltyPct, 1)}’i penaltıdan (${formatTrInt(row.penaltyGoals)} gol), ${formatTrPercent(ownPct, 1)}’i kendi kalesine gollerden (${formatTrInt(row.ownGoals)} gol) geliyor.`,
      '2018 VAR sonrası uzatma sürelerinin uzaması özellikle 31-45+ dk ve 76-90+ dk periyotlarındaki gol yoğunluğunu belirgin biçimde yukarı çekti.',
    ],
    applyFilterAction: {
      label: `${period} Periyodunu Aktif Odak Olarak Sabitle`,
      patch: {},
      crossSelection: {
        type: 'period',
        value: period,
        label: period,
        color: '#6366F1',
      },
    },
  };
}

export function buildCountryInspector(country: CountryRankItem): InspectorPayload {
  const decadeLabels = ["1950'ler", "1960'lar", "1970'ler", "1980'ler", "1990'lar", "2000'ler", "2010'lar", "2020'ler"];
  const deltaVsGlobal = country.winRate - 49.01;

  return {
    id: `country-${country.code}`,
    breadcrumb: 'Genel Bakış › Tarihin Lider Ülkeleri',
    title: `${country.name} A Milli Takımı Tarihsel Özeti`,
    categoryLabel: country.confederation,
    categoryColor: '#10B981',
    subtitle: `${formatTrInt(country.totalMatches)} karşılaşmada ${formatTrInt(country.wins)} galibiyet ile tüm zamanların #${country.rank}. sırasında.`,
    kpis: [
      { label: 'Toplam Galibiyet', value: formatTrInt(country.wins), accent: '#10B981' },
      { label: 'Galibiyet Oranı', value: formatTrPercent(country.winRate, 2), accent: '#6366F1' },
      {
        label: 'Global Ort. Farkı',
        value: formatTrSignedPoints(deltaVsGlobal, 2),
        deltaTone: deltaVsGlobal >= 0 ? 'positive' : 'negative',
      },
    ],
    primaryChartTitle: `${country.name} Kariyer Sonuç Dağılımı`,
    primaryChartModeLabels: ['Maç Adedi', 'Oran (%)'],
    primarySeries: [
      {
        label: 'Galibiyet',
        countValue: country.wins,
        pctValue: Number(((country.wins / country.totalMatches) * 100).toFixed(1)),
        color: '#10B981',
        highlighted: true,
      },
      {
        label: 'Beraberlik',
        countValue: country.draws,
        pctValue: Number(((country.draws / country.totalMatches) * 100).toFixed(1)),
        color: '#F59E0B',
      },
      {
        label: 'Mağlubiyet',
        countValue: country.losses,
        pctValue: Number(((country.losses / country.totalMatches) * 100).toFixed(1)),
        color: '#F43F5E',
      },
    ],
    drilldownTitle: 'Modern Dönem On Yıllık Galibiyet Seyri (1950–2020)',
    drilldownType: 'line',
    drilldownData: country.decadeTrend.map((val, idx) => ({
      label: decadeLabels[idx] ?? `${1950 + idx * 10}`,
      value: val,
      unit: 'galibiyet',
    })),
    insights: [
      country.highlightNote,
      `İç sahada ${formatTrInt(country.homeWins)}, tarafsız sahada ${formatTrInt(country.neutralWins)} galibiyet elde etti (Resmi: ${formatTrInt(country.officialWins)} • Hazırlık: ${formatTrInt(country.friendlyWins)}).`,
      `Maç başına ortalama ${formatTrDecimal(country.avgGoalsFor, 2)} gol üretim ortalamasıyla tarihsel elit grupta yer alıyor.`,
    ],
  };
}

export function buildScorerInspector(scorer: TopScorerItem): InspectorPayload {
  const decadeLabels = ["1950'ler", "1960'lar", "1970'ler", "1980'ler", "1990'lar", "2000'ler", "2010'lar", "2020'ler"];
  const penShare = scorer.totalGoals > 0 ? (scorer.penaltyGoals / scorer.totalGoals) * 100 : 0;

  return {
    id: `scorer-${scorer.name}`,
    breadcrumb: 'Genel Bakış › Tarihin En Golcü Futbolcuları',
    title: `${scorer.name} (${scorer.country})`,
    categoryLabel: scorer.activeSpan,
    categoryColor: '#8B5CF6',
    subtitle: `Kendi kalesine goller hariç uluslararası resmi kayıtlarda ${formatTrInt(scorer.totalGoals)} gol ile #${scorer.rank}. sırada.`,
    kpis: [
      { label: 'Toplam Resmi Gol', value: formatTrInt(scorer.totalGoals), accent: '#F8FAFC' },
      { label: 'Gol / Maç Verimliliği', value: formatTrDecimal(scorer.goalsPerMatch, 2), accent: '#8B5CF6' },
      {
        label: 'Penaltı Payı',
        value: formatTrPercent(penShare, 1),
        deltaTone: 'neutral',
      },
    ],
    primaryChartTitle: 'Gol Tipi ve Saha Kırılımı',
    primaryChartModeLabels: ['Gol Adedi', 'Pay (%)'],
    primarySeries: [
      {
        label: 'Akan Oyun Golü',
        countValue: scorer.normalGoals,
        pctValue: Number(((scorer.normalGoals / scorer.totalGoals) * 100).toFixed(1)),
        color: '#6366F1',
        highlighted: true,
      },
      {
        label: 'Penaltı Golü',
        countValue: scorer.penaltyGoals,
        pctValue: Number(penShare.toFixed(1)),
        color: '#F59E0B',
      },
      {
        label: 'İç Saha Golleri',
        countValue: scorer.homeGoals,
        pctValue: Number(((scorer.homeGoals / scorer.totalGoals) * 100).toFixed(1)),
        color: '#10B981',
      },
      {
        label: 'Tarafsız Saha',
        countValue: scorer.neutralGoals,
        pctValue: Number(((scorer.neutralGoals / scorer.totalGoals) * 100).toFixed(1)),
        color: '#06B6D4',
      },
    ],
    drilldownTitle: 'On Yıllık Gol Üretim Grafiği',
    drilldownType: 'line',
    drilldownData: scorer.decadeTrend
      .map((val, idx) => ({ label: decadeLabels[idx], value: val, unit: 'gol' }))
      .filter((x) => x.value > 0),
    insights: [
      scorer.highlightNote,
      `En verimli skor dilimi ${scorer.peakPeriod} periyodu oldu; toplam ${formatTrInt(scorer.matchesScoredIn)} farklı karşılaşmada fileleri havalandırdı.`,
      `Gollerinin ${formatTrPercent((scorer.neutralGoals / scorer.totalGoals) * 100, 1)}’ini tarafsız sahadaki büyük turnuvalarda kaydetti.`,
    ],
  };
}

export function buildTurkeyOpponentInspector(opponent: TurkeyOpponentItem): InspectorPayload {
  const deltaVsTurkeyAvg = opponent.winRate - FOOTBALL_DATA.turkey.winRate;
  const goalDiff = opponent.goalsFor - opponent.goalsAgainst;

  return {
    id: `turkey-vs-${opponent.opponent}`,
    breadcrumb: 'Türkiye & Takımlar › İkili Rekabet İncelemesi',
    title: `Türkiye vs. ${opponent.opponent}`,
    categoryLabel: opponent.status,
    categoryColor:
      opponent.status === 'Üstün' ? '#10B981' : opponent.status === 'Dengeli' ? '#F59E0B' : '#F43F5E',
    subtitle: `${opponent.firstMatchYear}–${opponent.lastMatchYear} arasında oynanan ${formatTrInt(opponent.totalMatches)} uluslararası karşılaşmanın kapsamlı bilançosu.`,
    kpis: [
      { label: 'Toplam Karşılaşma', value: formatTrInt(opponent.totalMatches), accent: '#F8FAFC' },
      { label: 'Türkiye Galibiyet %', value: formatTrPercent(opponent.winRate, 2), accent: '#10B981' },
      {
        label: 'Milli Ort. Farkı',
        value: formatTrSignedPoints(deltaVsTurkeyAvg, 2),
        deltaTone: deltaVsTurkeyAvg >= 0 ? 'positive' : 'negative',
      },
    ],
    primaryChartTitle: `Türkiye – ${opponent.opponent} Sonuç Dağılımı`,
    primaryChartModeLabels: ['Maç Adedi', 'Oran (%)'],
    primarySeries: [
      {
        label: 'Türkiye Galibiyeti',
        countValue: opponent.wins,
        pctValue: Number(((opponent.wins / opponent.totalMatches) * 100).toFixed(1)),
        color: '#10B981',
        highlighted: opponent.status === 'Üstün',
      },
      {
        label: 'Beraberlik',
        countValue: opponent.draws,
        pctValue: Number(((opponent.draws / opponent.totalMatches) * 100).toFixed(1)),
        color: '#F59E0B',
        highlighted: opponent.status === 'Dengeli',
      },
      {
        label: 'Rakip Galibiyeti',
        countValue: opponent.losses,
        pctValue: Number(((opponent.losses / opponent.totalMatches) * 100).toFixed(1)),
        color: '#F43F5E',
        highlighted: opponent.status === 'Geride',
      },
    ],
    drilldownTitle: 'Son 6 Karşılaşma Performans İvmesi (0: M • 1: B • 2: G)',
    drilldownType: 'bar',
    drilldownData: opponent.recentForm.map((val, idx) => ({
      label: `Maç ${idx + 1}`,
      value: val === 2 ? 3 : val === 1 ? 1 : 0.25,
      color: val === 2 ? '#10B981' : val === 1 ? '#F59E0B' : '#F43F5E',
      unit: val === 2 ? 'Galibiyet (3 puan)' : val === 1 ? 'Beraberlik (1 puan)' : 'Mağlubiyet (0 puan)',
    })),
    insights: [
      opponent.memorableNote,
      `Toplam gol dengesi: Türkiye ${formatTrInt(opponent.goalsFor)} gol attı, ${formatTrInt(opponent.goalsAgainst)} gol yedi (Averaj: ${goalDiff > 0 ? `+${goalDiff}` : `${goalDiff}`}).`,
      `Türkiye’nin tüm maçlardaki %40,09 genel galibiyet ortalamasına kıyasla bu rekabette ${formatTrSignedPoints(deltaVsTurkeyAvg, 2)} fark oluştu.`,
    ],
  };
}

export function buildConfusionCellInspector(
  modelKey: ModelKey,
  cellKey: 'tn' | 'fp' | 'fn' | 'tp'
): InspectorPayload {
  const model = FOOTBALL_DATA.modeling.models[modelKey];
  const cm = model.confusion;
  const total = cm.tn + cm.fp + cm.fn + cm.tp;

  const meta = {
    tn: {
      title: 'Doğru Negatif (TN) — İsabetli Puan Kaybı Tahmini',
      short: 'Doğru Negatif (TN)',
      count: cm.tn,
      color: '#6366F1',
      tone: 'positive' as const,
      explanation:
        'Ev sahibinin kazanamadığı (beraberlik veya mağlubiyet) maçları model doğru biçimde "Puan Kaybı (0)" olarak yakaladı.',
      secondInsight: `Gerçek Puan Kaybı (4.901 maç) içinde modelin yakalama gücü (Recall) ${formatTrPercent((cm.tn / (cm.tn + cm.fp)) * 100, 1)} oldu.`,
    },
    tp: {
      title: 'Doğru Pozitif (TP) — İsabetli Ev Sahibi Galibiyeti Tahmini',
      short: 'Doğru Pozitif (TP)',
      count: cm.tp,
      color: '#10B981',
      tone: 'positive' as const,
      explanation:
        'Ev sahibinin kazandığı karşılaşmaları model yüksek güvenle "Ev Sahibi Galibiyeti (1)" sınıfına atadı.',
      secondInsight: `Gerçek Ev Sahibi Galibiyetleri (4.451 maç) içinde modelin duyarlılığı (Recall) ${formatTrPercent((cm.tp / (cm.tp + cm.fn)) * 100, 1)} seviyesinde.`,
    },
    fp: {
      title: 'Yanlış Pozitif (FP) — Aşırı İyimser Ev Sahibi Tahmini',
      short: 'Yanlış Pozitif (FP)',
      count: cm.fp,
      color: '#F59E0B',
      tone: 'negative' as const,
      explanation:
        'Model ev sahibi galibiyeti bekledi ancak maç beraberlik veya deplasman sürpriziyle sonuçlandı (Tip I Hata).',
      secondInsight:
        'Futboldaki sürpriz beraberlikler ve kırmızı kart / penaltı gibi maç içi şoklar bu hatanın ana kaynağını oluşturuyor.',
    },
    fn: {
      title: 'Yanlış Negatif (FN) — Kaçırılan Ev Sahibi Galibiyeti',
      short: 'Yanlış Negatif (FN)',
      count: cm.fn,
      color: '#F43F5E',
      tone: 'negative' as const,
      explanation:
        'Model ev sahibinin puan kaybedeceğini öngördü ancak ev sahibi beklenenden güçlü bir performansla sahadan galip ayrıldı (Tip II Hata).',
      secondInsight:
        'Özellikle tarihsel olarak daha düşük form ortalamasına sahip takımların iç saha çıkışları bu hücrede yoğunlaşıyor.',
    },
  }[cellKey];

  const sharePct = (meta.count / total) * 100;
  const isCorrect = cellKey === 'tn' || cellKey === 'tp';

  return {
    id: `cm-${modelKey}-${cellKey}`,
    breadcrumb: `Modelleme & ML › ${model.shortName} Hata Matrisi`,
    title: meta.title,
    categoryLabel: isCorrect ? 'Doğru Tahmin' : 'Sınıflandırma Hatası',
    categoryColor: meta.color,
    subtitle: `${model.name} test setinde (${formatTrInt(total)} maç • 16.06.2017 sonrası) elde edilen kesin sınıflandırma dökümü.`,
    kpis: [
      { label: 'Hücredeki Maç Sayısı', value: formatTrInt(meta.count), accent: meta.color },
      { label: 'Test Seti Payı', value: formatTrPercent(sharePct, 2), accent: '#F8FAFC' },
      {
        label: 'Model Doğruluğu',
        value: formatTrPercent(model.accuracy, 2),
        deltaTone: meta.tone,
      },
    ],
    primaryChartTitle: `${model.shortName} Hata Matrisi 4 Hücre Karşılaştırması`,
    primaryChartModeLabels: ['Maç Adedi', 'Oran (%)'],
    primarySeries: [
      { label: 'Doğru Negatif (TN)', countValue: cm.tn, pctValue: Number(((cm.tn / total) * 100).toFixed(1)), color: '#6366F1', highlighted: cellKey === 'tn' },
      { label: 'Doğru Pozitif (TP)', countValue: cm.tp, pctValue: Number(((cm.tp / total) * 100).toFixed(1)), color: '#10B981', highlighted: cellKey === 'tp' },
      { label: 'Yanlış Pozitif (FP)', countValue: cm.fp, pctValue: Number(((cm.fp / total) * 100).toFixed(1)), color: '#F59E0B', highlighted: cellKey === 'fp' },
      { label: 'Yanlış Negatif (FN)', countValue: cm.fn, pctValue: Number(((cm.fn / total) * 100).toFixed(1)), color: '#F43F5E', highlighted: cellKey === 'fn' },
    ],
    drilldownTitle: 'Sınıf Bazlı Precision • Recall • F1-Skor Kırılımı (%)',
    drilldownType: 'bar',
    drilldownData: [
      { label: 'Sınıf 0 Precision', value: Math.round(model.classes[0].precision * 100), color: '#6366F1', unit: '%' },
      { label: 'Sınıf 0 Recall', value: Math.round(model.classes[0].recall * 100), color: '#818CF8', unit: '%' },
      { label: 'Sınıf 1 Precision', value: Math.round(model.classes[1].precision * 100), color: '#10B981', unit: '%' },
      { label: 'Sınıf 1 Recall', value: Math.round(model.classes[1].recall * 100), color: '#34D399', unit: '%' },
    ],
    insights: [
      meta.explanation,
      meta.secondInsight,
      `${model.shortName}, %52,41’lik çoğunluk sınıfı baseline’ına karşı ${formatTrSignedPoints(model.accuracyVsBaseline, 2)} net doğruluk kazanımı sağlıyor.`,
    ],
  };
}

export function buildFeatureInspector(feature: FeatureImportanceItem): InspectorPayload {
  const top10 = FOOTBALL_DATA.modeling.features;
  const avgPct = 10;
  const deltaVsAvg = feature.normalizedPct - avgPct;

  return {
    id: `feature-${feature.columnName}`,
    breadcrumb: 'Modelleme & ML › Öznitelik Önemi',
    title: `${feature.turkishLabel}`,
    categoryLabel: feature.columnName,
    categoryColor: '#6366F1',
    subtitle: `Kronolojik veri sızıntısı olmadan üretilen #${feature.rank}. en etkili tahmin değişkeni (${feature.category}).`,
    kpis: [
      { label: 'LightGBM Önem Skoru', value: formatTrInt(feature.importance), accent: '#6366F1' },
      { label: 'Toplam Ağırlık Payı', value: formatTrPercent(feature.normalizedPct, 1), accent: '#F8FAFC' },
      {
        label: 'Ortalama Pay Farkı',
        value: formatTrSignedPoints(deltaVsAvg, 1),
        deltaTone: deltaVsAvg >= 0 ? 'positive' : 'neutral',
      },
    ],
    primaryChartTitle: 'Tüm 10 Öznitelik İçindeki Göreli Ağırlığı',
    primaryChartModeLabels: ['Önem Skoru', 'Pay (%)'],
    primarySeries: top10.slice(0, 6).map((f) => ({
      label: f.columnName,
      countValue: f.importance,
      pctValue: f.normalizedPct,
      color: f.columnName === feature.columnName ? '#6366F1' : '#2A314A',
      highlighted: f.columnName === feature.columnName,
    })),
    drilldownTitle: `Sonuç Sınıfına Göre Ortalama Değer (${feature.distributionByOutcome.unit})`,
    drilldownType: 'bar',
    drilldownData: [
      {
        label: 'Ev Sahibi Galibiyeti (1)',
        value: feature.distributionByOutcome.homeWinAvg,
        color: '#10B981',
        unit: feature.distributionByOutcome.unit,
      },
      {
        label: 'Puan Kaybı / Diğer (0)',
        value: feature.distributionByOutcome.nonHomeWinAvg,
        color: '#F43F5E',
        unit: feature.distributionByOutcome.unit,
      },
    ],
    insights: [
      feature.description,
      `Logistic Regression katsayısı ${formatTrSignedDelta(feature.logregWeight, 2)} (${feature.direction} yönlü etki) olup marjinal tahmin katkısı ${feature.impactDelta} düzeyindedir.`,
      'Tüm tarihsel ortalamalar her maçın kendi tarihinden önceki kayıtlarla hesaplandığı için kronolojik zaman bölünmesinde sıfır veri sızıntısı garanti edilmiştir.',
    ],
  };
}
