/**
 * ワインデータ管理用カスタムフック
 */

import { useState, useEffect, useCallback } from 'react';
import { Wine } from '@/types/wine';
import { getAllWines } from '@/utils/storage';

/**
 * ワインデータの読み込みと状態管理を行うフック
 */
export function useWines() {
  const [wines, setWines] = useState<Wine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * ワインデータを読み込む
   */
  const loadWines = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllWines();
      // 飲んだ日付の降順（新しい順）でソート
      const sortedData = data.sort(
        (a, b) => new Date(b.drinkDate).getTime() - new Date(a.drinkDate).getTime()
      );
      setWines(sortedData);
    } catch (err) {
      console.error('ワインデータの読み込みに失敗しました:', err);
      setError('ワインデータの読み込みに失敗しました');
    } finally {
      setLoading(false);
    }
  }, []);

  // 初回マウント時にデータを読み込む
  useEffect(() => {
    loadWines();
  }, [loadWines]);

  return {
    wines,
    loading,
    error,
    loadWines,
  };
}
