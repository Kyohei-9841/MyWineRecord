/**
 * ワイン詳細画面用カスタムフック
 */

import { useState, useEffect, useCallback } from 'react';
import { Wine } from '@/types/wine';
import { getWineById, deleteWine } from '@/utils/storage';

/**
 * 単一ワインデータの読み込みと削除を行うフック
 */
export function useWineDetail(id: string) {
  const [wine, setWine] = useState<Wine | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * ワインデータを読み込む
   */
  const loadWine = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getWineById(id);

      if (!data) {
        setError('ワインが見つかりませんでした');
      }

      setWine(data);
    } catch (err) {
      console.error('ワインデータの読み込みに失敗しました:', err);
      setError('ワインデータの読み込みに失敗しました');
    } finally {
      setLoading(false);
    }
  }, [id]);

  /**
   * ワインを削除する
   */
  const handleDelete = useCallback(async () => {
    try {
      await deleteWine(id);
    } catch (err) {
      console.error('ワインの削除に失敗しました:', err);
      throw new Error('ワインの削除に失敗しました');
    }
  }, [id]);

  // 初回マウント時にデータを読み込む
  useEffect(() => {
    loadWine();
  }, [loadWine]);

  return {
    wine,
    loading,
    error,
    loadWine,
    handleDelete,
  };
}
