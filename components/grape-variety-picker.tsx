/**
 * ブドウ品種ピッカーコンポーネント
 * モーダル形式で赤・白の品種を選択可能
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
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import {
  RED_GRAPE_VARIETIES,
  WHITE_GRAPE_VARIETIES,
} from '@/constants/grape-varieties';

interface GrapeVarietyPickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function GrapeVarietyPicker({ value, onChange }: GrapeVarietyPickerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'red' | 'white'>('red');
  const [customVariety, setCustomVariety] = useState('');

  const handleSelect = (variety: string) => {
    onChange(variety);
    setModalVisible(false);
  };

  const handleCustomSubmit = () => {
    if (customVariety.trim()) {
      onChange(customVariety.trim());
      setCustomVariety('');
      setModalVisible(false);
    }
  };

  const displayValue = value || 'ブドウ品種を選択';

  return (
    <>
      {/* 選択ボタン */}
      <Pressable
        style={[styles.selectButton, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => setModalVisible(true)}
      >
        <Text
          style={[
            styles.selectButtonText,
            { color: value ? colors.text : colors.icon },
          ]}
        >
          {displayValue}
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
        <KeyboardAvoidingView
          style={styles.modalContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            {/* ヘッダー */}
            <View style={[styles.header, { borderBottomColor: colors.border }]}>
              <Pressable onPress={() => setModalVisible(false)} style={styles.closeButton}>
                <IconSymbol name="xmark" size={24} color={colors.text} />
              </Pressable>
              <Text style={[styles.headerTitle, { color: colors.text }]}>
                ブドウ品種を選択
              </Text>
              <View style={styles.placeholder} />
            </View>

            {/* タブ */}
            <View style={styles.tabs}>
            <Pressable
              style={[
                styles.tab,
                selectedTab === 'red' && styles.tabActive,
              ]}
              onPress={() => setSelectedTab('red')}
            >
              {selectedTab === 'red' ? (
                <LinearGradient
                  colors={[colors.tint, colors.tintSecondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.tabGradient}
                >
                  <Text style={styles.tabTextActive}>🍇 赤ワイン</Text>
                </LinearGradient>
              ) : (
                <Text style={[styles.tabText, { color: colors.textSecondary }]}>
                  🍇 赤ワイン
                </Text>
              )}
            </Pressable>

            <Pressable
              style={[
                styles.tab,
                selectedTab === 'white' && styles.tabActive,
              ]}
              onPress={() => setSelectedTab('white')}
            >
              {selectedTab === 'white' ? (
                <LinearGradient
                  colors={[colors.tint, colors.tintSecondary]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.tabGradient}
                >
                  <Text style={styles.tabTextActive}>🍾 白ワイン</Text>
                </LinearGradient>
              ) : (
                <Text style={[styles.tabText, { color: colors.textSecondary }]}>
                  🍾 白ワイン
                </Text>
              )}
            </Pressable>
          </View>

          {/* カスタム入力 */}
          <View style={[styles.customSection, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
            <Text style={[styles.customLabel, { color: colors.textSecondary }]}>
              リストにない品種を入力
            </Text>
            <View style={styles.customInputContainer}>
              <TextInput
                style={[
                  styles.customInput,
                  { color: colors.text, backgroundColor: colors.card, borderColor: colors.border },
                ]}
                value={customVariety}
                onChangeText={setCustomVariety}
                placeholder="例: ピノ・ムニエ"
                placeholderTextColor={colors.icon}
                returnKeyType="done"
                onSubmitEditing={handleCustomSubmit}
              />
              <Pressable
                style={[
                  styles.customButton,
                  !customVariety.trim() && styles.customButtonDisabled,
                ]}
                onPress={handleCustomSubmit}
                disabled={!customVariety.trim()}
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

          {/* 品種リスト */}
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              style={styles.listContainer}
              contentContainerStyle={styles.list}
              keyboardShouldPersistTaps="handled"
            >
              {(selectedTab === 'red' ? RED_GRAPE_VARIETIES : WHITE_GRAPE_VARIETIES).map(
                (variety) => (
                  <Pressable
                    key={variety}
                    style={[
                      styles.varietyItem,
                      { backgroundColor: colors.card },
                      value === variety && styles.varietyItemSelected,
                    ]}
                    onPress={() => handleSelect(variety)}
                  >
                    <Text
                      style={[
                        styles.varietyText,
                        { color: colors.text },
                        value === variety && { color: colors.tint, fontWeight: '700' },
                      ]}
                    >
                      {variety}
                    </Text>
                    {value === variety && (
                      <IconSymbol name="checkmark" size={20} color={colors.tint} />
                    )}
                  </Pressable>
                )
              )}
            </ScrollView>
          </TouchableWithoutFeedback>
        </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  selectButtonText: {
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
  },
  modalContent: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  placeholder: {
    width: 40,
  },
  tabs: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  tab: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  tabActive: {
    // グラデーションで表示
  },
  tabGradient: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  tabTextActive: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  listContainer: {
    flex: 1,
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  varietyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  varietyItemSelected: {
    shadowOpacity: 0.1,
    elevation: 4,
  },
  varietyText: {
    fontSize: 16,
    fontWeight: '600',
  },
  customSection: {
    padding: 16,
    paddingBottom: 20,
    borderTopWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  customLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  customInputContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  customInput: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
  },
  customButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  customButtonDisabled: {
    opacity: 0.5,
  },
  customButtonGradient: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  customButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
