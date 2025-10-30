/**
 * 生産国ピッカーコンポーネント
 * モーダル形式で国を選択可能
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { WINE_COUNTRIES } from '@/constants/countries';

interface CountryPickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function CountryPicker({ value, onChange }: CountryPickerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [modalVisible, setModalVisible] = useState(false);
  const [customCountry, setCustomCountry] = useState('');

  const handleSelect = (country: string) => {
    if (country === 'その他') {
      // その他を選択した場合はカスタム入力を表示
      return;
    }
    onChange(country);
    setModalVisible(false);
  };

  const handleCustomSubmit = () => {
    if (customCountry.trim()) {
      onChange(customCountry.trim());
      setCustomCountry('');
      setModalVisible(false);
    }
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
            <Text style={[styles.modalTitle, { color: colors.text }]}>生産国を選択</Text>
            <View style={styles.closeButton} />
          </View>

          <ScrollView style={styles.scrollView}>
            {/* カスタム入力エリア */}
            <View style={styles.customSection}>
              <Text style={[styles.customLabel, { color: colors.text }]}>
                その他の国を入力
              </Text>
              <View style={styles.customInputRow}>
                <TextInput
                  style={[
                    styles.customInput,
                    { backgroundColor: colors.card, borderColor: colors.border, color: colors.text },
                  ]}
                  value={customCountry}
                  onChangeText={setCustomCountry}
                  placeholder="国名を入力"
                  placeholderTextColor={colors.icon}
                  returnKeyType="done"
                  onSubmitEditing={handleCustomSubmit}
                />
                <Pressable
                  style={({ pressed }) => [
                    styles.customButton,
                    pressed && styles.customButtonPressed,
                  ]}
                  onPress={handleCustomSubmit}
                >
                  <LinearGradient
                    colors={[colors.tint, colors.tintSecondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.customButtonGradient}
                  >
                    <Text style={styles.customButtonText}>追加</Text>
                  </LinearGradient>
                </Pressable>
              </View>
            </View>

            {/* 国リスト */}
            <View style={styles.listSection}>
              <Text style={[styles.listTitle, { color: colors.text }]}>
                代表的な生産国
              </Text>
              {WINE_COUNTRIES.map((country) => {
                const isSelected = value === country;
                return (
                  <Pressable
                    key={country}
                    style={({ pressed }) => [
                      styles.countryItem,
                      { backgroundColor: colors.card, borderColor: colors.border },
                      isSelected && { borderColor: colors.tint, borderWidth: 2 },
                      pressed && styles.countryItemPressed,
                    ]}
                    onPress={() => handleSelect(country)}
                  >
                    <Text style={[styles.countryText, { color: colors.text }]}>
                      {country}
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
  customSection: {
    padding: 16,
    gap: 12,
  },
  customLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  customInputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  customInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
  },
  customButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  customButtonPressed: {
    opacity: 0.8,
  },
  customButtonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  customButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  listSection: {
    padding: 16,
    gap: 12,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  countryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  countryItemPressed: {
    opacity: 0.7,
  },
  countryText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
