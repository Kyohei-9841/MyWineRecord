/**
 * OpenAI Vision APIを使ってワイン画像から情報を抽出
 */

import * as FileSystem from 'expo-file-system/legacy';
import { getOpenAIApiKey } from './openai-config';

export interface WineAnalysisResult {
  name?: string;
  producer?: string;
  country?: string;
  region?: string;
  vintage?: number;
  grapeVariety?: string;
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
 * OpenAI Vision APIでワイン画像を分析
 */
export async function analyzeWineImage(imageUri: string): Promise<WineAnalysisResult> {
  try {
    const apiKey = await getOpenAIApiKey();

    if (!apiKey) {
      return {
        confidence: 'low',
        error: 'OpenAI APIキーが設定されていません。設定画面から設定してください。',
      };
    }

    // 画像をBase64に変換
    const base64Image = await imageToBase64(imageUri);

    // OpenAI Vision APIリクエスト
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `この画像はワインのボトルまたはラベルです。以下の情報を可能な限り正確に抽出してください。

情報が不明な場合は"不明"と記載してください。

以下のJSON形式で回答してください：
{
  "name": "ワインの名前",
  "producer": "生産者名",
  "country": "生産国",
  "region": "産地",
  "vintage": ヴィンテージ年（数字のみ、不明な場合はnull）,
  "grapeVariety": "ブドウ品種",
  "confidence": "high/medium/low（情報の信頼度）"
}`,
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`,
                },
              },
            ],
          },
        ],
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenAI API Error:', errorData);

      if (response.status === 401) {
        return {
          confidence: 'low',
          error: 'APIキーが無効です。設定画面で正しいキーを設定してください。',
        };
      }

      return {
        confidence: 'low',
        error: `API エラー: ${errorData.error?.message || '不明なエラー'}`,
      };
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      return {
        confidence: 'low',
        error: 'ワイン情報を抽出できませんでした',
      };
    }

    // JSONを抽出（マークダウンのコードブロックを除去）
    let jsonString = content.trim();
    if (jsonString.startsWith('```json')) {
      jsonString = jsonString.replace(/^```json\n/, '').replace(/\n```$/, '');
    } else if (jsonString.startsWith('```')) {
      jsonString = jsonString.replace(/^```\n/, '').replace(/\n```$/, '');
    }

    const result = JSON.parse(jsonString);

    // "不明"を除外して返す
    return {
      name: result.name !== '不明' ? result.name : undefined,
      producer: result.producer !== '不明' ? result.producer : undefined,
      country: result.country !== '不明' ? result.country : undefined,
      region: result.region !== '不明' ? result.region : undefined,
      vintage: result.vintage && result.vintage !== '不明' ? result.vintage : undefined,
      grapeVariety: result.grapeVariety !== '不明' ? result.grapeVariety : undefined,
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
