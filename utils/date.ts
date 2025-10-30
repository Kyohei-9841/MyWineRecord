/**
 * 日付フォーマットユーティリティ
 */

/**
 * ISO 8601形式の日付文字列を日本語形式にフォーマットする
 * @param isoString ISO 8601形式の日付文字列
 * @returns 「2025年10月23日」形式の文字列
 */
export function formatDateToJapanese(isoString: string): string {
  const date = new Date(isoString);

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  return `${year}年${month}月${day}日`;
}

/**
 * 現在の日時をISO 8601形式で取得する
 * @returns ISO 8601形式の日時文字列
 */
export function getCurrentISOString(): string {
  return new Date().toISOString();
}
