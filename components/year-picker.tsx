/**
 * 年選択ピッカーコンポーネント
 * ヴィンテージ年を選択
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
} from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface YearPickerProps {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
}

export function YearPicker({ value, onChange }: YearPickerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [modalVisible, setModalVisible] = useState(false);

  // 現在年から過去100年分の年リストを生成
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  const handleSelect = (year: number | undefined) => {
    onChange(year);
    setModalVisible(false);
  };

  return (
    <View>
      {/* 選択ボタン */}
      <Pressable
        style={[styles.button, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={[styles.buttonText, { color: value ? colors.text : colors.icon }]}>
          {value || '選択してください'}
        </Text>
        <IconSymbol name="chevron.down" size={20} color={colors.icon} />
      </Pressable>

      {/* モーダル */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          {/* ヘッダー */}
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <IconSymbol name="xmark" size={24} color={colors.text} />
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.text }]}>ヴィンテージを選択</Text>
            <View style={styles.closeButton} />
          </View>

          <ScrollView style={styles.scrollView}>
            {/* 不明オプション */}
            <View style={styles.section}>
              <Pressable
                style={({ pressed }) => [
                  styles.yearItem,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  value === undefined && { borderColor: colors.tint, borderWidth: 2 },
                  pressed && styles.yearItemPressed,
                ]}
                onPress={() => handleSelect(undefined)}
              >
                <Text style={[styles.yearText, { color: colors.icon }]}>
                  不明 / N.V.
                </Text>
                {value === undefined && (
                  <IconSymbol name="checkmark" size={20} color={colors.tint} />
                )}
              </Pressable>
            </View>

            {/* 年リスト */}
            <View style={styles.section}>
              {years.map((year) => {
                const isSelected = value === year;
                return (
                  <Pressable
                    key={year}
                    style={({ pressed }) => [
                      styles.yearItem,
                      { backgroundColor: colors.card, borderColor: colors.border },
                      isSelected && { borderColor: colors.tint, borderWidth: 2 },
                      pressed && styles.yearItemPressed,
                    ]}
                    onPress={() => handleSelect(year)}
                  >
                    <Text style={[styles.yearText, { color: colors.text }]}>
                      {year}
                    </Text>
                    {isSelected && (
                      <IconSymbol name="checkmark" size={20} color={colors.tint} />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  closeButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 16,
    gap: 8,
  },
  yearItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  yearItemPressed: {
    opacity: 0.7,
  },
  yearText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
