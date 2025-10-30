/**
 * ブドウ品種マスターデータ
 * 有名な赤・白ブドウ品種をカテゴリー別に管理
 */

export interface GrapeVariety {
  name: string;
  category: 'red' | 'white';
}

// 赤ワイン用ブドウ品種
export const RED_GRAPE_VARIETIES = [
  'カベルネ・ソーヴィニヨン',
  'メルロー',
  'ピノ・ノワール',
  'シラー/シラーズ',
  'テンプラニーリョ',
  'サンジョヴェーゼ',
  'ネッビオーロ',
  'ジンファンデル',
  'マルベック',
  'グルナッシュ',
  'カベルネ・フラン',
  'プティ・ヴェルド',
  'カルメネール',
  'ムールヴェードル',
  'ガメイ',
];

// 白ワイン用ブドウ品種
export const WHITE_GRAPE_VARIETIES = [
  'シャルドネ',
  'ソーヴィニヨン・ブラン',
  'リースリング',
  'ピノ・グリ/ピノ・グリージョ',
  'ゲヴュルツトラミネール',
  'セミヨン',
  'ヴィオニエ',
  'アルバリーニョ',
  'グリューナー・フェルトリーナー',
  'シュナン・ブラン',
  'ミュスカデ',
  'トレッビアーノ',
  'ヴェルメンティーノ',
  'マスカット',
  'コルテーゼ',
];

// すべてのブドウ品種（カテゴリー別にソート）
export const ALL_GRAPE_VARIETIES: GrapeVariety[] = [
  ...RED_GRAPE_VARIETIES.map((name) => ({ name, category: 'red' as const })),
  ...WHITE_GRAPE_VARIETIES.map((name) => ({ name, category: 'white' as const })),
];

// ブドウ品種名のリスト（フラット）
export const GRAPE_VARIETY_NAMES = [
  ...RED_GRAPE_VARIETIES,
  ...WHITE_GRAPE_VARIETIES,
];
