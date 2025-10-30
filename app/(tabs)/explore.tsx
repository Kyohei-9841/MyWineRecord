/**
 * 統計・分析画面
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useWines } from '@/hooks/use-wines';
import { useWineStats } from '@/hooks/use-wine-stats';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AdBanner } from '@/components/ad-banner';

export default function StatsScreen() {
  const { wines, loading, loadWines } = useWines();
  const stats = useWineStats(wines);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // 画面にフォーカスが戻ったときにデータを再読み込み
  useFocusEffect(
    React.useCallback(() => {
      loadWines();
    }, [loadWines])
  );

  // ローディング中
  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  // データがない場合
  if (stats.totalCount === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📊</Text>
          <Text style={[styles.emptyText, { color: colors.icon }]}>
            まだ統計データがありません
          </Text>
          <Text style={[styles.emptySubText, { color: colors.icon }]}>
            ワインを記録すると統計が表示されます
          </Text>
        </View>

        {/* 広告バナー */}
        <View style={styles.adContainer}>
          <AdBanner placement="stats_empty" />
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* サマリーカード */}
      <View style={styles.summaryGrid}>
        <SummaryCard
          icon="chart.bar.fill"
          label="総記録数"
          value={stats.totalCount.toString()}
          colors={colors}
        />
        <SummaryCard
          icon="star.fill"
          label="平均評価"
          value={stats.averageRating.toFixed(1)}
          colors={colors}
        />
      </View>

      {/* 評価分布 */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>評価の分布</Text>
        <View style={styles.ratingBars}>
          {stats.ratingDistribution.map((item) => (
            <RatingBar
              key={item.rating}
              rating={item.rating}
              count={item.count}
              percentage={item.percentage}
              colors={colors}
            />
          ))}
        </View>
      </View>

      {/* 生産国TOP5 */}
      {stats.countryStats.length > 0 && (
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>生産国 TOP5</Text>
          <View style={styles.statsList}>
            {stats.countryStats.map((item, index) => (
              <View key={item.country} style={styles.statsItem}>
                <View style={styles.statsRank}>
                  <Text style={[styles.rankNumber, { color: colors.tintSecondary }]}>
                    {index + 1}
                  </Text>
                </View>
                <Text style={[styles.statsLabel, { color: colors.text }]}>{item.country}</Text>
                <Text style={[styles.statsValue, { color: colors.tint }]}>
                  {item.count}本
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* トップ生産者 */}
      {stats.topProducers.length > 0 && (
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>よく飲む生産者 TOP5</Text>
          <View style={styles.statsList}>
            {stats.topProducers.map((item, index) => (
              <View key={item.producer} style={styles.statsItem}>
                <View style={styles.statsRank}>
                  <Text style={[styles.rankNumber, { color: colors.tintSecondary }]}>
                    {index + 1}
                  </Text>
                </View>
                <Text
                  style={[styles.statsLabel, { color: colors.text }]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {item.producer}
                </Text>
                <Text style={[styles.statsValue, { color: colors.tint }]}>
                  {item.count}本
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* ヴィンテージ分布 */}
      {stats.vintageStats.length > 0 && (
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>ヴィンテージ分布</Text>
          <View style={styles.vintageGrid}>
            {stats.vintageStats.map((item) => (
              <View key={item.vintage} style={styles.vintageItem}>
                <Text style={[styles.vintageYear, { color: colors.text }]}>
                  {item.vintage}
                </Text>
                <Text style={[styles.vintageCount, { color: colors.tintSecondary }]}>
                  {item.count}本
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 月別の記録数 */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          過去12ヶ月の記録数
        </Text>
        <View style={styles.monthlyChart}>
          {stats.monthlyStats.map((item) => {
            const maxCount = Math.max(...stats.monthlyStats.map((s) => s.count), 1);
            const height = (item.count / maxCount) * 100;
            return (
              <View key={item.month} style={styles.monthlyBar}>
                <View style={styles.barContainer}>
                  <LinearGradient
                    colors={[colors.tintSecondary, colors.tint]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={[styles.bar, { height: `${height}%` }]}
                  />
                </View>
                <Text style={[styles.monthLabel, { color: colors.textSecondary }]}>
                  {item.month.split('/')[1]}月
                </Text>
                {item.count > 0 && (
                  <Text style={[styles.countLabel, { color: colors.tint }]}>
                    {item.count}
                  </Text>
                )}
              </View>
            );
          })}
        </View>
      </View>

      {/* 広告バナー */}
      <AdBanner placement="stats" />
    </ScrollView>
  );
}

// サマリーカードコンポーネント
function SummaryCard({
  icon,
  label,
  value,
  colors,
}: {
  icon: any;
  label: string;
  value: string;
  colors: any;
}) {
  return (
    <LinearGradient
      colors={[colors.tint, colors.tintSecondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.summaryCard}
    >
      <IconSymbol name={icon} size={32} color="#FFFFFF" />
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </LinearGradient>
  );
}

// 評価バーコンポーネント
function RatingBar({
  rating,
  count,
  percentage,
  colors,
}: {
  rating: number;
  count: number;
  percentage: number;
  colors: any;
}) {
  return (
    <View style={styles.ratingBarContainer}>
      <View style={styles.ratingStars}>
        {Array.from({ length: rating }).map((_, i) => (
          <Text key={i} style={styles.starIcon}>
            ★
          </Text>
        ))}
      </View>
      <View style={styles.barWrapper}>
        <LinearGradient
          colors={[colors.tint, colors.tintSecondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.ratingBar, { width: `${percentage}%` }]}
        />
      </View>
      <Text style={[styles.ratingCount, { color: colors.text }]}>{count}</Text>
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
  content: {
    padding: 16,
    paddingBottom: 40,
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
  summaryGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    opacity: 0.9,
  },
  card: {
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 20,
    letterSpacing: 0.3,
  },
  ratingBars: {
    gap: 12,
  },
  ratingBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ratingStars: {
    flexDirection: 'row',
    width: 80,
  },
  starIcon: {
    fontSize: 14,
    color: '#D4AF37',
  },
  barWrapper: {
    flex: 1,
    height: 24,
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    overflow: 'hidden',
  },
  ratingBar: {
    height: '100%',
    borderRadius: 12,
  },
  ratingCount: {
    fontSize: 15,
    fontWeight: '600',
    width: 40,
    textAlign: 'right',
  },
  statsList: {
    gap: 16,
  },
  statsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statsRank: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F8F6F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: '800',
  },
  statsLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  statsValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  vintageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  vintageItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#F8F6F4',
    alignItems: 'center',
    minWidth: 80,
  },
  vintageYear: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  vintageCount: {
    fontSize: 13,
    fontWeight: '600',
  },
  monthlyChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    height: 150,
  },
  monthlyBar: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  barContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    minHeight: 4,
  },
  monthLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  countLabel: {
    fontSize: 10,
    fontWeight: '700',
    position: 'absolute',
    top: -18,
  },
  adContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
