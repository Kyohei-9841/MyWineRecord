/**
 * ワイン一覧画面
 */

import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useWines } from '@/hooks/use-wines';
import { WineListItem } from '@/components/wine-list-item';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AdBanner, HIDE_ADS_FOR_SCREENSHOT } from '@/components/ad-banner';
import { Wine } from '@/types/wine';
import { updateWineOrder } from '@/utils/storage';
import { Image } from 'expo-image';
import { StarRating } from '@/components/star-rating';

// 広告表示時のボタン位置オフセット
const AD_BOTTOM_OFFSET = HIDE_ADS_FOR_SCREENSHOT ? 24 : 120;
const LIST_BOTTOM_PADDING = HIDE_ADS_FOR_SCREENSHOT ? 100 : 180;

export default function HomeScreen() {
  const { wines, loading, loadWines } = useWines();
  const [isReorderMode, setIsReorderMode] = useState(false);
  const [localWines, setLocalWines] = useState<Wine[]>([]);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  // 画面にフォーカスが戻ったときにデータを再読み込み
  useFocusEffect(
    useCallback(() => {
      loadWines();
      setIsReorderMode(false); // 画面に戻ったら並び替えモードを解除
    }, [loadWines])
  );

  // winesが更新されたらlocalWinesも更新
  React.useEffect(() => {
    setLocalWines(wines);
  }, [wines]);

  const handleAddWine = () => {
    router.push('/wine/add');
  };

  const handleToggleReorderMode = () => {
    if (isReorderMode) {
      // 並び替えモードを終了 → 保存
      saveOrder();
    }
    setIsReorderMode(!isReorderMode);
  };

  const saveOrder = async () => {
    try {
      await updateWineOrder(localWines);
      await loadWines();
    } catch (error) {
      console.error('並び順の保存に失敗しました:', error);
    }
  };

  const handleDragEnd = ({ data }: { data: Wine[] }) => {
    setLocalWines(data);
  };

  // ドラッグ用のアイテムレンダラー
  const renderDraggableItem = ({ item, drag, isActive }: RenderItemParams<Wine>) => {
    return (
      <ScaleDecorator>
        <Pressable
          onLongPress={drag}
          disabled={isActive}
          style={[
            styles.draggableItem,
            { backgroundColor: colors.card },
            isActive && styles.draggableItemActive,
          ]}
        >
          {/* ドラッグハンドル */}
          <View style={styles.dragHandle}>
            <IconSymbol name="line.3.horizontal" size={20} color={colors.icon} />
          </View>

          {/* ワイン画像 */}
          <View style={styles.draggableThumbnail}>
            {item.photoUri ? (
              <Image
                source={{ uri: item.photoUri }}
                style={styles.thumbnailImage}
                contentFit="cover"
              />
            ) : (
              <LinearGradient
                colors={[colors.tint + '15', colors.tintSecondary + '15']}
                style={styles.thumbnailPlaceholder}
              >
                <Text style={styles.thumbnailIcon}>🍷</Text>
              </LinearGradient>
            )}
          </View>

          {/* ワイン情報 */}
          <View style={styles.draggableInfo}>
            <Text style={[styles.draggableName, { color: colors.text }]} numberOfLines={1}>
              {item.name}
            </Text>
            <View style={styles.draggableMeta}>
              {item.vintage && (
                <Text style={[styles.draggableVintage, { color: colors.textSecondary }]}>
                  {item.vintage}年
                </Text>
              )}
              <StarRating rating={item.rating} size={12} color={colors.tintSecondary} />
            </View>
          </View>
        </Pressable>
      </ScaleDecorator>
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
            style={[styles.fab, { bottom: AD_BOTTOM_OFFSET }]}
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

  // 並び替えモード
  if (isReorderMode) {
    return (
      <GestureHandlerRootView style={[styles.container, { backgroundColor: colors.background }]}>
        {/* ヘッダー */}
        <View style={[styles.reorderHeader, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <Text style={[styles.reorderTitle, { color: colors.text }]}>
            並び替えモード
          </Text>
          <Text style={[styles.reorderHint, { color: colors.textSecondary }]}>
            長押しして上下にドラッグ
          </Text>
        </View>

        <DraggableFlatList
          data={localWines}
          keyExtractor={(item) => item.id}
          renderItem={renderDraggableItem}
          onDragEnd={handleDragEnd}
          contentContainerStyle={styles.draggableList}
        />

        {/* 完了ボタン */}
        <Pressable
          style={({ pressed }) => [pressed && styles.fabPressed]}
          onPress={handleToggleReorderMode}
        >
          <LinearGradient
            colors={[colors.tint, colors.tintSecondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.fab, { bottom: AD_BOTTOM_OFFSET }]}
          >
            <IconSymbol name="checkmark" size={28} color="#FFFFFF" />
          </LinearGradient>
        </Pressable>
      </GestureHandlerRootView>
    );
  }

  // ワインリスト表示（通常モード）
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={wines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WineListItem wine={item} />}
        contentContainerStyle={[styles.list, { paddingBottom: LIST_BOTTOM_PADDING }]}
        key="wine-grid-3"
        numColumns={3}
        columnWrapperStyle={styles.row}
      />

      {/* 並び替えボタン */}
      <Pressable
        style={({ pressed }) => [
          styles.reorderButton,
          { backgroundColor: colors.card, bottom: AD_BOTTOM_OFFSET },
          pressed && styles.reorderButtonPressed,
        ]}
        onPress={handleToggleReorderMode}
      >
        <IconSymbol name="arrow.up.arrow.down" size={20} color={colors.tint} />
      </Pressable>

      {/* フローティングアクションボタン */}
      <Pressable
        style={({ pressed }) => [pressed && styles.fabPressed]}
        onPress={handleAddWine}
      >
        <LinearGradient
          colors={[colors.tint, colors.tintSecondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.fab, { bottom: AD_BOTTOM_OFFSET }]}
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
    // paddingBottomは動的に設定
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
    // bottomは動的に設定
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
  // 並び替えボタン
  reorderButton: {
    position: 'absolute',
    left: 24,
    // bottomは動的に設定
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  reorderButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  // 並び替えモード
  reorderHeader: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    gap: 4,
  },
  reorderTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  reorderHint: {
    fontSize: 14,
  },
  draggableList: {
    padding: 16,
    paddingBottom: 120,
  },
  draggableItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  draggableItemActive: {
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  dragHandle: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  draggableThumbnail: {
    width: 56,
    height: 56,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  thumbnailPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailIcon: {
    fontSize: 24,
  },
  draggableInfo: {
    flex: 1,
    gap: 4,
  },
  draggableName: {
    fontSize: 16,
    fontWeight: '700',
  },
  draggableMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  draggableVintage: {
    fontSize: 13,
  },
});
