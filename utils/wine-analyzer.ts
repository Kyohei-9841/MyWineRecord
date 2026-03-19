/**
 * Cloudflare Worker経由でワイン画像から情報を抽出
 */

import * as FileSystem from 'expo-file-system/legacy';

const API_URL = 'https://wine-analyzer-api.ibanyohei.workers.dev';

export interface WineAnalysisResult {
  name?: string;
  producer?: string;
  country?: string;
  region?: string;
  vintage?: number;
  grapeVariety?: string;
  aromaProfile?: string;
  foodPairing?: string;
  description?: string;
  confidence: 'high' | 'medium' | 'low';
  error?: string;
}

/**
 * 画像をBase64に変換
 */
async function imageToBase64(uri: string): Promise<string> {
  try {
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: 'base64',
    });
    return base64;
  } catch (error) {
    console.error('Error converting image to base64:', error);
    throw new Error('画像の変換に失敗しました');
  }
}

/**
 * ワイン画像を分析
 */
export async function analyzeWineImage(imageUri: string): Promise<WineAnalysisResult> {
  try {
    // 画像をBase64に変換
    const imageBase64 = await imageToBase64(imageUri);

    // Cloudflare Worker APIを呼び出し
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ imageBase64 }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error:', errorData);

      return {
        confidence: 'low',
        error: errorData.error || 'API エラーが発生しました',
      };
    }

    const result = await response.json();

    // エラーレスポンスの場合
    if (result.error) {
      return {
        confidence: 'low',
        error: result.error,
      };
    }

    // 句読点で改行を入れる関数
    const formatWithLineBreaks = (text: string | undefined): string | undefined => {
      if (!text) return undefined;
      // 句読点（。）の後に改行を追加（ただし、すでに改行がある場合は追加しない）
      return text.replace(/。(?!\n)/g, '。\n').trim();
    };

    // 成功時
    return {
      name: result.name || undefined,
      producer: result.producer || undefined,
      country: result.country || undefined,
      region: result.region || undefined,
      vintage: result.vintage || undefined,
      grapeVariety: result.grapeVariety || undefined,
      aromaProfile: formatWithLineBreaks(result.aromaProfile),
      foodPairing: formatWithLineBreaks(result.foodPairing),
      description: formatWithLineBreaks(result.description),
      confidence: result.confidence || 'medium',
    };
  } catch (error) {
    console.error('Wine analysis error:', error);
    return {
      confidence: 'low',
      error: error instanceof Error ? error.message : 'ワイン情報の抽出に失敗しました',
    };
  }
}
