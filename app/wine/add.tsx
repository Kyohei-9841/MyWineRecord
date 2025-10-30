/**
 * ワイン新規登録画面
 */

import React, { useState } from 'react';
import { Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { WineForm } from '@/components/wine-form';
import { WineFormData, Wine } from '@/types/wine';
import { saveWine } from '@/utils/storage';
import { generateUUID } from '@/utils/uuid';
import { getCurrentISOString } from '@/utils/date';

export default function AddWineScreen() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: WineFormData) => {
    try {
      setIsSubmitting(true);

      // 新しいWineオブジェクトを作成
      const now = getCurrentISOString();
      const newWine: Wine = {
        id: generateUUID(),
        ...formData,
        createdAt: now,
        updatedAt: now,
      };

      // 保存
      await saveWine(newWine);

      // 一覧画面に戻る
      router.back();
    } catch (error) {
      console.error('ワインの保存に失敗しました:', error);
      Alert.alert(
        'エラー',
        'ワインの保存に失敗しました。もう一度お試しください。'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: '新規登録',
          headerBackTitle: '戻る',
        }}
      />
      <WineForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />
    </>
  );
}
