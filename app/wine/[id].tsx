/**
 * ワイン詳細画面
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Pressable,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useWineDetail } from '@/hooks/use-wine-detail';
import { StarRating } from '@/components/star-rating';
import { formatDateToJapanese } from '@/utils/date';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function WineDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { wine, loading, error, handleDelete } = useWineDetail(id!);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [isDeleting, setIsDeleting] = useState(false);

  // 編集ボタン押下
  const handleEdit = () => {
    router.push(`/wine/edit/${id}` as any);
  };

  // 削除ボタン押下（確認ダイアログ表示）
  const handleDeletePress = () => {
    Alert.alert(
      'ワインを削除',
      'このワインを削除しますか？',
      [
        {
          text: 'キャンセル',
          style: 'cancel',
        },
        {
          text: '削除',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsDeleting(true);
              await handleDelete();
              router.back();
            } catch (err) {
              Alert.alert('エラー', 'ワインの削除に失敗しました');
            } finally {
              setIsDeleting(false);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  // ローディング中
  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  // エラーまたはワインが見つからない
  if (error || !wine) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.icon }]}>
          {error || 'ワインが見つかりませんでした'}
        </Text>
        <Pressable
          style={[styles.button, { backgroundColor: colors.tint }]}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>戻る</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'ワイン詳細',
          headerBackTitle: '戻る',
          headerRight: () => (
            <Pressable onPress={handleEdit} style={styles.headerButton}>
              <Text style={{ color: colors.tint, fontSize: 16 }}>編集</Text>
            </Pressable>
          ),
        }}
      />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
      >
        {/* ワイン画像 */}
        <View style={styles.imageSection}>
          {wine.photoUri ? (
            <Image source={{ uri: wine.photoUri }} style={styles.image} contentFit="cover" />
          ) : (
            <LinearGradient
              colors={[colors.tint + '20', colors.tintSecondary + '20']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.imagePlaceholder}
            >
              <Text style={styles.placeholderIcon}>🍷</Text>
            </LinearGradient>
          )}
        </View>

        {/* メイン情報カード */}
        <View style={[styles.mainCard, { backgroundColor: colors.card }]}>
          {/* ワイン名 */}
          <Text style={[styles.name, { color: colors.text }]}>{wine.name}</Text>

          {/* ヴィンテージ */}
          {wine.vintage && (
            <Text style={[styles.vintage, { color: colors.tintSecondary }]}>
              {wine.vintage}年
            </Text>
          )}

          {/* 評価 */}
          <View style={styles.ratingContainer}>
            <StarRating rating={wine.rating} size={28} color={colors.tintSecondary} />
          </View>
        </View>

        {/* 詳細情報カード */}
        <View style={[styles.detailsCard, { backgroundColor: colors.card }]}>
          {wine.producer && (
            <DetailRow label="生産者" value={wine.producer} colors={colors} />
          )}
          {wine.country && (
            <DetailRow label="生産国" value={wine.country} colors={colors} />
          )}
          {wine.region && <DetailRow label="産地" value={wine.region} colors={colors} />}
          {wine.vintage && (
            <DetailRow label="ヴィンテージ" value={`${wine.vintage}年`} colors={colors} />
          )}
          {wine.grapeVariety && (
            <DetailRow label="ブドウ品種" value={wine.grapeVariety} colors={colors} />
          )}
          <DetailRow
            label="飲んだ日付"
            value={formatDateToJapanese(wine.drinkDate)}
            colors={colors}
          />
          {wine.description && (
            <DetailRow label="概要" value={wine.description} colors={colors} isMultiline />
          )}
          {wine.aromaProfile && (
            <DetailRow label="香り・味わい・特徴" value={wine.aromaProfile} colors={colors} isMultiline />
          )}
          {wine.foodPairing && (
            <DetailRow label="合う料理" value={wine.foodPairing} colors={colors} isMultiline />
          )}
          {wine.notes && <DetailRow label="メモ" value={wine.notes} colors={colors} isMultiline />}
        </View>

        {/* 削除ボタン */}
        <Pressable
          style={[styles.deleteButton, isDeleting && styles.buttonDisabled]}
          onPress={handleDeletePress}
          disabled={isDeleting}
        >
          <IconSymbol name="trash" size={20} color="#EF4444" />
          <Text style={styles.deleteButtonText}>
            {isDeleting ? '削除中...' : 'このワインを削除'}
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

// 詳細行コンポーネント
function DetailRow({
  label,
  value,
  colors,
  isMultiline = false,
}: {
  label: string;
  value: string;
  colors: any;
  isMultiline?: boolean;
}) {
  return (
    <View style={[styles.detailRow, isMultiline && styles.detailRowMultiline]}>
      <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  headerButton: {
    paddingHorizontal: 16,
  },
  imageSection: {
    width: '100%',
    height: 360,
    marginBottom: -40,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    fontSize: 100,
  },
  mainCard: {
    marginHorizontal: 16,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
    gap: 12,
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  vintage: {
    fontSize: 16,
    fontWeight: '600',
  },
  ratingContainer: {
    marginTop: 4,
  },
  detailsCard: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
    gap: 20,
  },
  detailRow: {
    gap: 6,
  },
  detailRowMultiline: {
    gap: 8,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  detailValue: {
    fontSize: 17,
    lineHeight: 26,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 24,
    padding: 18,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#EF4444',
  },
  deleteButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
