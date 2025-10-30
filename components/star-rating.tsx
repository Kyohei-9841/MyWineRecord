/**
 * 星評価表示コンポーネント（読み取り専用）
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface StarRatingProps {
  /** 評価値（1-5） */
  rating: number;
  /** 星のサイズ */
  size?: number;
  /** 星の色 */
  color?: string;
}

export function StarRating({ rating, size = 16, color = '#FFD700' }: StarRatingProps) {
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <IconSymbol
          key={star}
          name={star <= rating ? 'star.fill' : 'star'}
          size={size}
          color={star <= rating ? color : '#D1D5DB'}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 2,
  },
});
