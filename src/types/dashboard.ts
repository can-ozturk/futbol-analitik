export type TabId = 'overview' | 'turkey' | 'modeling';

export type EraFilter = 'all' | '1950+' | '1990+' | '2000+' | '2010+';
export type VenueFilter = 'home' | 'neutral';
export type TournamentFilter = 'official' | 'friendly';
export type OutcomeFilter = 'H' | 'D' | 'A';
export type ClickMode = 'cross-filter' | 'direct-inspect';

export interface GlobalFilters {
  era: EraFilter;
  venues: VenueFilter[];
  tournaments: TournamentFilter[];
  outcomes: OutcomeFilter[];
  showAnnotations: boolean;
  clickMode: ClickMode;
}

export interface CrossSelection {
  type:
    | 'decade'
    | 'venue'
    | 'outcome'
    | 'period'
    | 'country'
    | 'scorer'
    | 'opponent'
    | 'model'
    | 'confusion'
    | 'feature';
  value: string;
  label: string;
  color: string;
}

export interface DecadeVenueSegment {
  homeOfficial: { h: number; d: number; a: number; homeGoals: number; awayGoals: number };
  homeFriendly: { h: number; d: number; a: number; homeGoals: number; awayGoals: number };
  neutralOfficial: { h: number; d: number; a: number; homeGoals: number; awayGoals: number };
  neutralFriendly: { h: number; d: number; a: number; homeGoals: number; awayGoals: number };
}

export interface DecadeTrendPoint {
  decade: number;
  label: string;
  segments: DecadeVenueSegment;
  shootoutsTotal: number;
  shootoutsKnown: number;
  firstShooterWins: number;
  topNations: Array<{ name: string; goalsPerMatch: number; wins: number }>;
}

export interface HistoricalAnnotation {
  decadeLabel: string;
  year: number;
  shortLabel: string;
  title: string;
  description: string;
  color: string;
}

export type GoalPeriodKey =
  | '1-15 dk'
  | '16-30 dk'
  | '31-45+ dk'
  | '46-60 dk'
  | '61-75 dk'
  | '76-90+ dk';

export interface PeriodGoalCell {
  decade: number;
  decadeLabel: string;
  period: GoalPeriodKey;
  periodIndex: number;
  totalGoals: number;
  normalGoals: number;
  penaltyGoals: number;
  ownGoals: number;
}

export interface MatchOverviewData {
  datasetRange: string;
  totalMatches: number;
  missingValues: number;
  totalGoalRecords: number;
  shootoutsTotal: number;
  shootoutsKnown: number;
  firstShooterWinRate: number;
  homeWinRate: number;
  homeVenueWinRate: number;
  neutralVenueWinRate: number;
  venueAdvantagePoints: number;
  decades: DecadeTrendPoint[];
  annotations: HistoricalAnnotation[];
  goalPeriodMatrix: PeriodGoalCell[];
  pre1950PeriodTotals: Record<
    GoalPeriodKey,
    { totalGoals: number; normalGoals: number; penaltyGoals: number; ownGoals: number }
  >;
}

export interface CountryRankItem {
  rank: number;
  name: string;
  code: string;
  confederation: 'UEFA' | 'CONMEBOL' | 'CONCACAF' | 'AFC';
  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  homeWins: number;
  neutralWins: number;
  officialWins: number;
  friendlyWins: number;
  winRate: number;
  avgGoalsFor: number;
  eraShare: Record<EraFilter, number>;
  decadeTrend: number[];
  highlightNote: string;
}

export interface TopScorerItem {
  rank: number;
  name: string;
  country: string;
  confederation: 'UEFA' | 'CONMEBOL' | 'CONCACAF' | 'AFC';
  totalGoals: number;
  normalGoals: number;
  penaltyGoals: number;
  matchesScoredIn: number;
  goalsPerMatch: number;
  peakPeriod: GoalPeriodKey;
  homeGoals: number;
  neutralGoals: number;
  activeSpan: string;
  eraShare: Record<EraFilter, number>;
  decadeTrend: number[];
  highlightNote: string;
}

export type RivalryStatus = 'Üstün' | 'Dengeli' | 'Geride';

export interface TurkeyOpponentItem {
  rank: number;
  opponent: string;
  confederation: string;
  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  winRate: number;
  status: RivalryStatus;
  recentForm: number[];
  firstMatchYear: number;
  lastMatchYear: number;
  memorableNote: string;
  eraFactor: Record<EraFilter, number>;
}

export interface TurkeyCaseStudyData {
  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  winRate: number;
  drawRate: number;
  lossRate: number;
  decadeWinRateSparkline: number[];
  decadeDrawRateSparkline: number[];
  decadeLossRateSparkline: number[];
  decadeVolumeSparkline: number[];
  opponents: TurkeyOpponentItem[];
}

export type ModelKey = 'lightgbm' | 'logreg';

export interface ClassificationClassMetrics {
  label: string;
  shortLabel: string;
  precision: number;
  recall: number;
  f1: number;
  support: number;
}

export interface ConfusionMatrixCounts {
  tn: number;
  fp: number;
  fn: number;
  tp: number;
}

export interface RocPoint {
  fpr: number;
  tpr: number;
  threshold: number;
}

export interface ModelMetricsDetail {
  key: ModelKey;
  name: string;
  shortName: string;
  color: string;
  rocAuc: number;
  accuracy: number;
  accuracyVsBaseline: number;
  aucVsRandom: number;
  confusion: ConfusionMatrixCounts;
  classes: [ClassificationClassMetrics, ClassificationClassMetrics];
  rocCurve: RocPoint[];
  summaryNote: string;
}

export interface FeatureImportanceItem {
  rank: number;
  columnName: string;
  turkishLabel: string;
  category: 'Form Farkı' | 'Hücum / Savunma' | 'Bağlam';
  importance: number;
  normalizedPct: number;
  logregWeight: number;
  direction: 'Pozitif' | 'Negatif';
  description: string;
  impactDelta: string;
  distributionByOutcome: { homeWinAvg: number; nonHomeWinAvg: number; unit: string };
}

export interface ModelEvaluationData {
  eraLabel: string;
  trainSize: number;
  testSize: number;
  cutoffDate: string;
  baselineAccuracy: number;
  models: Record<ModelKey, ModelMetricsDetail>;
  features: FeatureImportanceItem[];
}

export interface DashboardDataset {
  overview: MatchOverviewData;
  topCountries: CountryRankItem[];
  topScorers: TopScorerItem[];
  turkey: TurkeyCaseStudyData;
  modeling: ModelEvaluationData;
}

export interface InspectorKpiItem {
  label: string;
  value: string;
  accent?: string;
  deltaTone?: 'positive' | 'negative' | 'neutral';
}

export interface InspectorPayload {
  id: string;
  breadcrumb: string;
  title: string;
  categoryLabel: string;
  categoryColor: string;
  subtitle: string;
  kpis: [InspectorKpiItem, InspectorKpiItem, InspectorKpiItem];
  primaryChartTitle: string;
  primaryChartModeLabels?: [string, string];
  primarySeries: Array<{
    label: string;
    countValue: number;
    pctValue: number;
    color: string;
    highlighted?: boolean;
  }>;
  drilldownTitle: string;
  drilldownType: 'line' | 'bar' | 'stacked-breakdown';
  drilldownData: Array<{
    label: string;
    value: number;
    secondaryValue?: number;
    tertiaryValue?: number;
    color?: string;
    unit?: string;
  }>;
  drilldownLegend?: string[];
  insights: string[];
  applyFilterAction?: {
    label: string;
    patch: Partial<GlobalFilters>;
    crossSelection?: CrossSelection | null;
  };
}
