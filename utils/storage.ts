/**
 * AsyncStorageを使用したワインデータの永続化ユーティリティ
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Wine } from '@/types/wine';

/** ストレージキー */
const STORAGE_KEY = '@wine_records';

/**
 * 全ワインデータを取得する
 * @returns ワインの配列
 */
export async function getAllWines(): Promise<Wine[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data === null) {
      return [];
    }
    return JSON.parse(data) as Wine[];
  } catch (error) {
    console.error('ワインデータの取得に失敗しました:', error);
    throw new Error('ワインデータの取得に失敗しました');
  }
}

/**
 * 新しいワインデータを保存する
 * @param wine 保存するワインデータ
 */
export async function saveWine(wine: Wine): Promise<void> {
  try {
    const wines = await getAllWines();
    wines.push(wine);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(wines));
  } catch (error) {
    console.error('ワインデータの保存に失敗しました:', error);
    throw new Error('ワインデータの保存に失敗しました');
  }
}

/**
 * 既存のワインデータを更新する
 * @param wine 更新するワインデータ
 */
export async function updateWine(wine: Wine): Promise<void> {
  try {
    const wines = await getAllWines();
    const index = wines.findIndex((w) => w.id === wine.id);

    if (index === -1) {
      throw new Error('更新対象のワインが見つかりません');
    }

    wines[index] = wine;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(wines));
  } catch (error) {
    console.error('ワインデータの更新に失敗しました:', error);
    throw new Error('ワインデータの更新に失敗しました');
  }
}

/**
 * ワインデータを削除する
 * @param id 削除するワインのID
 */
export async function deleteWine(id: string): Promise<void> {
  try {
    const wines = await getAllWines();
    const filteredWines = wines.filter((w) => w.id !== id);

    if (wines.length === filteredWines.length) {
      throw new Error('削除対象のワインが見つかりません');
    }

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredWines));
  } catch (error) {
    console.error('ワインデータの削除に失敗しました:', error);
    throw new Error('ワインデータの削除に失敗しました');
  }
}

/**
 * IDを指定して単一のワインデータを取得する
 * @param id 取得するワインのID
 * @returns ワインデータ、見つからない場合はnull
 */
export async function getWineById(id: string): Promise<Wine | null> {
  try {
    const wines = await getAllWines();
    const wine = wines.find((w) => w.id === id);
    return wine ?? null;
  } catch (error) {
    console.error('ワインデータの取得に失敗しました:', error);
    throw new Error('ワインデータの取得に失敗しました');
  }
}

/**
 * 全てのワインデータを削除する（スクリーンショット撮影用）
 */
export async function clearAllWines(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('ワインデータの削除に失敗しました:', error);
    throw new Error('ワインデータの削除に失敗しました');
  }
}

/**
 * loadWines関数（getAllWinesのエイリアス）
 */
export const loadWines = getAllWines;

/**
 * ワインの並び順を一括更新する
 * @param wines 並び順が更新されたワイン配列
 */
export async function updateWineOrder(wines: Wine[]): Promise<void> {
  try {
    // 各ワインにsortOrderを設定
    const updatedWines = wines.map((wine, index) => ({
      ...wine,
      sortOrder: index,
    }));
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedWines));
  } catch (error) {
    console.error('ワインの並び順の更新に失敗しました:', error);
    throw new Error('ワインの並び順の更新に失敗しました');
  }
}
