/**
 * サンプルデータ投入コンポーネント
 * スクリーンショット撮影用にサンプルワインデータを簡単に投入できる
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { SAMPLE_WINES } from '@/utils/sample-data';
import { saveWine, loadWines, clearAllWines } from '@/utils/storage';
import { generateUUID } from '@/utils/uuid';
import { getCurrentISOString } from '@/utils/date';
import { Wine } from '@/types/wine';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export function SampleDataLoader() {
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  /**
   * サンプルデータを投入
   * 注意: 画像は手動で各ワインに追加する必要があります
   */
  const handleLoadSampleData = async () => {
    Alert.alert(
      'サンプルデータ投入',
      '12件のサンプルワインデータを投入します。既存のデータは削除されます。\n\n⚠️ 写真は各ワインを編集して手動で追加してください。',
      [
        {
          text: 'キャンセル',
          style: 'cancel',
        },
        {
          text: '投入する',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);

              // 既存データをクリア
              await clearAllWines();

              // サンプルデータを投入（画像なし）
              const now = getCurrentISOString();
              for (let i = 0; i < SAMPLE_WINES.length; i++) {
                const sampleWine = SAMPLE_WINES[i];

                const newWine: Wine = {
                  id: generateUUID(),
                  ...sampleWine,
                  photoUri: undefined, // 画像は手動で追加
                  createdAt: now,
                  updatedAt: now,
                };

                await saveWine(newWine);
              }

              Alert.alert(
                '完了',
                `${SAMPLE_WINES.length}件のサンプルデータを投入しました。\n\nホーム画面から各ワインを編集して、写真を追加してください。`,
                [{ text: 'OK' }]
              );
              setLoading(false);
            } catch (error) {
              console.error('サンプルデータの投入に失敗:', error);
              Alert.alert('エラー', 'サンプルデータの投入に失敗しました。');
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  /**
   * 全データをクリア
   */
  const handleClearAllData = async () => {
    Alert.alert(
      'データクリア',
      '全てのワインデータを削除します。この操作は取り消せません。よろしいですか？',
      [
        {
          text: 'キャンセル',
          style: 'cancel',
        },
        {
          text: '削除する',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await clearAllWines();
              Alert.alert('完了', '全てのデータを削除しました。');
              setLoading(false);
            } catch (error) {
              console.error('データのクリアに失敗:', error);
              Alert.alert('エラー', 'データのクリアに失敗しました。');
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  /**
   * 現在のデータ件数を表示
   */
  const handleShowDataCount = async () => {
    try {
      const wines = await loadWines();
      const withPhotos = wines.filter((w) => w.photoUri).length;
      Alert.alert(
        'データ件数',
        `現在 ${wines.length} 件のワインが登録されています。\n写真付き: ${withPhotos}件`
      );
    } catch (error) {
      console.error('データの読み込みに失敗:', error);
      Alert.alert('エラー', 'データの読み込みに失敗しました。');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        📸 スクリーンショット撮影用
      </Text>
      <Text style={[styles.description, { color: colors.textSecondary }]}>
        サンプルデータを投入して、きれいな一覧画面を撮影できます
      </Text>

      {/* サンプルデータ投入ボタン */}
      <Pressable
        style={({ pressed }) => [pressed && styles.buttonPressed]}
        onPress={handleLoadSampleData}
        disabled={loading}
      >
        <LinearGradient
          colors={[colors.tint, colors.tintSecondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.button, loading && styles.buttonDisabled]}
        >
          <Text style={styles.buttonText}>
            {loading ? '投入中...' : 'サンプルデータを投入（12件）'}
          </Text>
        </LinearGradient>
      </Pressable>

      {/* データ件数表示ボタン */}
      <Pressable
        style={[styles.secondaryButton, { borderColor: colors.tint }]}
        onPress={handleShowDataCount}
        disabled={loading}
      >
        <Text style={[styles.secondaryButtonText, { color: colors.tint }]}>
          現在のデータ件数を確認
        </Text>
      </Pressable>

      {/* 全データクリアボタン */}
      <Pressable
        style={[styles.dangerButton]}
        onPress={handleClearAllData}
        disabled={loading}
      >
        <Text style={styles.dangerButtonText}>全データをクリア</Text>
      </Pressable>

      <Text style={[styles.note, { color: colors.icon }]}>
        ⚠️ サンプルデータ投入後、各ワインを編集して写真を追加してください
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    padding: 24,
    borderRadius: 20,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  secondaryButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  dangerButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#EF4444',
  },
  dangerButtonText: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  note: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
});
