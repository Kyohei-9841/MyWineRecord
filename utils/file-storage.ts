/**
 * ファイルストレージユーティリティ
 *
 * 注: Phase 2では画像URIをそのまま使用します
 * 本番環境では、expo-file-systemを使用してアプリ専用ディレクトリに保存することを推奨します
 */

/**
 * 画像をアプリ専用ディレクトリに保存する
 * @param uri 元の画像URI
 * @param wineId ワインのID
 * @returns 保存された画像のURI
 */
export async function saveImage(uri: string, wineId: string): Promise<string> {
  // 現時点ではURIをそのまま返す
  // 実機では画像ピッカーが返すURIがそのまま使用可能
  return uri;
}

/**
 * 画像を削除する
 * @param uri 削除する画像のURI
 */
export async function deleteImage(uri: string): Promise<void> {
  // 現時点では何もしない
  // URIを直接使用しているため、ファイル削除は不要
  return;
}
