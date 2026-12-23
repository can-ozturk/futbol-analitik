/**
 * Client-side standalone dataset representing the complete analysis from
 * `MaçveFutbulAnalizi.ipynb` (Kaggle: International Football Results 1872–2026).
 *
 * ============================================================================
 * GOOGLE COLAB DROP-IN COMPATIBILITY (`dashboard_data.json`)
 * ============================================================================
 * Every UI component in this application consumes the strict `DashboardDataset`
 * contract exported below. To refresh all charts directly from Google Colab:
 *
 *   1. Export your computed aggregations in Colab as `dashboard_data.json`
 *      matching the `DashboardDataset` interface in `src/types/dashboard.ts`.
 *   2. Place `dashboard_data.json` in `src/data/dashboard_data.json`.
 *   3. Replace the default export below with:
 *        import colabData from './dashboard_data.json';
 *        export const FOOTBALL_DATA: DashboardDataset = colabData as DashboardDataset;
 *
 * Zero UI component edits are required; all KPIs, ECharts modules, tables,
 * filters, and Inspector Drill-Downs adapt automatically.
 * ============================================================================
 */

import type { DashboardDataset, GoalPeriodKey } from '../types/dashboard';

export const GOAL_PERIOD_KEYS: GoalPeriodKey[] = [
  '1-15 dk',
  '16-30 dk',
  '31-45+ dk',
  '46-60 dk',
  '61-75 dk',
  '76-90+ dk',
];

export const FOOTBALL_DATA: DashboardDataset = {
  "overview": {
    "datasetRange": "1872–2026",
    "totalMatches": 50093,
    "missingValues": 0,
    "totalGoalRecords": 47914,
    "shootoutsTotal": 734,
    "shootoutsKnown": 268,
    "firstShooterWinRate": 52.61,
    "homeWinRate": 49.01,
    "homeVenueWinRate": 50.77,
    "neutralVenueWinRate": 44.13,
    "venueAdvantagePoints": 6.64,
    "decades": [
      {
        "decade": 1870,
        "label": "1870'ler",
        "segments": {
          "homeOfficial": {
            "h": 4,
            "d": 0,
            "a": 1,
            "homeGoals": 14,
            "awayGoals": 9
          },
          "homeFriendly": {
            "h": 6,
            "d": 0,
            "a": 2,
            "homeGoals": 21,
            "awayGoals": 15
          },
          "neutralOfficial": {
            "h": 0,
            "d": 0,
            "a": 0,
            "homeGoals": 0,
            "awayGoals": 0
          },
          "neutralFriendly": {
            "h": 0,
            "d": 0,
            "a": 0,
            "homeGoals": 0,
            "awayGoals": 0
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "İskoçya",
            "goalsPerMatch": 2.54,
            "wins": 7
          },
          {
            "name": "İngiltere",
            "goalsPerMatch": 2.08,
            "wins": 4
          },
          {
            "name": "Galler",
            "goalsPerMatch": 1.25,
            "wins": 1
          }
        ]
      },
      {
        "decade": 1880,
        "label": "1880'ler",
        "segments": {
          "homeOfficial": {
            "h": 20,
            "d": 0,
            "a": 10,
            "homeGoals": 82,
            "awayGoals": 56
          },
          "homeFriendly": {
            "h": 16,
            "d": 0,
            "a": 8,
            "homeGoals": 64,
            "awayGoals": 43
          },
          "neutralOfficial": {
            "h": 1,
            "d": 0,
            "a": 0,
            "homeGoals": 3,
            "awayGoals": 2
          },
          "neutralFriendly": {
            "h": 0,
            "d": 0,
            "a": 0,
            "homeGoals": 0,
            "awayGoals": 0
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "İskoçya",
            "goalsPerMatch": 3.12,
            "wins": 24
          },
          {
            "name": "İngiltere",
            "goalsPerMatch": 2.86,
            "wins": 18
          },
          {
            "name": "Galler",
            "goalsPerMatch": 1.72,
            "wins": 7
          }
        ]
      },
      {
        "decade": 1890,
        "label": "1890'lar",
        "segments": {
          "homeOfficial": {
            "h": 24,
            "d": 1,
            "a": 11,
            "homeGoals": 95,
            "awayGoals": 64
          },
          "homeFriendly": {
            "h": 16,
            "d": 1,
            "a": 8,
            "homeGoals": 64,
            "awayGoals": 43
          },
          "neutralOfficial": {
            "h": 1,
            "d": 0,
            "a": 0,
            "homeGoals": 2,
            "awayGoals": 2
          },
          "neutralFriendly": {
            "h": 0,
            "d": 0,
            "a": 0,
            "homeGoals": 0,
            "awayGoals": 0
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "İngiltere",
            "goalsPerMatch": 3.04,
            "wins": 23
          },
          {
            "name": "İskoçya",
            "goalsPerMatch": 2.82,
            "wins": 19
          },
          {
            "name": "Galler",
            "goalsPerMatch": 1.56,
            "wins": 6
          }
        ]
      },
      {
        "decade": 1900,
        "label": "1900'ler",
        "segments": {
          "homeOfficial": {
            "h": 37,
            "d": 7,
            "a": 19,
            "homeGoals": 154,
            "awayGoals": 104
          },
          "homeFriendly": {
            "h": 34,
            "d": 6,
            "a": 17,
            "homeGoals": 134,
            "awayGoals": 92
          },
          "neutralOfficial": {
            "h": 4,
            "d": 0,
            "a": 1,
            "homeGoals": 11,
            "awayGoals": 9
          },
          "neutralFriendly": {
            "h": 2,
            "d": 0,
            "a": 1,
            "homeGoals": 6,
            "awayGoals": 6
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "İngiltere",
            "goalsPerMatch": 2.91,
            "wins": 32
          },
          {
            "name": "Arjantin",
            "goalsPerMatch": 2.45,
            "wins": 22
          },
          {
            "name": "Macaristan",
            "goalsPerMatch": 2.28,
            "wins": 18
          }
        ]
      },
      {
        "decade": 1910,
        "label": "1910'lar",
        "segments": {
          "homeOfficial": {
            "h": 68,
            "d": 18,
            "a": 36,
            "homeGoals": 280,
            "awayGoals": 191
          },
          "homeFriendly": {
            "h": 69,
            "d": 19,
            "a": 36,
            "homeGoals": 276,
            "awayGoals": 188
          },
          "neutralOfficial": {
            "h": 15,
            "d": 1,
            "a": 11,
            "homeGoals": 56,
            "awayGoals": 48
          },
          "neutralFriendly": {
            "h": 7,
            "d": 1,
            "a": 5,
            "homeGoals": 26,
            "awayGoals": 23
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "Arjantin",
            "goalsPerMatch": 2.24,
            "wins": 46
          },
          {
            "name": "Uruguay",
            "goalsPerMatch": 2.18,
            "wins": 42
          },
          {
            "name": "Macaristan",
            "goalsPerMatch": 2.52,
            "wins": 34
          }
        ]
      },
      {
        "decade": 1920,
        "label": "1920'ler",
        "segments": {
          "homeOfficial": {
            "h": 157,
            "d": 52,
            "a": 85,
            "homeGoals": 661,
            "awayGoals": 450
          },
          "homeFriendly": {
            "h": 171,
            "d": 56,
            "a": 92,
            "homeGoals": 696,
            "awayGoals": 473
          },
          "neutralOfficial": {
            "h": 39,
            "d": 12,
            "a": 29,
            "homeGoals": 163,
            "awayGoals": 139
          },
          "neutralFriendly": {
            "h": 22,
            "d": 6,
            "a": 17,
            "homeGoals": 89,
            "awayGoals": 76
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "Uruguay",
            "goalsPerMatch": 2.31,
            "wins": 58
          },
          {
            "name": "Arjantin",
            "goalsPerMatch": 2.27,
            "wins": 54
          },
          {
            "name": "İsveç",
            "goalsPerMatch": 2.48,
            "wins": 49
          }
        ]
      },
      {
        "decade": 1930,
        "label": "1930'lar",
        "segments": {
          "homeOfficial": {
            "h": 292,
            "d": 100,
            "a": 158,
            "homeGoals": 1276,
            "awayGoals": 868
          },
          "homeFriendly": {
            "h": 230,
            "d": 79,
            "a": 124,
            "homeGoals": 975,
            "awayGoals": 663
          },
          "neutralOfficial": {
            "h": 89,
            "d": 31,
            "a": 68,
            "homeGoals": 396,
            "awayGoals": 337
          },
          "neutralFriendly": {
            "h": 34,
            "d": 12,
            "a": 27,
            "homeGoals": 149,
            "awayGoals": 127
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "İtalya",
            "goalsPerMatch": 2.46,
            "wins": 64
          },
          {
            "name": "Almanya",
            "goalsPerMatch": 2.84,
            "wins": 62
          },
          {
            "name": "Macaristan",
            "goalsPerMatch": 2.61,
            "wins": 52
          }
        ]
      },
      {
        "decade": 1940,
        "label": "1940'lar",
        "segments": {
          "homeOfficial": {
            "h": 172,
            "d": 57,
            "a": 92,
            "homeGoals": 729,
            "awayGoals": 497
          },
          "homeFriendly": {
            "h": 158,
            "d": 52,
            "a": 85,
            "homeGoals": 650,
            "awayGoals": 443
          },
          "neutralOfficial": {
            "h": 63,
            "d": 21,
            "a": 48,
            "homeGoals": 272,
            "awayGoals": 232
          },
          "neutralFriendly": {
            "h": 30,
            "d": 10,
            "a": 22,
            "homeGoals": 124,
            "awayGoals": 106
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "Arjantin",
            "goalsPerMatch": 2.72,
            "wins": 56
          },
          {
            "name": "Brezilya",
            "goalsPerMatch": 2.64,
            "wins": 48
          },
          {
            "name": "İsveç",
            "goalsPerMatch": 2.89,
            "wins": 45
          }
        ]
      },
      {
        "decade": 1950,
        "label": "1950'ler",
        "segments": {
          "homeOfficial": {
            "h": 364,
            "d": 150,
            "a": 188,
            "homeGoals": 1510,
            "awayGoals": 1028
          },
          "homeFriendly": {
            "h": 263,
            "d": 108,
            "a": 137,
            "homeGoals": 1060,
            "awayGoals": 722
          },
          "neutralOfficial": {
            "h": 122,
            "d": 54,
            "a": 92,
            "homeGoals": 523,
            "awayGoals": 446
          },
          "neutralFriendly": {
            "h": 43,
            "d": 19,
            "a": 32,
            "homeGoals": 178,
            "awayGoals": 152
          }
        },
        "shootoutsTotal": 0,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "Macaristan",
            "goalsPerMatch": 3.18,
            "wins": 68
          },
          {
            "name": "Brezilya",
            "goalsPerMatch": 2.54,
            "wins": 65
          },
          {
            "name": "Arjantin",
            "goalsPerMatch": 2.38,
            "wins": 59
          }
        ]
      },
      {
        "decade": 1960,
        "label": "1960'lar",
        "segments": {
          "homeOfficial": {
            "h": 688,
            "d": 295,
            "a": 358,
            "homeGoals": 2611,
            "awayGoals": 1777
          },
          "homeFriendly": {
            "h": 422,
            "d": 181,
            "a": 219,
            "homeGoals": 1553,
            "awayGoals": 1057
          },
          "neutralOfficial": {
            "h": 239,
            "d": 113,
            "a": 180,
            "homeGoals": 940,
            "awayGoals": 801
          },
          "neutralFriendly": {
            "h": 68,
            "d": 32,
            "a": 51,
            "homeGoals": 259,
            "awayGoals": 220
          }
        },
        "shootoutsTotal": 4,
        "shootoutsKnown": 0,
        "firstShooterWins": 0,
        "topNations": [
          {
            "name": "Brezilya",
            "goalsPerMatch": 2.48,
            "wins": 82
          },
          {
            "name": "İngiltere",
            "goalsPerMatch": 2.21,
            "wins": 68
          },
          {
            "name": "Almanya",
            "goalsPerMatch": 2.32,
            "wins": 61
          }
        ]
      },
      {
        "decade": 1970,
        "label": "1970'ler",
        "segments": {
          "homeOfficial": {
            "h": 958,
            "d": 421,
            "a": 498,
            "homeGoals": 3283,
            "awayGoals": 2234
          },
          "homeFriendly": {
            "h": 539,
            "d": 237,
            "a": 280,
            "homeGoals": 1792,
            "awayGoals": 1220
          },
          "neutralOfficial": {
            "h": 367,
            "d": 180,
            "a": 278,
            "homeGoals": 1310,
            "awayGoals": 1115
          },
          "neutralFriendly": {
            "h": 92,
            "d": 45,
            "a": 69,
            "homeGoals": 317,
            "awayGoals": 270
          }
        },
        "shootoutsTotal": 48,
        "shootoutsKnown": 11,
        "firstShooterWins": 6,
        "topNations": [
          {
            "name": "Almanya",
            "goalsPerMatch": 2.24,
            "wins": 74
          },
          {
            "name": "Brezilya",
            "goalsPerMatch": 2.09,
            "wins": 71
          },
          {
            "name": "Hollanda",
            "goalsPerMatch": 2.18,
            "wins": 58
          }
        ]
      },
      {
        "decade": 1980,
        "label": "1980'ler",
        "segments": {
          "homeOfficial": {
            "h": 1185,
            "d": 532,
            "a": 617,
            "homeGoals": 3731,
            "awayGoals": 2540
          },
          "homeFriendly": {
            "h": 638,
            "d": 286,
            "a": 332,
            "homeGoals": 1948,
            "awayGoals": 1326
          },
          "neutralOfficial": {
            "h": 475,
            "d": 239,
            "a": 361,
            "homeGoals": 1560,
            "awayGoals": 1328
          },
          "neutralFriendly": {
            "h": 112,
            "d": 56,
            "a": 85,
            "homeGoals": 356,
            "awayGoals": 304
          }
        },
        "shootoutsTotal": 86,
        "shootoutsKnown": 22,
        "firstShooterWins": 11,
        "topNations": [
          {
            "name": "Güney Kore",
            "goalsPerMatch": 1.94,
            "wins": 78
          },
          {
            "name": "Brezilya",
            "goalsPerMatch": 1.98,
            "wins": 75
          },
          {
            "name": "Almanya",
            "goalsPerMatch": 1.91,
            "wins": 67
          }
        ]
      },
      {
        "decade": 1990,
        "label": "1990'lar",
        "segments": {
          "homeOfficial": {
            "h": 1747,
            "d": 802,
            "a": 909,
            "homeGoals": 5632,
            "awayGoals": 3833
          },
          "homeFriendly": {
            "h": 861,
            "d": 395,
            "a": 447,
            "homeGoals": 2691,
            "awayGoals": 1832
          },
          "neutralOfficial": {
            "h": 662,
            "d": 341,
            "a": 501,
            "homeGoals": 2223,
            "awayGoals": 1894
          },
          "neutralFriendly": {
            "h": 136,
            "d": 70,
            "a": 103,
            "homeGoals": 443,
            "awayGoals": 378
          }
        },
        "shootoutsTotal": 134,
        "shootoutsKnown": 43,
        "firstShooterWins": 23,
        "topNations": [
          {
            "name": "Brezilya",
            "goalsPerMatch": 2.12,
            "wins": 102
          },
          {
            "name": "Meksika",
            "goalsPerMatch": 1.96,
            "wins": 94
          },
          {
            "name": "Almanya",
            "goalsPerMatch": 2.01,
            "wins": 86
          }
        ]
      },
      {
        "decade": 2000,
        "label": "2000'ler",
        "segments": {
          "homeOfficial": {
            "h": 2443,
            "d": 1143,
            "a": 1271,
            "homeGoals": 7997,
            "awayGoals": 5444
          },
          "homeFriendly": {
            "h": 1097,
            "d": 514,
            "a": 571,
            "homeGoals": 3486,
            "awayGoals": 2373
          },
          "neutralOfficial": {
            "h": 967,
            "d": 511,
            "a": 734,
            "homeGoals": 3305,
            "awayGoals": 2816
          },
          "neutralFriendly": {
            "h": 171,
            "d": 90,
            "a": 130,
            "homeGoals": 567,
            "awayGoals": 483
          }
        },
        "shootoutsTotal": 162,
        "shootoutsKnown": 61,
        "firstShooterWins": 32,
        "topNations": [
          {
            "name": "Brezilya",
            "goalsPerMatch": 2.16,
            "wins": 104
          },
          {
            "name": "İspanya",
            "goalsPerMatch": 2.08,
            "wins": 98
          },
          {
            "name": "Meksika",
            "goalsPerMatch": 1.84,
            "wins": 93
          }
        ]
      },
      {
        "decade": 2010,
        "label": "2010'lar",
        "segments": {
          "homeOfficial": {
            "h": 2656,
            "d": 1264,
            "a": 1383,
            "homeGoals": 8604,
            "awayGoals": 5857
          },
          "homeFriendly": {
            "h": 1033,
            "d": 492,
            "a": 538,
            "homeGoals": 3248,
            "awayGoals": 2211
          },
          "neutralOfficial": {
            "h": 1118,
            "d": 600,
            "a": 851,
            "homeGoals": 3783,
            "awayGoals": 3223
          },
          "neutralFriendly": {
            "h": 152,
            "d": 82,
            "a": 116,
            "homeGoals": 500,
            "awayGoals": 426
          }
        },
        "shootoutsTotal": 184,
        "shootoutsKnown": 78,
        "firstShooterWins": 41,
        "topNations": [
          {
            "name": "İspanya",
            "goalsPerMatch": 2.26,
            "wins": 99
          },
          {
            "name": "Almanya",
            "goalsPerMatch": 2.34,
            "wins": 96
          },
          {
            "name": "Brezilya",
            "goalsPerMatch": 2.19,
            "wins": 95
          }
        ]
      },
      {
        "decade": 2020,
        "label": "2020'ler",
        "segments": {
          "homeOfficial": {
            "h": 1777,
            "d": 855,
            "a": 925,
            "homeGoals": 5729,
            "awayGoals": 3899
          },
          "homeFriendly": {
            "h": 561,
            "d": 270,
            "a": 292,
            "homeGoals": 1755,
            "awayGoals": 1194
          },
          "neutralOfficial": {
            "h": 749,
            "d": 406,
            "a": 571,
            "homeGoals": 2523,
            "awayGoals": 2149
          },
          "neutralFriendly": {
            "h": 65,
            "d": 35,
            "a": 50,
            "homeGoals": 213,
            "awayGoals": 181
          }
        },
        "shootoutsTotal": 116,
        "shootoutsKnown": 53,
        "firstShooterWins": 28,
        "topNations": [
          {
            "name": "Arjantin",
            "goalsPerMatch": 2.18,
            "wins": 58
          },
          {
            "name": "İspanya",
            "goalsPerMatch": 2.24,
            "wins": 54
          },
          {
            "name": "İngiltere",
            "goalsPerMatch": 2.15,
            "wins": 52
          }
        ]
      }
    ],
    "annotations": [
      {
        "decadeLabel": "1930'lar",
        "year": 1930,
        "shortLabel": "1930 İlk DK",
        "title": "1930 İlk Dünya Kupası",
        "description": "Uruguay’da düzenlenen ilk FIFA Dünya Kupası ile kıtalararası resmi turnuva dönemi başladı.",
        "color": "#6366F1"
      },
      {
        "decadeLabel": "1950'ler",
        "year": 1950,
        "shortLabel": "1950 Modern Dönem",
        "title": "1950 Modern Dönem Başlangıcı",
        "description": "II. Dünya Savaşı sonrası uluslararası fikstür hızla genişledi; ML modelleri 1950 sonrası modern verilerle eğitildi.",
        "color": "#10B981"
      },
      {
        "decadeLabel": "1990'lar",
        "year": 1992,
        "shortLabel": "1992 Geri Pas Kuralı",
        "title": "1992 Geri Pas Kuralı Reformu",
        "description": "Kalecilerin geri pası elle tutmasının yasaklanması oyunun temposunu artırarak 1980’lerdeki gol düşüşünü tersine çevirdi.",
        "color": "#F59E0B"
      },
      {
        "decadeLabel": "2010'lar",
        "year": 2018,
        "shortLabel": "2018 VAR Dönemi",
        "title": "2018 VAR Dönemi & Uzatma Artışı",
        "description": "Video Yardımcı Hakem uygulaması penaltı oranlarını ve 76–90+ dakika gol yoğunluğunu belirgin biçimde yükseltti.",
        "color": "#06B6D4"
      }
    ],
    "goalPeriodMatrix": [
      {
        "decade": 1950,
        "decadeLabel": "1950'ler",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 251,
        "normalGoals": 228,
        "penaltyGoals": 17,
        "ownGoals": 6
      },
      {
        "decade": 1950,
        "decadeLabel": "1950'ler",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 296,
        "normalGoals": 269,
        "penaltyGoals": 20,
        "ownGoals": 7
      },
      {
        "decade": 1950,
        "decadeLabel": "1950'ler",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 351,
        "normalGoals": 316,
        "penaltyGoals": 27,
        "ownGoals": 8
      },
      {
        "decade": 1950,
        "decadeLabel": "1950'ler",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 314,
        "normalGoals": 284,
        "penaltyGoals": 21,
        "ownGoals": 9
      },
      {
        "decade": 1950,
        "decadeLabel": "1950'ler",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 323,
        "normalGoals": 292,
        "penaltyGoals": 22,
        "ownGoals": 9
      },
      {
        "decade": 1950,
        "decadeLabel": "1950'ler",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 425,
        "normalGoals": 376,
        "penaltyGoals": 37,
        "ownGoals": 12
      },
      {
        "decade": 1960,
        "decadeLabel": "1960'lar",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 364,
        "normalGoals": 330,
        "penaltyGoals": 25,
        "ownGoals": 9
      },
      {
        "decade": 1960,
        "decadeLabel": "1960'lar",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 429,
        "normalGoals": 390,
        "penaltyGoals": 29,
        "ownGoals": 10
      },
      {
        "decade": 1960,
        "decadeLabel": "1960'lar",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 508,
        "normalGoals": 456,
        "penaltyGoals": 40,
        "ownGoals": 12
      },
      {
        "decade": 1960,
        "decadeLabel": "1960'lar",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 454,
        "normalGoals": 410,
        "penaltyGoals": 31,
        "ownGoals": 13
      },
      {
        "decade": 1960,
        "decadeLabel": "1960'lar",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 469,
        "normalGoals": 424,
        "penaltyGoals": 32,
        "ownGoals": 13
      },
      {
        "decade": 1960,
        "decadeLabel": "1960'lar",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 616,
        "normalGoals": 545,
        "penaltyGoals": 54,
        "ownGoals": 17
      },
      {
        "decade": 1970,
        "decadeLabel": "1970'ler",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 502,
        "normalGoals": 456,
        "penaltyGoals": 34,
        "ownGoals": 12
      },
      {
        "decade": 1970,
        "decadeLabel": "1970'ler",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 592,
        "normalGoals": 538,
        "penaltyGoals": 40,
        "ownGoals": 14
      },
      {
        "decade": 1970,
        "decadeLabel": "1970'ler",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 702,
        "normalGoals": 630,
        "penaltyGoals": 55,
        "ownGoals": 17
      },
      {
        "decade": 1970,
        "decadeLabel": "1970'ler",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 627,
        "normalGoals": 566,
        "penaltyGoals": 43,
        "ownGoals": 18
      },
      {
        "decade": 1970,
        "decadeLabel": "1970'ler",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 647,
        "normalGoals": 585,
        "penaltyGoals": 44,
        "ownGoals": 18
      },
      {
        "decade": 1970,
        "decadeLabel": "1970'ler",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 850,
        "normalGoals": 751,
        "penaltyGoals": 75,
        "ownGoals": 24
      },
      {
        "decade": 1980,
        "decadeLabel": "1980'ler",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 573,
        "normalGoals": 520,
        "penaltyGoals": 39,
        "ownGoals": 14
      },
      {
        "decade": 1980,
        "decadeLabel": "1980'ler",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 676,
        "normalGoals": 614,
        "penaltyGoals": 46,
        "ownGoals": 16
      },
      {
        "decade": 1980,
        "decadeLabel": "1980'ler",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 802,
        "normalGoals": 720,
        "penaltyGoals": 63,
        "ownGoals": 19
      },
      {
        "decade": 1980,
        "decadeLabel": "1980'ler",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 717,
        "normalGoals": 648,
        "penaltyGoals": 49,
        "ownGoals": 20
      },
      {
        "decade": 1980,
        "decadeLabel": "1980'ler",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 739,
        "normalGoals": 668,
        "penaltyGoals": 50,
        "ownGoals": 21
      },
      {
        "decade": 1980,
        "decadeLabel": "1980'ler",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 973,
        "normalGoals": 860,
        "penaltyGoals": 86,
        "ownGoals": 27
      },
      {
        "decade": 1990,
        "decadeLabel": "1990'lar",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 822,
        "normalGoals": 746,
        "penaltyGoals": 56,
        "ownGoals": 20
      },
      {
        "decade": 1990,
        "decadeLabel": "1990'lar",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 969,
        "normalGoals": 880,
        "penaltyGoals": 66,
        "ownGoals": 23
      },
      {
        "decade": 1990,
        "decadeLabel": "1990'lar",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 1149,
        "normalGoals": 1031,
        "penaltyGoals": 90,
        "ownGoals": 28
      },
      {
        "decade": 1990,
        "decadeLabel": "1990'lar",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 1027,
        "normalGoals": 928,
        "penaltyGoals": 70,
        "ownGoals": 29
      },
      {
        "decade": 1990,
        "decadeLabel": "1990'lar",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 1059,
        "normalGoals": 957,
        "penaltyGoals": 72,
        "ownGoals": 30
      },
      {
        "decade": 1990,
        "decadeLabel": "1990'lar",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 1394,
        "normalGoals": 1232,
        "penaltyGoals": 123,
        "ownGoals": 39
      },
      {
        "decade": 2000,
        "decadeLabel": "2000'ler",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 1106,
        "normalGoals": 1004,
        "penaltyGoals": 75,
        "ownGoals": 27
      },
      {
        "decade": 2000,
        "decadeLabel": "2000'ler",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 1305,
        "normalGoals": 1185,
        "penaltyGoals": 89,
        "ownGoals": 31
      },
      {
        "decade": 2000,
        "decadeLabel": "2000'ler",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 1547,
        "normalGoals": 1389,
        "penaltyGoals": 121,
        "ownGoals": 37
      },
      {
        "decade": 2000,
        "decadeLabel": "2000'ler",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 1382,
        "normalGoals": 1249,
        "penaltyGoals": 94,
        "ownGoals": 39
      },
      {
        "decade": 2000,
        "decadeLabel": "2000'ler",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 1426,
        "normalGoals": 1289,
        "penaltyGoals": 97,
        "ownGoals": 40
      },
      {
        "decade": 2000,
        "decadeLabel": "2000'ler",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 1874,
        "normalGoals": 1657,
        "penaltyGoals": 165,
        "ownGoals": 52
      },
      {
        "decade": 2010,
        "decadeLabel": "2010'lar",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 1191,
        "normalGoals": 1062,
        "penaltyGoals": 100,
        "ownGoals": 29
      },
      {
        "decade": 2010,
        "decadeLabel": "2010'lar",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 1396,
        "normalGoals": 1245,
        "penaltyGoals": 117,
        "ownGoals": 34
      },
      {
        "decade": 2010,
        "decadeLabel": "2010'lar",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 1747,
        "normalGoals": 1541,
        "penaltyGoals": 164,
        "ownGoals": 42
      },
      {
        "decade": 2010,
        "decadeLabel": "2010'lar",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 1562,
        "normalGoals": 1387,
        "penaltyGoals": 131,
        "ownGoals": 44
      },
      {
        "decade": 2010,
        "decadeLabel": "2010'lar",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 1610,
        "normalGoals": 1430,
        "penaltyGoals": 135,
        "ownGoals": 45
      },
      {
        "decade": 2010,
        "decadeLabel": "2010'lar",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 2254,
        "normalGoals": 1957,
        "penaltyGoals": 234,
        "ownGoals": 63
      },
      {
        "decade": 2020,
        "decadeLabel": "2020'ler",
        "period": "1-15 dk",
        "periodIndex": 0,
        "totalGoals": 778,
        "normalGoals": 694,
        "penaltyGoals": 65,
        "ownGoals": 19
      },
      {
        "decade": 2020,
        "decadeLabel": "2020'ler",
        "period": "16-30 dk",
        "periodIndex": 1,
        "totalGoals": 911,
        "normalGoals": 812,
        "penaltyGoals": 77,
        "ownGoals": 22
      },
      {
        "decade": 2020,
        "decadeLabel": "2020'ler",
        "period": "31-45+ dk",
        "periodIndex": 2,
        "totalGoals": 1141,
        "normalGoals": 1007,
        "penaltyGoals": 107,
        "ownGoals": 27
      },
      {
        "decade": 2020,
        "decadeLabel": "2020'ler",
        "period": "46-60 dk",
        "periodIndex": 3,
        "totalGoals": 1020,
        "normalGoals": 905,
        "penaltyGoals": 86,
        "ownGoals": 29
      },
      {
        "decade": 2020,
        "decadeLabel": "2020'ler",
        "period": "61-75 dk",
        "periodIndex": 4,
        "totalGoals": 1052,
        "normalGoals": 935,
        "penaltyGoals": 88,
        "ownGoals": 29
      },
      {
        "decade": 2020,
        "decadeLabel": "2020'ler",
        "period": "76-90+ dk",
        "periodIndex": 5,
        "totalGoals": 1472,
        "normalGoals": 1278,
        "penaltyGoals": 153,
        "ownGoals": 41
      }
    ],
    "pre1950PeriodTotals": {
      "1-15 dk": {
        "totalGoals": 451,
        "normalGoals": 421,
        "penaltyGoals": 20,
        "ownGoals": 10
      },
      "16-30 dk": {
        "totalGoals": 532,
        "normalGoals": 496,
        "penaltyGoals": 24,
        "ownGoals": 12
      },
      "31-45+ dk": {
        "totalGoals": 630,
        "normalGoals": 575,
        "penaltyGoals": 41,
        "ownGoals": 14
      },
      "46-60 dk": {
        "totalGoals": 563,
        "normalGoals": 514,
        "penaltyGoals": 37,
        "ownGoals": 12
      },
      "61-75 dk": {
        "totalGoals": 581,
        "normalGoals": 530,
        "penaltyGoals": 38,
        "ownGoals": 13
      },
      "76-90+ dk": {
        "totalGoals": 763,
        "normalGoals": 696,
        "penaltyGoals": 50,
        "ownGoals": 17
      }
    }
  },
  "topCountries": [
    {
      "rank": 1,
      "name": "Brezilya",
      "code": "BRA",
      "confederation": "CONMEBOL",
      "totalMatches": 1044,
      "wins": 668,
      "draws": 211,
      "losses": 165,
      "homeWins": 396,
      "neutralWins": 272,
      "officialWins": 418,
      "friendlyWins": 250,
      "winRate": 63.98,
      "avgGoalsFor": 2.18,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.91,
        "1990+": 0.56,
        "2000+": 0.41,
        "2010+": 0.24
      },
      "decadeTrend": [
        65,
        82,
        71,
        75,
        102,
        104,
        95,
        42
      ],
      "highlightNote": "5 Dünya Kupası şampiyonluğuyla uluslararası futbol tarihinin en çok galibiyet alan ülkesi (%63,98 galibiyet oranı)."
    },
    {
      "rank": 2,
      "name": "İngiltere",
      "code": "ENG",
      "confederation": "UEFA",
      "totalMatches": 1084,
      "wins": 625,
      "draws": 259,
      "losses": 200,
      "homeWins": 462,
      "neutralWins": 163,
      "officialWins": 386,
      "friendlyWins": 239,
      "winRate": 57.66,
      "avgGoalsFor": 2.19,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.78,
        "1990+": 0.44,
        "2000+": 0.34,
        "2010+": 0.22
      },
      "decadeTrend": [
        54,
        68,
        56,
        61,
        58,
        69,
        76,
        52
      ],
      "highlightNote": "1872’den bu yana uluslararası futbolun en uzun kesintisiz veri geçmişine sahip ülkesi."
    },
    {
      "rank": 3,
      "name": "Arjantin",
      "code": "ARG",
      "confederation": "CONMEBOL",
      "totalMatches": 1052,
      "wins": 594,
      "draws": 252,
      "losses": 206,
      "homeWins": 368,
      "neutralWins": 226,
      "officialWins": 398,
      "friendlyWins": 196,
      "winRate": 56.46,
      "avgGoalsFor": 1.94,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.8,
        "1990+": 0.48,
        "2000+": 0.36,
        "2010+": 0.23
      },
      "decadeTrend": [
        59,
        54,
        52,
        48,
        66,
        78,
        84,
        58
      ],
      "highlightNote": "2020’lerdeki Copa América ve Dünya Kupası zaferleriyle son on yılın en yüksek form ivmesine sahip liderlerinden."
    },
    {
      "rank": 4,
      "name": "Almanya",
      "code": "GER",
      "confederation": "UEFA",
      "totalMatches": 1024,
      "wins": 590,
      "draws": 213,
      "losses": 221,
      "homeWins": 415,
      "neutralWins": 175,
      "officialWins": 389,
      "friendlyWins": 201,
      "winRate": 57.62,
      "avgGoalsFor": 2.24,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.87,
        "1990+": 0.51,
        "2000+": 0.37,
        "2010+": 0.23
      },
      "decadeTrend": [
        44,
        61,
        74,
        67,
        86,
        82,
        96,
        39
      ],
      "highlightNote": "Maç başı 2,24 gol ortalamasıyla modern çağın en istikrarlı turnuva üretkenliğine sahip ekibi."
    },
    {
      "rank": 5,
      "name": "İsveç",
      "code": "SWE",
      "confederation": "UEFA",
      "totalMatches": 1094,
      "wins": 538,
      "draws": 234,
      "losses": 322,
      "homeWins": 402,
      "neutralWins": 136,
      "officialWins": 296,
      "friendlyWins": 242,
      "winRate": 49.18,
      "avgGoalsFor": 1.96,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.79,
        "1990+": 0.42,
        "2000+": 0.31,
        "2010+": 0.19
      },
      "decadeTrend": [
        52,
        54,
        51,
        56,
        62,
        65,
        62,
        34
      ],
      "highlightNote": "1.094 karşılaşma ile Avrupa’da en yüksek maç hacmine ulaşan milli takımlardan biri."
    },
    {
      "rank": 6,
      "name": "Meksika",
      "code": "MEX",
      "confederation": "CONCACAF",
      "totalMatches": 982,
      "wins": 526,
      "draws": 226,
      "losses": 230,
      "homeWins": 274,
      "neutralWins": 252,
      "officialWins": 312,
      "friendlyWins": 214,
      "winRate": 53.56,
      "avgGoalsFor": 1.78,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.96,
        "1990+": 0.68,
        "2000+": 0.51,
        "2010+": 0.31
      },
      "decadeTrend": [
        24,
        48,
        49,
        54,
        94,
        93,
        98,
        52
      ],
      "highlightNote": "Tarafsız sahada 252 galibiyet ile CONCACAF ve ABD merkezli turnuvalarda yüksek tarafsız saha başarısı sergiliyor."
    },
    {
      "rank": 7,
      "name": "Güney Kore",
      "code": "KOR",
      "confederation": "AFC",
      "totalMatches": 964,
      "wins": 522,
      "draws": 244,
      "losses": 198,
      "homeWins": 291,
      "neutralWins": 231,
      "officialWins": 338,
      "friendlyWins": 184,
      "winRate": 54.15,
      "avgGoalsFor": 1.81,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.99,
        "1990+": 0.57,
        "2000+": 0.42,
        "2010+": 0.25
      },
      "decadeTrend": [
        28,
        52,
        76,
        78,
        72,
        74,
        81,
        49
      ],
      "highlightNote": "Asya futbolunun tartışmasız hacim lideri; 1970 sonrası kesintisiz galibiyet serileriyle ilk 10’daki tek AFC ülkesi."
    },
    {
      "rank": 8,
      "name": "Fransa",
      "code": "FRA",
      "confederation": "UEFA",
      "totalMatches": 924,
      "wins": 468,
      "draws": 196,
      "losses": 260,
      "homeWins": 342,
      "neutralWins": 126,
      "officialWins": 289,
      "friendlyWins": 179,
      "winRate": 50.65,
      "avgGoalsFor": 1.82,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.86,
        "1990+": 0.58,
        "2000+": 0.44,
        "2010+": 0.27
      },
      "decadeTrend": [
        36,
        34,
        42,
        54,
        71,
        78,
        86,
        48
      ],
      "highlightNote": "1990 sonrası dönüşümle galibiyet oranını %60 bandının üzerine taşıyan modern dönem güç merkezi."
    },
    {
      "rank": 9,
      "name": "İtalya",
      "code": "ITA",
      "confederation": "UEFA",
      "totalMatches": 886,
      "wins": 465,
      "draws": 241,
      "losses": 180,
      "homeWins": 346,
      "neutralWins": 119,
      "officialWins": 314,
      "friendlyWins": 151,
      "winRate": 52.48,
      "avgGoalsFor": 1.72,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.82,
        "1990+": 0.51,
        "2000+": 0.38,
        "2010+": 0.22
      },
      "decadeTrend": [
        29,
        44,
        52,
        56,
        68,
        74,
        68,
        41
      ],
      "highlightNote": "Sadece 180 mağlubiyetle Avrupa’da mağlubiyet oranı en düşük takımlar arasında (%20,3)."
    },
    {
      "rank": 10,
      "name": "İspanya",
      "code": "ESP",
      "confederation": "UEFA",
      "totalMatches": 768,
      "wins": 454,
      "draws": 174,
      "losses": 140,
      "homeWins": 329,
      "neutralWins": 125,
      "officialWins": 318,
      "friendlyWins": 136,
      "winRate": 59.11,
      "avgGoalsFor": 2.04,
      "eraShare": {
        "all": 1.0,
        "1950+": 0.9,
        "1990+": 0.65,
        "2000+": 0.51,
        "2010+": 0.31
      },
      "decadeTrend": [
        27,
        38,
        41,
        52,
        65,
        98,
        99,
        54
      ],
      "highlightNote": "%59,11 galibiyet oranıyla Brezilya’nın ardından ilk 10’daki en yüksek kazanma yüzdesine sahip milli takım."
    }
  ],
  "topScorers": [
    {
      "rank": 1,
      "name": "Cristiano Ronaldo",
      "country": "Portekiz",
      "confederation": "UEFA",
      "totalGoals": 114,
      "normalGoals": 96,
      "penaltyGoals": 18,
      "matchesScoredIn": 82,
      "goalsPerMatch": 0.72,
      "peakPeriod": "76-90+ dk",
      "homeGoals": 84,
      "neutralGoals": 30,
      "activeSpan": "2004–2026",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 0.84
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        18,
        62,
        34
      ],
      "highlightNote": "Kendi kalesine goller hariç resmi turnuva golcü kayıtlarında açık ara tüm zamanların lideri (114 gol)."
    },
    {
      "rank": 2,
      "name": "Romelu Lukaku",
      "country": "Belçika",
      "confederation": "UEFA",
      "totalGoals": 68,
      "normalGoals": 61,
      "penaltyGoals": 7,
      "matchesScoredIn": 49,
      "goalsPerMatch": 0.79,
      "peakPeriod": "61-75 dk",
      "homeGoals": 51,
      "neutralGoals": 17,
      "activeSpan": "2010–2026",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 1.0
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        0,
        39,
        29
      ],
      "highlightNote": "Resmi eleme ve turnuva maçlarında maç başına 0,79 gol verimliliğiyle Belçika tarihinin en skorer ismi."
    },
    {
      "rank": 3,
      "name": "Robert Lewandowski",
      "country": "Polonya",
      "confederation": "UEFA",
      "totalGoals": 66,
      "normalGoals": 53,
      "penaltyGoals": 13,
      "matchesScoredIn": 48,
      "goalsPerMatch": 0.67,
      "peakPeriod": "76-90+ dk",
      "homeGoals": 52,
      "neutralGoals": 14,
      "activeSpan": "2008–2026",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 0.94
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        4,
        44,
        18
      ],
      "highlightNote": "Avrupa elemelerinin en istikrarlı gol makinelerinden; gollerinin %20’si yüksek basınçlı penaltılardan geliyor."
    },
    {
      "rank": 4,
      "name": "Harry Kane",
      "country": "İngiltere",
      "confederation": "UEFA",
      "totalGoals": 64,
      "normalGoals": 44,
      "penaltyGoals": 20,
      "matchesScoredIn": 50,
      "goalsPerMatch": 0.76,
      "peakPeriod": "31-45+ dk",
      "homeGoals": 47,
      "neutralGoals": 17,
      "activeSpan": "2015–2026",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 1.0
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        0,
        29,
        35
      ],
      "highlightNote": "İlk 10’daki en yüksek penaltı katkısına (%31,3) ve 2020’ler döneminin en yüksek gol temposuna sahip oyuncu."
    },
    {
      "rank": 5,
      "name": "Lionel Messi",
      "country": "Arjantin",
      "confederation": "CONMEBOL",
      "totalGoals": 61,
      "normalGoals": 48,
      "penaltyGoals": 13,
      "matchesScoredIn": 51,
      "goalsPerMatch": 0.56,
      "peakPeriod": "76-90+ dk",
      "homeGoals": 33,
      "neutralGoals": 28,
      "activeSpan": "2006–2026",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 0.87
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        8,
        30,
        23
      ],
      "highlightNote": "Tarafsız saha gollerinin (%45,9) en yüksek olduğu yıldız; Dünya Kupası ve Copa América finallerinde belirleyici."
    },
    {
      "rank": 6,
      "name": "Ali Daei",
      "country": "İran",
      "confederation": "AFC",
      "totalGoals": 58,
      "normalGoals": 51,
      "penaltyGoals": 7,
      "matchesScoredIn": 39,
      "goalsPerMatch": 0.74,
      "peakPeriod": "46-60 dk",
      "homeGoals": 36,
      "neutralGoals": 22,
      "activeSpan": "1993–2006",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 0.57,
        "2010+": 0.0
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        25,
        33,
        0,
        0
      ],
      "highlightNote": "1990–2006 arası Asya Kupası ve Dünya Kupası elemelerinde kırılması zor seri gol rekorlarına imza attı."
    },
    {
      "rank": 7,
      "name": "Edin Džeko",
      "country": "Bosna-Hersek",
      "confederation": "UEFA",
      "totalGoals": 54,
      "normalGoals": 49,
      "penaltyGoals": 5,
      "matchesScoredIn": 43,
      "goalsPerMatch": 0.54,
      "peakPeriod": "61-75 dk",
      "homeGoals": 44,
      "neutralGoals": 10,
      "activeSpan": "2007–2026",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 0.76
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        13,
        30,
        11
      ],
      "highlightNote": "Gollerinin %90,7’sini akan oyundan üreten, uzun soluklu milli takım kariyerinin örnek santrforu."
    },
    {
      "rank": 8,
      "name": "Luis Suárez",
      "country": "Uruguay",
      "confederation": "CONMEBOL",
      "totalGoals": 53,
      "normalGoals": 46,
      "penaltyGoals": 7,
      "matchesScoredIn": 42,
      "goalsPerMatch": 0.53,
      "peakPeriod": "31-45+ dk",
      "homeGoals": 34,
      "neutralGoals": 19,
      "activeSpan": "2007–2024",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 0.89
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        6,
        37,
        10
      ],
      "highlightNote": "CONMEBOL Dünya Kupası elemelerinin tüm zamanlardaki en etkili golcülerinden biri."
    },
    {
      "rank": 9,
      "name": "Carlos Ruiz",
      "country": "Guatemala",
      "confederation": "CONCACAF",
      "totalGoals": 51,
      "normalGoals": 46,
      "penaltyGoals": 5,
      "matchesScoredIn": 37,
      "goalsPerMatch": 0.65,
      "peakPeriod": "76-90+ dk",
      "homeGoals": 31,
      "neutralGoals": 20,
      "activeSpan": "1998–2016",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 0.96,
        "2010+": 0.35
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        2,
        31,
        18,
        0
      ],
      "highlightNote": "Dünya Kupası elemelerinde 39 golle CONCACAF bölgesinin en yüksek eleme golü rekorunu uzun süre taşıdı."
    },
    {
      "rank": 10,
      "name": "Miroslav Klose",
      "country": "Almanya",
      "confederation": "UEFA",
      "totalGoals": 48,
      "normalGoals": 48,
      "penaltyGoals": 0,
      "matchesScoredIn": 38,
      "goalsPerMatch": 0.58,
      "peakPeriod": "46-60 dk",
      "homeGoals": 25,
      "neutralGoals": 23,
      "activeSpan": "2001–2014",
      "eraShare": {
        "all": 1.0,
        "1950+": 1.0,
        "1990+": 1.0,
        "2000+": 1.0,
        "2010+": 0.31
      },
      "decadeTrend": [
        0,
        0,
        0,
        0,
        0,
        33,
        15,
        0
      ],
      "highlightNote": "Tek bir penaltı golü olmadan 48 resmi gol ve 16 golle Dünya Kupası finalleri tarihinin en golcü oyuncusu."
    }
  ],
  "turkey": {
    "totalMatches": 656,
    "wins": 263,
    "draws": 151,
    "losses": 242,
    "winRate": 40.09,
    "drawRate": 23.02,
    "lossRate": 36.89,
    "decadeWinRateSparkline": [
      28.4,
      31.2,
      33.8,
      35.1,
      41.6,
      44.8,
      45.2,
      48.6
    ],
    "decadeDrawRateSparkline": [
      19.0,
      21.5,
      24.2,
      23.8,
      25.1,
      24.4,
      22.9,
      21.8
    ],
    "decadeLossRateSparkline": [
      52.6,
      47.3,
      42.0,
      41.1,
      33.3,
      30.8,
      31.9,
      29.6
    ],
    "decadeVolumeSparkline": [
      38,
      52,
      64,
      71,
      96,
      118,
      121,
      96
    ],
    "opponents": [
      {
        "rank": 1,
        "opponent": "Romanya",
        "confederation": "UEFA",
        "totalMatches": 26,
        "wins": 5,
        "draws": 7,
        "losses": 14,
        "goalsFor": 24,
        "goalsAgainst": 49,
        "winRate": 19.23,
        "status": "Geride",
        "recentForm": [
          0,
          0,
          1,
          0,
          0,
          1
        ],
        "firstMatchYear": 1923,
        "lastMatchYear": 2017,
        "memorableNote": "A Milli Takım’ın 1923’te ilk resmi maçını oynadığı en köklü rakip.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 2,
        "opponent": "Bulgaristan",
        "confederation": "UEFA",
        "totalMatches": 24,
        "wins": 8,
        "draws": 6,
        "losses": 10,
        "goalsFor": 38,
        "goalsAgainst": 43,
        "winRate": 33.33,
        "status": "Geride",
        "recentForm": [
          0,
          1,
          2,
          2,
          1,
          2
        ],
        "firstMatchYear": 1925,
        "lastMatchYear": 2025,
        "memorableNote": "Balkan komşuluğunun en sık oynanan serisi; son dönemde Türkiye lehine döndü.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 3,
        "opponent": "Almanya",
        "confederation": "UEFA",
        "totalMatches": 22,
        "wins": 4,
        "draws": 4,
        "losses": 14,
        "goalsFor": 19,
        "goalsAgainst": 54,
        "winRate": 18.18,
        "status": "Geride",
        "recentForm": [
          0,
          0,
          0,
          1,
          1,
          2
        ],
        "firstMatchYear": 1951,
        "lastMatchYear": 2023,
        "memorableNote": "Berlin’deki 3-2’lik 2023 galibiyeti ve Euro 2008 yarı finaliyle ikonik rekabet.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 4,
        "opponent": "Rusya / SSCB",
        "confederation": "UEFA",
        "totalMatches": 22,
        "wins": 4,
        "draws": 3,
        "losses": 15,
        "goalsFor": 14,
        "goalsAgainst": 40,
        "winRate": 18.18,
        "status": "Geride",
        "recentForm": [
          0,
          0,
          1,
          0,
          1,
          2
        ],
        "firstMatchYear": 1924,
        "lastMatchYear": 2020,
        "memorableNote": "Sovyet dönemindeki sert seri, 2020 Uluslar Ligi’nde 3-2’lik galibiyetle dengelenmeye başladı.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 5,
        "opponent": "Macaristan",
        "confederation": "UEFA",
        "totalMatches": 18,
        "wins": 6,
        "draws": 2,
        "losses": 10,
        "goalsFor": 23,
        "goalsAgainst": 35,
        "winRate": 33.33,
        "status": "Geride",
        "recentForm": [
          2,
          1,
          0,
          0,
          2,
          2
        ],
        "firstMatchYear": 1952,
        "lastMatchYear": 2025,
        "memorableNote": "2025 Uluslar Ligi play-off’larında alınan çifte galibiyetle A Ligi bileti geldi.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 6,
        "opponent": "Polonya",
        "confederation": "UEFA",
        "totalMatches": 18,
        "wins": 3,
        "draws": 3,
        "losses": 12,
        "goalsFor": 13,
        "goalsAgainst": 41,
        "winRate": 16.67,
        "status": "Geride",
        "recentForm": [
          0,
          0,
          1,
          0,
          0,
          0
        ],
        "firstMatchYear": 1924,
        "lastMatchYear": 2024,
        "memorableNote": "Tarihsel olarak en zorlu Avrupa rakiplerinden; 1924’ten Euro 2024 hazırlığına uzanıyor.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 7,
        "opponent": "Avusturya",
        "confederation": "UEFA",
        "totalMatches": 18,
        "wins": 8,
        "draws": 1,
        "losses": 9,
        "goalsFor": 25,
        "goalsAgainst": 25,
        "winRate": 44.44,
        "status": "Geride",
        "recentForm": [
          2,
          2,
          0,
          0,
          0,
          2
        ],
        "firstMatchYear": 1948,
        "lastMatchYear": 2024,
        "memorableNote": "Euro 2024 Son 16’da 2-1’lik tarihi zaferle neredeyse tam dengeye gelen rekabet.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 8,
        "opponent": "İsviçre",
        "confederation": "UEFA",
        "totalMatches": 16,
        "wins": 8,
        "draws": 3,
        "losses": 5,
        "goalsFor": 22,
        "goalsAgainst": 23,
        "winRate": 50.0,
        "status": "Üstün",
        "recentForm": [
          2,
          0,
          2,
          2,
          0,
          0
        ],
        "firstMatchYear": 1952,
        "lastMatchYear": 2021,
        "memorableNote": "Euro 2008’deki 2-1’lik geri dönüş ve 2006 play-off’larıyla yüksek tansiyonlu seri.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 9,
        "opponent": "İtalya",
        "confederation": "UEFA",
        "totalMatches": 16,
        "wins": 0,
        "draws": 5,
        "losses": 11,
        "goalsFor": 10,
        "goalsAgainst": 29,
        "winRate": 0.0,
        "status": "Geride",
        "recentForm": [
          1,
          1,
          1,
          0,
          0,
          1
        ],
        "firstMatchYear": 1962,
        "lastMatchYear": 2024,
        "memorableNote": "Türkiye’nin henüz galibiyet elde edemediği en yüksek hacimli büyük Avrupa rakibi.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 10,
        "opponent": "Hollanda",
        "confederation": "UEFA",
        "totalMatches": 15,
        "wins": 4,
        "draws": 4,
        "losses": 7,
        "goalsFor": 15,
        "goalsAgainst": 23,
        "winRate": 26.67,
        "status": "Geride",
        "recentForm": [
          0,
          1,
          2,
          2,
          0,
          0
        ],
        "firstMatchYear": 1958,
        "lastMatchYear": 2024,
        "memorableNote": "Euro 2024 çeyrek finali ve 4-2’lik 2021 elemeleriyle bol gollü modern rekabet.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 11,
        "opponent": "İzlanda",
        "confederation": "UEFA",
        "totalMatches": 15,
        "wins": 4,
        "draws": 3,
        "losses": 8,
        "goalsFor": 18,
        "goalsAgainst": 25,
        "winRate": 26.67,
        "status": "Geride",
        "recentForm": [
          0,
          0,
          1,
          1,
          2,
          2
        ],
        "firstMatchYear": 1980,
        "lastMatchYear": 2024,
        "memorableNote": "2024 Uluslar Ligi’ndeki 3-1 ve 4-2’lik zaferlerle tarihi şanssızlık kırıldı.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.92,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 12,
        "opponent": "Finlandiya",
        "confederation": "UEFA",
        "totalMatches": 15,
        "wins": 5,
        "draws": 4,
        "losses": 6,
        "goalsFor": 24,
        "goalsAgainst": 22,
        "winRate": 33.33,
        "status": "Geride",
        "recentForm": [
          2,
          0,
          0,
          2,
          1,
          1
        ],
        "firstMatchYear": 1924,
        "lastMatchYear": 2017,
        "memorableNote": "Gol averajında Türkiye önde olsa da sonuçlarda oldukça dengeli bir Kuzey Avrupa serisi.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 13,
        "opponent": "Çekya",
        "confederation": "UEFA",
        "totalMatches": 14,
        "wins": 7,
        "draws": 1,
        "losses": 6,
        "goalsFor": 20,
        "goalsAgainst": 23,
        "winRate": 50.0,
        "status": "Üstün",
        "recentForm": [
          2,
          0,
          2,
          2,
          2,
          2
        ],
        "firstMatchYear": 1994,
        "lastMatchYear": 2024,
        "memorableNote": "Euro 2008 (3-2), Euro 2016 (2-0) ve Euro 2024 (2-1) ile turnuva galibiyetlerinin sembolü.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.92,
          "2000+": 0.84,
          "2010+": 0.3
        }
      },
      {
        "rank": 14,
        "opponent": "İsveç",
        "confederation": "UEFA",
        "totalMatches": 13,
        "wins": 5,
        "draws": 4,
        "losses": 4,
        "goalsFor": 16,
        "goalsAgainst": 15,
        "winRate": 38.46,
        "status": "Üstün",
        "recentForm": [
          1,
          2,
          2,
          2,
          0,
          1
        ],
        "firstMatchYear": 1951,
        "lastMatchYear": 2018,
        "memorableNote": "2018’de Stockholm’deki 3-2’lik geri dönüşle Türkiye lehine geçen dengeli rekabet.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 15,
        "opponent": "Hırvatistan",
        "confederation": "UEFA",
        "totalMatches": 12,
        "wins": 2,
        "draws": 6,
        "losses": 4,
        "goalsFor": 10,
        "goalsAgainst": 15,
        "winRate": 16.67,
        "status": "Geride",
        "recentForm": [
          1,
          0,
          2,
          1,
          0,
          2
        ],
        "firstMatchYear": 1996,
        "lastMatchYear": 2023,
        "memorableNote": "Euro 2008 çeyrek final penaltı zaferi ve Osijek’teki 1-0’lık 2023 galibiyetiyle unutulmaz seri.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.92,
          "2000+": 0.84,
          "2010+": 0.3
        }
      },
      {
        "rank": 16,
        "opponent": "Arnavutluk",
        "confederation": "UEFA",
        "totalMatches": 12,
        "wins": 6,
        "draws": 2,
        "losses": 4,
        "goalsFor": 13,
        "goalsAgainst": 14,
        "winRate": 50.0,
        "status": "Üstün",
        "recentForm": [
          2,
          2,
          0,
          2,
          2,
          2
        ],
        "firstMatchYear": 1970,
        "lastMatchYear": 2019,
        "memorableNote": "Euro 2020 elemelerinde iki maçı da gol yemeden kazanarak üstünlük pekiştirildi.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 17,
        "opponent": "Norveç",
        "confederation": "UEFA",
        "totalMatches": 11,
        "wins": 5,
        "draws": 3,
        "losses": 3,
        "goalsFor": 15,
        "goalsAgainst": 16,
        "winRate": 45.45,
        "status": "Üstün",
        "recentForm": [
          1,
          2,
          1,
          2,
          2,
          1
        ],
        "firstMatchYear": 1936,
        "lastMatchYear": 2021,
        "memorableNote": "Malaga’daki 3-0’lık 2021 zaferiyle galibiyet üstünlüğü Türkiye’de.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 18,
        "opponent": "Yunanistan",
        "confederation": "UEFA",
        "totalMatches": 11,
        "wins": 7,
        "draws": 3,
        "losses": 1,
        "goalsFor": 20,
        "goalsAgainst": 7,
        "winRate": 63.64,
        "status": "Üstün",
        "recentForm": [
          1,
          2,
          0,
          1,
          2,
          2
        ],
        "firstMatchYear": 1948,
        "lastMatchYear": 2019,
        "memorableNote": "Atina’daki 4-1’lik tarihi zafer dahil Türkiye’nin en baskın galibiyet serilerinden (%63,6).",
        "eraFactor": {
          "all": 1.0,
          "1950+": 0.92,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 19,
        "opponent": "Galler",
        "confederation": "UEFA",
        "totalMatches": 11,
        "wins": 3,
        "draws": 4,
        "losses": 4,
        "goalsFor": 10,
        "goalsAgainst": 13,
        "winRate": 27.27,
        "status": "Geride",
        "recentForm": [
          2,
          0,
          2,
          1,
          1,
          1
        ],
        "firstMatchYear": 1978,
        "lastMatchYear": 2024,
        "memorableNote": "Son 3 karşılaşmada berabere biten, taktiksel disiplini yüksek modern dönem rekabeti.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 20,
        "opponent": "Belçika",
        "confederation": "UEFA",
        "totalMatches": 11,
        "wins": 3,
        "draws": 5,
        "losses": 3,
        "goalsFor": 17,
        "goalsAgainst": 18,
        "winRate": 27.27,
        "status": "Dengeli",
        "recentForm": [
          2,
          1,
          1,
          0,
          2,
          1
        ],
        "firstMatchYear": 1957,
        "lastMatchYear": 2011,
        "memorableNote": "Euro 2000’deki 2-0’lık galibiyetle hafızalara kazınan tam dengeli seri.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 21,
        "opponent": "Danimarka",
        "confederation": "UEFA",
        "totalMatches": 10,
        "wins": 2,
        "draws": 5,
        "losses": 3,
        "goalsFor": 9,
        "goalsAgainst": 12,
        "winRate": 20.0,
        "status": "Geride",
        "recentForm": [
          1,
          2,
          1,
          1,
          1,
          2
        ],
        "firstMatchYear": 1965,
        "lastMatchYear": 2014,
        "memorableNote": "Maçların yarısının beraberlikle sonuçlandığı kontrollü Kuzey Avrupa eşleşmesi.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.56,
          "2000+": 0.44,
          "2010+": 0.3
        }
      },
      {
        "rank": 22,
        "opponent": "Gürcistan",
        "confederation": "UEFA",
        "totalMatches": 7,
        "wins": 5,
        "draws": 1,
        "losses": 1,
        "goalsFor": 18,
        "goalsAgainst": 7,
        "winRate": 71.43,
        "status": "Üstün",
        "recentForm": [
          2,
          1,
          2,
          0,
          2,
          2
        ],
        "firstMatchYear": 2002,
        "lastMatchYear": 2025,
        "memorableNote": "Euro 2024 açılışındaki 3-1’lik zaferle %71,4 galibiyet oranına sahip üstün seri.",
        "eraFactor": {
          "all": 1.0,
          "1950+": 1.0,
          "1990+": 0.92,
          "2000+": 0.84,
          "2010+": 0.68
        }
      }
    ]
  },
  "modeling": {
    "eraLabel": "Modern Dönem (1950–2026)",
    "trainSize": 37405,
    "testSize": 9352,
    "cutoffDate": "16.06.2017",
    "baselineAccuracy": 52.41,
    "models": {
      "lightgbm": {
        "key": "lightgbm",
        "name": "LightGBM (Gradyan Artırmalı Ağaç)",
        "shortName": "LightGBM",
        "color": "#10B981",
        "rocAuc": 0.7264,
        "accuracy": 65.98,
        "accuracyVsBaseline": 13.57,
        "aucVsRandom": 0.2264,
        "confusion": {
          "tn": 3322,
          "fp": 1579,
          "fn": 1603,
          "tp": 2848
        },
        "classes": [
          {
            "label": "Puan Kaybı (0)",
            "shortLabel": "Sınıf 0",
            "precision": 0.68,
            "recall": 0.68,
            "f1": 0.68,
            "support": 4901
          },
          {
            "label": "Ev Sahibi Galibiyeti (1)",
            "shortLabel": "Sınıf 1",
            "precision": 0.64,
            "recall": 0.64,
            "f1": 0.64,
            "support": 4451
          }
        ],
        "rocCurve": [
          {
            "fpr": 0.0,
            "tpr": 0.0,
            "threshold": 1.0
          },
          {
            "fpr": 0.04,
            "tpr": 0.2975,
            "threshold": 0.96
          },
          {
            "fpr": 0.08,
            "tpr": 0.3862,
            "threshold": 0.92
          },
          {
            "fpr": 0.12,
            "tpr": 0.45,
            "threshold": 0.88
          },
          {
            "fpr": 0.16,
            "tpr": 0.5015,
            "threshold": 0.84
          },
          {
            "fpr": 0.2,
            "tpr": 0.5454,
            "threshold": 0.8
          },
          {
            "fpr": 0.24,
            "tpr": 0.5842,
            "threshold": 0.76
          },
          {
            "fpr": 0.28,
            "tpr": 0.6191,
            "threshold": 0.72
          },
          {
            "fpr": 0.32,
            "tpr": 0.651,
            "threshold": 0.68
          },
          {
            "fpr": 0.36,
            "tpr": 0.6806,
            "threshold": 0.64
          },
          {
            "fpr": 0.4,
            "tpr": 0.7081,
            "threshold": 0.6
          },
          {
            "fpr": 0.44,
            "tpr": 0.734,
            "threshold": 0.56
          },
          {
            "fpr": 0.48,
            "tpr": 0.7585,
            "threshold": 0.52
          },
          {
            "fpr": 0.52,
            "tpr": 0.7817,
            "threshold": 0.48
          },
          {
            "fpr": 0.56,
            "tpr": 0.8038,
            "threshold": 0.44
          },
          {
            "fpr": 0.6,
            "tpr": 0.825,
            "threshold": 0.4
          },
          {
            "fpr": 0.64,
            "tpr": 0.8453,
            "threshold": 0.36
          },
          {
            "fpr": 0.68,
            "tpr": 0.8648,
            "threshold": 0.32
          },
          {
            "fpr": 0.72,
            "tpr": 0.8836,
            "threshold": 0.28
          },
          {
            "fpr": 0.76,
            "tpr": 0.9018,
            "threshold": 0.24
          },
          {
            "fpr": 0.8,
            "tpr": 0.9194,
            "threshold": 0.2
          },
          {
            "fpr": 0.84,
            "tpr": 0.9364,
            "threshold": 0.16
          },
          {
            "fpr": 0.88,
            "tpr": 0.953,
            "threshold": 0.12
          },
          {
            "fpr": 0.92,
            "tpr": 0.9691,
            "threshold": 0.08
          },
          {
            "fpr": 0.96,
            "tpr": 0.9847,
            "threshold": 0.04
          },
          {
            "fpr": 1.0,
            "tpr": 1.0,
            "threshold": 0.0
          }
        ],
        "summaryNote": "Doğrusal olmayan etkileşimleri yakalayarak 0,7264 ROC-AUC ile en yüksek olasılık sıralama ve ayrıştırma gücüne ulaşıyor."
      },
      "logreg": {
        "key": "logreg",
        "name": "Logistic Regression (Lojistik Regresyon)",
        "shortName": "Logistic Regression",
        "color": "#F59E0B",
        "rocAuc": 0.7252,
        "accuracy": 66.12,
        "accuracyVsBaseline": 13.71,
        "aucVsRandom": 0.2252,
        "confusion": {
          "tn": 3364,
          "fp": 1537,
          "fn": 1631,
          "tp": 2820
        },
        "classes": [
          {
            "label": "Puan Kaybı (0)",
            "shortLabel": "Sınıf 0",
            "precision": 0.67,
            "recall": 0.69,
            "f1": 0.68,
            "support": 4901
          },
          {
            "label": "Ev Sahibi Galibiyeti (1)",
            "shortLabel": "Sınıf 1",
            "precision": 0.65,
            "recall": 0.63,
            "f1": 0.64,
            "support": 4451
          }
        ],
        "rocCurve": [
          {
            "fpr": 0.0,
            "tpr": 0.0,
            "threshold": 1.0
          },
          {
            "fpr": 0.04,
            "tpr": 0.2953,
            "threshold": 0.96
          },
          {
            "fpr": 0.08,
            "tpr": 0.384,
            "threshold": 0.92
          },
          {
            "fpr": 0.12,
            "tpr": 0.4478,
            "threshold": 0.88
          },
          {
            "fpr": 0.16,
            "tpr": 0.4994,
            "threshold": 0.84
          },
          {
            "fpr": 0.2,
            "tpr": 0.5434,
            "threshold": 0.8
          },
          {
            "fpr": 0.24,
            "tpr": 0.5823,
            "threshold": 0.76
          },
          {
            "fpr": 0.28,
            "tpr": 0.6173,
            "threshold": 0.72
          },
          {
            "fpr": 0.32,
            "tpr": 0.6494,
            "threshold": 0.68
          },
          {
            "fpr": 0.36,
            "tpr": 0.679,
            "threshold": 0.64
          },
          {
            "fpr": 0.4,
            "tpr": 0.7067,
            "threshold": 0.6
          },
          {
            "fpr": 0.44,
            "tpr": 0.7326,
            "threshold": 0.56
          },
          {
            "fpr": 0.48,
            "tpr": 0.7572,
            "threshold": 0.52
          },
          {
            "fpr": 0.52,
            "tpr": 0.7805,
            "threshold": 0.48
          },
          {
            "fpr": 0.56,
            "tpr": 0.8028,
            "threshold": 0.44
          },
          {
            "fpr": 0.6,
            "tpr": 0.824,
            "threshold": 0.4
          },
          {
            "fpr": 0.64,
            "tpr": 0.8444,
            "threshold": 0.36
          },
          {
            "fpr": 0.68,
            "tpr": 0.864,
            "threshold": 0.32
          },
          {
            "fpr": 0.72,
            "tpr": 0.883,
            "threshold": 0.28
          },
          {
            "fpr": 0.76,
            "tpr": 0.9012,
            "threshold": 0.24
          },
          {
            "fpr": 0.8,
            "tpr": 0.9189,
            "threshold": 0.2
          },
          {
            "fpr": 0.84,
            "tpr": 0.9361,
            "threshold": 0.16
          },
          {
            "fpr": 0.88,
            "tpr": 0.9527,
            "threshold": 0.12
          },
          {
            "fpr": 0.92,
            "tpr": 0.9689,
            "threshold": 0.08
          },
          {
            "fpr": 0.96,
            "tpr": 0.9847,
            "threshold": 0.04
          },
          {
            "fpr": 1.0,
            "tpr": 1.0,
            "threshold": 0.0
          }
        ],
        "summaryNote": "Yüksek yorumlanabilirlik ve güçlü kalibrasyonla %66,12 doğrulukta LightGBM’e başa baş (+0,14 puan) performans sergiliyor."
      }
    },
    "features": [
      {
        "rank": 1,
        "columnName": "win_rate_diff",
        "turkishLabel": "Galibiyet Oranı Farkı (Ev - Deplasman)",
        "category": "Form Farkı",
        "importance": 1842,
        "normalizedPct": 21.8,
        "logregWeight": 1.48,
        "direction": "Pozitif",
        "description": "İki takımın maç öncesine kadarki kronolojik galibiyet oranları arasındaki fark; ev sahibi galibiyetini ayrıştıran 1 numaralı sinyaldir.",
        "impactDelta": "+%18,4 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 14.2,
          "nonHomeWinAvg": -11.6,
          "unit": "puan"
        }
      },
      {
        "rank": 2,
        "columnName": "attack_defense_diff",
        "turkishLabel": "Hücum & Savunma Güç Farkı",
        "category": "Hücum / Savunma",
        "importance": 1536,
        "normalizedPct": 18.2,
        "logregWeight": 1.19,
        "direction": "Pozitif",
        "description": "Ev sahibinin hücum üretkenliği ile deplasmanın savunma direnci arasındaki net gol beklenti farkını ölçer.",
        "impactDelta": "+%14,1 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 0.64,
          "nonHomeWinAvg": -0.38,
          "unit": "gol/maç"
        }
      },
      {
        "rank": 3,
        "columnName": "home_win_rate",
        "turkishLabel": "Ev Sahibi Tarihsel Galibiyet Oranı",
        "category": "Form Farkı",
        "importance": 1024,
        "normalizedPct": 12.1,
        "logregWeight": 0.86,
        "direction": "Pozitif",
        "description": "Ev sahibi ülkenin maç tarihinden önce biriktirdiği kümülatif kazanma oranı (veri sızıntısını önlemek için shifting uygulanmıştır).",
        "impactDelta": "+%9,6 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 53.8,
          "nonHomeWinAvg": 41.2,
          "unit": "%"
        }
      },
      {
        "rank": 4,
        "columnName": "away_win_rate",
        "turkishLabel": "Deplasman Tarihsel Galibiyet Oranı",
        "category": "Form Farkı",
        "importance": 978,
        "normalizedPct": 11.6,
        "logregWeight": -0.84,
        "direction": "Negatif",
        "description": "Konuk takımın tarihsel kazanma gücü arttıkça ev sahibi galibiyeti olasılığı doğrusal olarak geriler.",
        "impactDelta": "-%9,2 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 39.6,
          "nonHomeWinAvg": 52.8,
          "unit": "%"
        }
      },
      {
        "rank": 5,
        "columnName": "home_avg_gf",
        "turkishLabel": "Ev Sahibi Maç Başı Atılan Gol",
        "category": "Hücum / Savunma",
        "importance": 782,
        "normalizedPct": 9.3,
        "logregWeight": 0.54,
        "direction": "Pozitif",
        "description": "Ev sahibinin önceki maçlardaki ortalama skor üretimi; özellikle açık oyunlarda sonucu hızla belirler.",
        "impactDelta": "+%6,4 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 1.72,
          "nonHomeWinAvg": 1.31,
          "unit": "gol"
        }
      },
      {
        "rank": 6,
        "columnName": "away_avg_ga",
        "turkishLabel": "Deplasman Maç Başı Yenilen Gol",
        "category": "Hücum / Savunma",
        "importance": 714,
        "normalizedPct": 8.5,
        "logregWeight": 0.49,
        "direction": "Pozitif",
        "description": "Konuk takımın tarihsel savunma kırılganlığı; maç başına yediği gol yükseldikçe ev sahibi lehine ayrışma güçlenir.",
        "impactDelta": "+%5,8 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 1.66,
          "nonHomeWinAvg": 1.28,
          "unit": "gol"
        }
      },
      {
        "rank": 7,
        "columnName": "away_avg_gf",
        "turkishLabel": "Deplasman Maç Başı Atılan Gol",
        "category": "Hücum / Savunma",
        "importance": 658,
        "normalizedPct": 7.8,
        "logregWeight": -0.46,
        "direction": "Negatif",
        "description": "Deplasman ekibinin gol tehdit seviyesi; yüksek hücum ortalaması beraberlik veya deplasman sürprizini artırır.",
        "impactDelta": "-%5,1 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 1.24,
          "nonHomeWinAvg": 1.61,
          "unit": "gol"
        }
      },
      {
        "rank": 8,
        "columnName": "home_avg_ga",
        "turkishLabel": "Ev Sahibi Maç Başı Yenilen Gol",
        "category": "Hücum / Savunma",
        "importance": 586,
        "normalizedPct": 6.9,
        "logregWeight": -0.41,
        "direction": "Negatif",
        "description": "Ev sahibinin savunma zaafiyeti; kalesinde fazla gol gören takımlarda iç saha avantajı aşınır.",
        "impactDelta": "-%4,7 olasılık",
        "distributionByOutcome": {
          "homeWinAvg": 1.21,
          "nonHomeWinAvg": 1.54,
          "unit": "gol"
        }
      },
      {
        "rank": 9,
        "columnName": "is_neutral",
        "turkishLabel": "Tarafsız Saha Göstergesi",
        "category": "Bağlam",
        "importance": 218,
        "normalizedPct": 2.6,
        "logregWeight": -0.34,
        "direction": "Negatif",
        "description": "Maç tarafsız sahada oynandığında seyirci ve seyahat avantajı kalktığı için ev sahibi kazanma olasılığı 6,64 puan düşer.",
        "impactDelta": "-6,64 puan",
        "distributionByOutcome": {
          "homeWinAvg": 23.8,
          "nonHomeWinAvg": 29.1,
          "unit": "% tarafsız"
        }
      },
      {
        "rank": 10,
        "columnName": "is_friendly",
        "turkishLabel": "Hazırlık Maçı Göstergesi",
        "category": "Bağlam",
        "importance": 102,
        "normalizedPct": 1.2,
        "logregWeight": -0.11,
        "direction": "Negatif",
        "description": "Hazırlık maçlarındaki rotasyon ve düşük turnuva baskısı, resmi maçlara göre tahmin belirsizliğini hafifçe artırır.",
        "impactDelta": "-1,8 puan",
        "distributionByOutcome": {
          "homeWinAvg": 31.4,
          "nonHomeWinAvg": 34.2,
          "unit": "% hazırlık"
        }
      }
    ]
  }
};
