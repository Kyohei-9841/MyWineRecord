/**
 * ワイン統計データを計算するカスタムフック
 */

import { useMemo } from 'react';
import { Wine } from '@/types/wine';

export interface WineStats {
  // 基本統計
  totalCount: number;
  averageRating: number;

  // 評価別の分布
  ratingDistribution: {
    rating: number;
    count: number;
    percentage: number;
  }[];

  // 生産国別の統計
  countryStats: {
    country: string;
    count: number;
    percentage: number;
  }[];

  // ヴィンテージ別の統計
  vintageStats: {
    vintage: number;
    count: number;
  }[];

  // 月別の記録数
  monthlyStats: {
    month: string;
    count: number;
  }[];

  // トップ生産者
  topProducers: {
    producer: string;
    count: number;
  }[];

  // お気に入りのワイン（評価4以上）
  favoriteWines: Wine[];

  // 最近飲んだワイン
  recentWines: Wine[];
}

export function useWineStats(wines: Wine[]): WineStats {
  return useMemo(() => {
    // 総記録数
    const totalCount = wines.length;

    // 平均評価
    const averageRating =
      totalCount > 0
        ? wines.reduce((sum, wine) => sum + wine.rating, 0) / totalCount
        : 0;

    // 評価別の分布（1〜5星）
    const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => {
      const count = wines.filter((wine) => wine.rating === rating).length;
      return {
        rating,
        count,
        percentage: totalCount > 0 ? (count / totalCount) * 100 : 0,
      };
    });

    // 生産国別の統計
    const countryMap = wines.reduce((acc, wine) => {
      if (wine.country) {
        acc[wine.country] = (acc[wine.country] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    const countryStats = Object.entries(countryMap)
      .map(([country, count]) => ({
        country,
        count,
        percentage: (count / totalCount) * 100,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // TOP5

    // ヴィンテージ別の統計
    const vintageMap = wines.reduce((acc, wine) => {
      if (wine.vintage) {
        acc[wine.vintage] = (acc[wine.vintage] || 0) + 1;
      }
      return acc;
    }, {} as Record<number, number>);

    const vintageStats = Object.entries(vintageMap)
      .map(([vintage, count]) => ({
        vintage: Number(vintage),
        count,
      }))
      .sort((a, b) => b.vintage - a.vintage)
      .slice(0, 10); // 最新10年分

    // 月別の記録数（過去12ヶ月）
    const now = new Date();
    const monthlyMap: Record<string, number> = {};

    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthlyMap[key] = 0;
    }

    wines.forEach((wine) => {
      const date = new Date(wine.drinkDate);
      const key = `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (monthlyMap[key] !== undefined) {
        monthlyMap[key]++;
      }
    });

    const monthlyStats = Object.entries(monthlyMap).map(([month, count]) => ({
      month,
      count,
    }));

    // トップ生産者
    const producerMap = wines.reduce((acc, wine) => {
      if (wine.producer) {
        acc[wine.producer] = (acc[wine.producer] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    const topProducers = Object.entries(producerMap)
      .map(([producer, count]) => ({
        producer,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // TOP5

    // お気に入りのワイン（評価4以上）
    const favoriteWines = wines
      .filter((wine) => wine.rating >= 4)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);

    // 最近飲んだワイン
    const recentWines = [...wines]
      .sort((a, b) => new Date(b.drinkDate).getTime() - new Date(a.drinkDate).getTime())
      .slice(0, 5);

    return {
      totalCount,
      averageRating,
      ratingDistribution,
      countryStats,
      vintageStats,
      monthlyStats,
      topProducers,
      favoriteWines,
      recentWines,
    };
  }, [wines]);
}
