/**
 * 星評価入力コンポーネント（タップ可能）
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface StarRatingInputProps {
  /** 現在の評価値（1-5） */
  rating: number;
  /** 評価変更時のコールバック */
  onRatingChange: (rating: number) => void;
  /** 星のサイズ */
  size?: number;
  /** 星の色 */
  color?: string;
}

export function StarRatingInput({
  rating,
  onRatingChange,
  size = 32,
  color = '#FFD700',
}: StarRatingInputProps) {
  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Pressable
          key={star}
          onPress={() => onRatingChange(star)}
          style={({ pressed }) => [
            styles.starButton,
            pressed && styles.pressed,
          ]}
        >
          <IconSymbol
            name={star <= rating ? 'star.fill' : 'star'}
            size={size}
            color={star <= rating ? color : '#D1D5DB'}
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
  },
  starButton: {
    padding: 4,
  },
  pressed: {
    opacity: 0.6,
    transform: [{ scale: 0.9 }],
  },
});
