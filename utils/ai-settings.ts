/**
 * AI機能の設定管理
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const AI_ENABLED_KEY = '@ai_enabled';

/**
 * AI機能が有効かどうかを取得
 */
export async function isAIEnabled(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(AI_ENABLED_KEY);
    // デフォルトはfalse（無効）
    return value === 'true';
  } catch (error) {
    console.error('Error reading AI enabled setting:', error);
    return false;
  }
}

/**
 * AI機能の有効/無効を設定
 */
export async function setAIEnabled(enabled: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(AI_ENABLED_KEY, enabled ? 'true' : 'false');
  } catch (error) {
    console.error('Error saving AI enabled setting:', error);
    throw error;
  }
}
