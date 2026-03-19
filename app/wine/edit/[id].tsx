/**
 * ワイン編集画面
 */

import React, { useState } from 'react';
import { View, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { WineForm } from '@/components/wine-form';
import { WineFormData, Wine } from '@/types/wine';
import { updateWine } from '@/utils/storage';
import { useWineDetail } from '@/hooks/use-wine-detail';
import { getCurrentISOString } from '@/utils/date';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function EditWineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { wine, loading } = useWineDetail(id!);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: WineFormData) => {
    if (!wine) return;

    try {
      setIsSubmitting(true);

      // 更新されたWineオブジェクトを作成
      const updatedWineData: Wine = {
        ...wine,
        ...formData,
        updatedAt: getCurrentISOString(),
      };

      // 更新
      await updateWine(updatedWineData);

      // 詳細画面に戻る
      router.back();
    } catch (error) {
      console.error('ワインの更新に失敗しました:', error);
      Alert.alert(
        'エラー',
        'ワインの更新に失敗しました。もう一度お試しください。'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  // ローディング中
  if (loading || !wine) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  // 初期値を WineFormData 形式に変換
  const initialValues: Partial<WineFormData> = {
    name: wine.name,
    producer: wine.producer,
    country: wine.country,
    region: wine.region,
    vintage: wine.vintage,
    grapeVariety: wine.grapeVariety,
    drinkDate: wine.drinkDate,
    rating: wine.rating,
    notes: wine.notes,
    description: wine.description,
    aromaProfile: wine.aromaProfile,
    foodPairing: wine.foodPairing,
    photoUri: wine.photoUri,
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'ワインを編集',
          headerBackTitle: '戻る',
        }}
      />
      <WineForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />
    </>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
