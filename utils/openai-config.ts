/**
 * OpenAI API設定
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const OPENAI_API_KEY_STORAGE = 'openai_api_key';

/**
 * OpenAI APIキーを保存
 */
export async function saveOpenAIApiKey(apiKey: string): Promise<void> {
  await AsyncStorage.setItem(OPENAI_API_KEY_STORAGE, apiKey);
}

/**
 * OpenAI APIキーを取得
 */
export async function getOpenAIApiKey(): Promise<string | null> {
  return await AsyncStorage.getItem(OPENAI_API_KEY_STORAGE);
}

/**
 * OpenAI APIキーを削除
 */
export async function deleteOpenAIApiKey(): Promise<void> {
  await AsyncStorage.removeItem(OPENAI_API_KEY_STORAGE);
}

/**
 * OpenAI APIキーが設定されているか確認
 */
export async function hasOpenAIApiKey(): Promise<boolean> {
  const apiKey = await getOpenAIApiKey();
  return apiKey !== null && apiKey.trim().length > 0;
}
