/**
 * ワインリストアイテムコンポーネント
 * 3列グリッド用のボトル型デザイン
 */

import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Wine } from '@/types/wine';
import { StarRating } from '@/components/star-rating';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface WineListItemProps {
  wine: Wine;
}

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 32) / 3; // 3列分の幅（padding考慮）

export function WineListItem({ wine }: WineListItemProps) {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const handlePress = () => {
    router.push(`/wine/${wine.id}` as any);
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: colors.card, width: ITEM_WIDTH },
        pressed && styles.pressed,
      ]}
      onPress={handlePress}
    >
      {/* ワイン画像 - ボトル型 */}
      <View style={styles.bottleContainer}>
        {wine.photoUri ? (
          <Image
            source={{ uri: wine.photoUri }}
            style={styles.bottleImage}
            contentFit="cover"
          />
        ) : (
          <LinearGradient
            colors={[colors.tint + '15', colors.tintSecondary + '15']}
            style={styles.bottlePlaceholder}
          >
            <Text style={styles.placeholderIcon}>🍷</Text>
          </LinearGradient>
        )}
      </View>

      {/* ワイン情報 */}
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {wine.name}
        </Text>

        {wine.vintage && (
          <Text style={[styles.vintage, { color: colors.tintSecondary }]}>
            {wine.vintage}
          </Text>
        )}

        <View style={styles.rating}>
          <StarRating rating={wine.rating} size={10} color={colors.tintSecondary} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  bottleContainer: {
    width: '100%',
    aspectRatio: 0.75, // ボトルっぽい縦長比率
    overflow: 'hidden',
  },
  bottleImage: {
    width: '100%',
    height: '100%',
  },
  bottlePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    fontSize: 40,
  },
  info: {
    padding: 12,
    gap: 4,
    alignItems: 'center',
  },
  name: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  vintage: {
    fontSize: 11,
    fontWeight: '600',
  },
  rating: {
    marginTop: 4,
  },
});
