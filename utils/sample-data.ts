/**
 * スクリーンショット撮影用のサンプルデータ
 */

import { Wine } from '@/types/wine';
import { Asset } from 'expo-asset';

/**
 * サンプルワインデータ（12本）
 * スクリーンショット撮影用に、バラエティに富んだデータを用意
 */
export const SAMPLE_WINES: Omit<Wine, 'id' | 'createdAt' | 'updatedAt'>[] = [
  // 1. フランス・ボルドー（赤）- ヒーロー画像用
  {
    name: 'シャトー・マルゴー',
    producer: 'シャトー・マルゴー',
    country: 'フランス',
    region: 'ボルドー、マルゴー',
    vintage: 2015,
    grapeVariety: 'カベルネ・ソーヴィニヨン、メルロー',
    drinkDate: '2025-10-15',
    rating: 5,
    notes: 'エレガントで洗練された味わい。シルキーなタンニンと長い余韻が特徴。特別な記念日に。',
    photoUri: undefined, // 手動で設定
  },

  // 2. イタリア・トスカーナ（赤）
  {
    name: 'ブルネッロ・ディ・モンタルチーノ',
    producer: 'バンフィ',
    country: 'イタリア',
    region: 'トスカーナ、モンタルチーノ',
    vintage: 2016,
    grapeVariety: 'サンジョヴェーゼ',
    drinkDate: '2025-09-22',
    rating: 5,
    notes: '力強いボディとエレガントさを兼ね備えた傑作。チェリーやスパイスの香り。',
    photoUri: undefined,
  },

  // 3. フランス・ブルゴーニュ（白）
  {
    name: 'シャブリ・グラン・クリュ',
    producer: 'ウィリアム・フェーブル',
    country: 'フランス',
    region: 'ブルゴーニュ、シャブリ',
    vintage: 2020,
    grapeVariety: 'シャルドネ',
    drinkDate: '2025-08-10',
    rating: 4,
    notes: 'ミネラル感豊かで爽やかな酸味。牡蠣料理と最高の相性。',
    photoUri: undefined,
  },

  // 4. フランス・シャンパーニュ（スパークリング）
  {
    name: 'ドン・ペリニヨン',
    producer: 'モエ・エ・シャンドン',
    country: 'フランス',
    region: 'シャンパーニュ',
    vintage: 2012,
    grapeVariety: 'シャルドネ、ピノ・ノワール',
    drinkDate: '2025-10-01',
    rating: 5,
    notes: '繊細な泡立ちと複雑な香り。お祝いの席にふさわしい一本。',
    photoUri: undefined,
  },

  // 5. アメリカ・ナパバレー（赤）
  {
    name: 'オーパス・ワン',
    producer: 'オーパス・ワン・ワイナリー',
    country: 'アメリカ',
    region: 'カリフォルニア、ナパバレー',
    vintage: 2018,
    grapeVariety: 'カベルネ・ソーヴィニヨン',
    drinkDate: '2025-09-05',
    rating: 5,
    notes: 'リッチで凝縮された果実味。ナパの最高峰ワイン。',
    photoUri: undefined,
  },

  // 6. フランス・プロヴァンス（ロゼ）
  {
    name: 'シャトー・デスクラン　ウィスパリング・エンジェル',
    producer: 'シャトー・デスクラン',
    country: 'フランス',
    region: 'プロヴァンス',
    vintage: 2023,
    grapeVariety: 'グルナッシュ、サンソー',
    drinkDate: '2025-07-20',
    rating: 4,
    notes: '淡いピンク色が美しい。フレッシュで軽やかな味わい。夏のテラスで。',
    photoUri: undefined,
  },

  // 7. スペイン・リオハ（赤）
  {
    name: 'マルケス・デ・リスカル　レセルバ',
    producer: 'マルケス・デ・リスカル',
    country: 'スペイン',
    region: 'リオハ',
    vintage: 2017,
    grapeVariety: 'テンプラニーリョ',
    drinkDate: '2025-08-18',
    rating: 4,
    notes: 'スパイシーで熟成感のある味わい。コストパフォーマンス抜群。',
    photoUri: undefined,
  },

  // 8. ドイツ・モーゼル（白）
  {
    name: 'ドクター・ローゼン　リースリング',
    producer: 'ドクター・ローゼン',
    country: 'ドイツ',
    region: 'モーゼル',
    vintage: 2021,
    grapeVariety: 'リースリング',
    drinkDate: '2025-06-30',
    rating: 4,
    notes: '華やかなアロマと心地よい甘み。アジア料理にも合う。',
    photoUri: undefined,
  },

  // 9. チリ・マイポバレー（赤）
  {
    name: 'コンチャ・イ・トロ　カッシェロ・デル・ディアブロ',
    producer: 'コンチャ・イ・トロ',
    country: 'チリ',
    region: 'マイポバレー',
    vintage: 2021,
    grapeVariety: 'カベルネ・ソーヴィニヨン',
    drinkDate: '2025-07-15',
    rating: 3,
    notes: 'コスパ最高の定番ワイン。カジュアルに楽しめる。',
    photoUri: undefined,
  },

  // 10. ニュージーランド・マールボロ（白）
  {
    name: 'クラウディ・ベイ　ソーヴィニヨン・ブラン',
    producer: 'クラウディ・ベイ',
    country: 'ニュージーランド',
    region: 'マールボロ',
    vintage: 2023,
    grapeVariety: 'ソーヴィニヨン・ブラン',
    drinkDate: '2025-09-10',
    rating: 4,
    notes: '爽やかなグレープフルーツの香り。魚料理と相性抜群。',
    photoUri: undefined,
  },

  // 11. イタリア・ヴェネト（スパークリング）
  {
    name: 'プロセッコ　ヴァルドッビアーデネ',
    producer: 'ビソル',
    country: 'イタリア',
    region: 'ヴェネト',
    vintage: 2023,
    grapeVariety: 'グレラ',
    drinkDate: '2025-08-25',
    rating: 4,
    notes: 'フルーティーで飲みやすい。気軽に楽しめるスパークリング。',
    photoUri: undefined,
  },

  // 12. オーストラリア・バロッサバレー（赤）
  {
    name: 'ペンフォールズ　クヌンガヒル',
    producer: 'ペンフォールズ',
    country: 'オーストラリア',
    region: 'バロッサバレー',
    vintage: 2020,
    grapeVariety: 'シラーズ、カベルネ・ソーヴィニヨン',
    drinkDate: '2025-07-05',
    rating: 3,
    notes: 'ジャミーな果実味とスパイシーさ。BBQに最適。',
    photoUri: undefined,
  },
];

/**
 * 画像ファイル名のマッピング
 * assets/sample-wines/ に配置する画像ファイル名
 */
export const WINE_IMAGE_MAP: Record<number, string> = {
  0: 'wine-01-red-bordeaux.jpg', // シャトー・マルゴー
  1: 'wine-02-red-italian.jpg', // ブルネッロ
  2: 'wine-03-white.jpg', // シャブリ
  3: 'wine-04-champagne.jpg', // ドン・ペリニヨン
  4: 'wine-05-red-napa.jpg', // オーパス・ワン
  5: 'wine-06-rose.jpg', // ロゼ
  6: 'wine-07-red-rioja.jpg', // リオハ
  7: 'wine-08-white-riesling.jpg', // リースリング
  8: 'wine-09-red-chile.jpg', // チリ
  9: 'wine-10-white-nz.jpg', // ニュージーランド
  10: 'wine-11-prosecco.jpg', // プロセッコ
  11: 'wine-12-red-australia.jpg', // オーストラリア
};
