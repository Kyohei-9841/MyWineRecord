/**
 * ワインデータの型定義
 */

/**
 * ワインの情報を表すインターフェース
 */
export interface Wine {
  /** UUID */
  id: string;
  /** ワイン名（必須） */
  name: string;
  /** 生産者 */
  producer?: string;
  /** 生産国 */
  country?: string;
  /** 産地 */
  region?: string;
  /** ヴィンテージ（年） */
  vintage?: number;
  /** ブドウ品種 */
  grapeVariety?: string;
  /** 飲んだ日付 (ISO 8601形式) */
  drinkDate: string;
  /** 評価 (1-5) */
  rating: number;
  /** メモ（ユーザー自由入力） */
  notes?: string;
  /** 概要（AIによる詳細な説明） */
  description?: string;
  /** 香り・味わい・特徴（AI分析または手動入力） */
  aromaProfile?: string;
  /** 合う料理（AI分析または手動入力） */
  foodPairing?: string;
  /** 写真のローカルURI */
  photoUri?: string;
  /** 作成日時 (ISO 8601形式) */
  createdAt: string;
  /** 更新日時 (ISO 8601形式) */
  updatedAt: string;
  /** 並び順（小さいほど先頭） */
  sortOrder?: number;
}

/**
 * ワイン登録・編集フォーム用のデータ型
 * id, createdAt, updatedAt は自動生成されるため除外
 */
export type WineFormData = Omit<Wine, 'id' | 'createdAt' | 'updatedAt'>;
