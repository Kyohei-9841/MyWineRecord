/**
 * ワイン一覧画面
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useWines } from '@/hooks/use-wines';
import { WineListItem } from '@/components/wine-list-item';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AdBanner } from '@/components/ad-banner';

export default function HomeScreen() {
  const { wines, loading, loadWines } = useWines();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  // 画面にフォーカスが戻ったときにデータを再読み込み
  useFocusEffect(
    React.useCallback(() => {
      loadWines();
    }, [loadWines])
  );

  const handleAddWine = () => {
    router.push('/wine/add');
  };

  // ローディング中
  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  // 空状態
  if (wines.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyState}>
          <Text style={[styles.emptyIcon]}>🍷</Text>
          <Text style={[styles.emptyText, { color: colors.icon }]}>
            まだワインが登録されていません
          </Text>
          <Text style={[styles.emptySubText, { color: colors.icon }]}>
            右下のボタンから新しいワインを記録してみましょう
          </Text>
        </View>

        {/* フローティングアクションボタン */}
        <Pressable
          style={({ pressed }) => [pressed && styles.fabPressed]}
          onPress={handleAddWine}
        >
          <LinearGradient
            colors={[colors.tint, colors.tintSecondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fab}
          >
            <IconSymbol name="plus" size={28} color="#FFFFFF" />
          </LinearGradient>
        </Pressable>

        {/* 広告バナー */}
        <View style={styles.adContainer}>
          <AdBanner placement="home_empty" />
        </View>
      </View>
    );
  }

  // ワインリスト表示
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={wines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WineListItem wine={item} />}
        contentContainerStyle={styles.list}
        key="wine-grid-3"
        numColumns={3}
        columnWrapperStyle={styles.row}
      />

      {/* フローティングアクションボタン */}
      <Pressable
        style={({ pressed }) => [pressed && styles.fabPressed]}
        onPress={handleAddWine}
      >
        <LinearGradient
          colors={[colors.tint, colors.tintSecondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fab}
        >
          <IconSymbol name="plus" size={28} color="#FFFFFF" />
        </LinearGradient>
      </Pressable>

      {/* 広告バナー */}
      <View style={styles.adContainer}>
        <AdBanner placement="home" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    paddingTop: 8,
    paddingHorizontal: 8,
    paddingBottom: 180, // 広告エリア分の余白を追加
  },
  row: {
    gap: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 24,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  emptySubText: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 120, // 広告エリアの上に配置
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  fabPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.92 }],
  },
  adContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
