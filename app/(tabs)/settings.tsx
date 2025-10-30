/**
 * 設定画面
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  Switch,
  Linking,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import { useWines } from '@/hooks/use-wines';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { getAllWines, saveWine } from '@/utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Wine } from '@/types/wine';
import {
  saveOpenAIApiKey,
  getOpenAIApiKey,
  deleteOpenAIApiKey,
  hasOpenAIApiKey,
} from '@/utils/openai-config';
import { isAIEnabled, setAIEnabled } from '@/utils/ai-settings';
import { AdBanner } from '@/components/ad-banner';

export default function SettingsScreen() {
  const { wines, loadWines } = useWines();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [aiEnabled, setAiEnabled] = useState(false);

  // APIキーの有無とAI機能の有効/無効を確認
  useEffect(() => {
    checkApiKey();
    checkAIEnabled();
  }, []);

  const checkApiKey = async () => {
    const exists = await hasOpenAIApiKey();
    setHasApiKey(exists);
  };

  const checkAIEnabled = async () => {
    const enabled = await isAIEnabled();
    setAiEnabled(enabled);
  };

  // AI機能のON/OFF切り替え
  const handleToggleAI = async (value: boolean) => {
    try {
      await setAIEnabled(value);
      setAiEnabled(value);
      if (value && !hasApiKey) {
        Alert.alert(
          'APIキーが未設定',
          'AI機能を使用するには、OpenAI APIキーの設定が必要です。今すぐ設定しますか？',
          [
            { text: 'あとで', style: 'cancel' },
            { text: '設定する', onPress: handleConfigureApiKey },
          ]
        );
      }
    } catch (error) {
      Alert.alert('エラー', 'AI機能の設定に失敗しました');
    }
  };

  // データエクスポート
  const handleExportData = async () => {
    try {
      setIsExporting(true);
      const wines = await getAllWines();

      if (wines.length === 0) {
        Alert.alert('エラー', 'エクスポートするデータがありません');
        return;
      }

      const exportData = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        wines,
      };

      const jsonString = JSON.stringify(exportData, null, 2);
      const fileName = `wine-data-${new Date().toISOString().split('T')[0]}.json`;
      const fileUri = FileSystem.documentDirectory + fileName;

      await FileSystem.writeAsStringAsync(fileUri, jsonString);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'application/json',
          dialogTitle: 'ワインデータをエクスポート',
        });
      } else {
        Alert.alert('成功', `データをエクスポートしました\n${fileUri}`);
      }
    } catch (error) {
      console.error('Export error:', error);
      Alert.alert('エラー', 'データのエクスポートに失敗しました');
    } finally {
      setIsExporting(false);
    }
  };

  // データインポート
  const handleImportData = async () => {
    try {
      Alert.alert(
        'データインポート',
        '既存のデータに追加されます。重複するデータは上書きされます。よろしいですか？',
        [
          {
            text: 'キャンセル',
            style: 'cancel',
          },
          {
            text: 'インポート',
            onPress: async () => {
              try {
                setIsImporting(true);
                const result = await DocumentPicker.getDocumentAsync({
                  type: 'application/json',
                  copyToCacheDirectory: true,
                });

                if (result.canceled) {
                  return;
                }

                const fileContent = await FileSystem.readAsStringAsync(result.assets[0].uri);
                const importData = JSON.parse(fileContent);

                if (!importData.wines || !Array.isArray(importData.wines)) {
                  Alert.alert('エラー', '無効なデータ形式です');
                  return;
                }

                let importCount = 0;
                for (const wine of importData.wines) {
                  await saveWine(wine);
                  importCount++;
                }

                await loadWines();
                Alert.alert('成功', `${importCount}件のワインデータをインポートしました`);
              } catch (error) {
                console.error('Import error:', error);
                Alert.alert('エラー', 'データのインポートに失敗しました');
              } finally {
                setIsImporting(false);
              }
            },
          },
        ]
      );
    } catch (error) {
      console.error('Import error:', error);
      Alert.alert('エラー', 'データのインポートに失敗しました');
    }
  };

  // すべてのデータを削除
  const handleDeleteAllData = () => {
    Alert.alert(
      'すべてのデータを削除',
      'この操作は取り消せません。本当にすべてのワインデータを削除しますか？',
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
              await AsyncStorage.removeItem('wines');
              await loadWines();
              Alert.alert('完了', 'すべてのデータを削除しました');
            } catch (error) {
              Alert.alert('エラー', 'データの削除に失敗しました');
            }
          },
        },
      ]
    );
  };

  // OpenAI APIキー設定
  const handleConfigureApiKey = async () => {
    const currentKey = await getOpenAIApiKey();
    if (currentKey) {
      setApiKeyInput(currentKey);
    }
    setShowApiKeyModal(true);
  };

  const handleSaveApiKey = async () => {
    if (!apiKeyInput.trim()) {
      Alert.alert('エラー', 'APIキーを入力してください');
      return;
    }

    if (!apiKeyInput.startsWith('sk-')) {
      Alert.alert('警告', 'OpenAI APIキーは通常"sk-"で始まります。このキーで正しいですか？', [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '保存',
          onPress: async () => {
            await saveOpenAIApiKey(apiKeyInput.trim());
            await checkApiKey();
            setShowApiKeyModal(false);
            setApiKeyInput('');
            Alert.alert('成功', 'OpenAI APIキーを保存しました');
          },
        },
      ]);
    } else {
      await saveOpenAIApiKey(apiKeyInput.trim());
      await checkApiKey();
      setShowApiKeyModal(false);
      setApiKeyInput('');
      Alert.alert('成功', 'OpenAI APIキーを保存しました');
    }
  };

  const handleDeleteApiKey = () => {
    Alert.alert('APIキー削除', 'OpenAI APIキーを削除しますか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: async () => {
          await deleteOpenAIApiKey();
          await checkApiKey();
          Alert.alert('完了', 'APIキーを削除しました');
        },
      },
    ]);
  };

  // アプリについて
  const handleAbout = () => {
    Alert.alert(
      '私のワイン記録',
      'Version 1.0.0\n\nお気に入りのワインを記録して、あなただけのワインコレクションを作りましょう。\n\n© 2025 私のワイン記録',
      [{ text: 'OK' }]
    );
  };

  return (
    <>
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
      >
        {/* AI機能セクション */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            AI機能
          </Text>

          <View style={[styles.settingItem, { backgroundColor: colors.card }]}>
            <View style={styles.iconContainer}>
              <IconSymbol
                name="sparkles"
                size={22}
                color={colors.tint}
              />
            </View>
            <View style={styles.settingContent}>
              <Text style={[styles.settingTitle, { color: colors.text }]}>
                AI画像分析
              </Text>
              <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
                {aiEnabled
                  ? '写真からワイン情報を自動抽出'
                  : '無効（写真から自動抽出しません）'}
              </Text>
            </View>
            <Switch
              value={aiEnabled}
              onValueChange={handleToggleAI}
              trackColor={{ false: colors.icon, true: colors.tint }}
              thumbColor="#FFFFFF"
            />
          </View>

          {aiEnabled && (
            <>
              <SettingItem
                icon="key"
                title="OpenAI APIキー"
                subtitle={hasApiKey ? '設定済み（タップで変更）' : '未設定（画像分析機能を使うには設定が必要）'}
                onPress={handleConfigureApiKey}
                colors={colors}
                showChevron
              />

              {hasApiKey && (
                <SettingItem
                  icon="trash"
                  title="APIキーを削除"
                  subtitle="画像分析機能が使用できなくなります"
                  onPress={handleDeleteApiKey}
                  colors={colors}
                  showChevron
                  isDanger
                />
              )}
            </>
          )}
        </View>

        {/* データ管理セクション */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            データ管理
          </Text>

        <SettingItem
          icon="square.and.arrow.up"
          title="データをエクスポート"
          subtitle={`${wines.length}件のワインデータをバックアップ`}
          onPress={handleExportData}
          colors={colors}
          showChevron
          disabled={isExporting || wines.length === 0}
        />

        <SettingItem
          icon="square.and.arrow.down"
          title="データをインポート"
          subtitle="JSONファイルからデータを復元"
          onPress={handleImportData}
          colors={colors}
          showChevron
          disabled={isImporting}
        />

        <SettingItem
          icon="trash"
          title="すべてのデータを削除"
          subtitle="取り消しできません"
          onPress={handleDeleteAllData}
          colors={colors}
          showChevron
          isDanger
        />
      </View>

      {/* アプリ情報セクション */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          アプリ情報
        </Text>

        <SettingItem
          icon="info.circle"
          title="アプリについて"
          subtitle="バージョン情報"
          onPress={handleAbout}
          colors={colors}
          showChevron
        />

        <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
          <LinearGradient
            colors={[colors.tint + '20', colors.tintSecondary + '20']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.infoIconContainer}
          >
            <Text style={styles.infoIcon}>🍷</Text>
          </LinearGradient>
          <Text style={[styles.infoTitle, { color: colors.text }]}>
            私のワイン記録
          </Text>
          <Text style={[styles.infoSubtitle, { color: colors.textSecondary }]}>
            あなただけのワインコレクションを記録
          </Text>
          <Text style={[styles.infoStats, { color: colors.tint }]}>
            総記録数: {wines.length}本
          </Text>
        </View>
      </View>

      {/* 統計セクション */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          ストレージ情報
        </Text>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              ワインデータ
            </Text>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {wines.length}件
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              写真付きワイン
            </Text>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {wines.filter((w) => w.photoUri).length}件
            </Text>
          </View>
        </View>
      </View>

      {/* 広告バナー */}
      <AdBanner placement="settings" />
      </ScrollView>

      {/* APIキー設定モーダル */}
      <Modal
        visible={showApiKeyModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowApiKeyModal(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Pressable onPress={() => setShowApiKeyModal(false)} style={styles.closeButton}>
              <IconSymbol name="xmark" size={24} color={colors.text} />
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              OpenAI APIキー設定
            </Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.modalContent} contentContainerStyle={styles.modalContentInner} keyboardShouldPersistTaps="handled">
            <View style={[styles.infoBox, { backgroundColor: colors.tint + '10', borderColor: colors.tint + '30' }]}>
              <IconSymbol name="info.circle" size={20} color={colors.tint} />
              <Text style={[styles.infoText, { color: colors.text }]}>
                OpenAI APIキーは画像からワイン情報を自動抽出する機能で使用されます。
              </Text>
            </View>

            <Text style={[styles.modalLabel, { color: colors.textSecondary }]}>
              APIキー
            </Text>
            <TextInput
              style={[
                styles.apiKeyInput,
                { color: colors.text, backgroundColor: colors.card, borderColor: colors.border },
              ]}
              value={apiKeyInput}
              onChangeText={setApiKeyInput}
              placeholder="sk-..."
              placeholderTextColor={colors.icon}
              autoCapitalize="none"
              autoCorrect={false}
              secureTextEntry
              returnKeyType="done"
            />

            <Pressable onPress={handleSaveApiKey}>
              <LinearGradient
                colors={[colors.tint, colors.tintSecondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.saveButton}
              >
                <Text style={styles.saveButtonText}>保存</Text>
              </LinearGradient>
            </Pressable>

            <Text style={[styles.modalLabel, { color: colors.textSecondary, marginTop: 32 }]}>
              APIキーの取得方法
            </Text>
            <View style={[styles.stepCard, { backgroundColor: colors.card }]}>
              <Text style={[styles.stepText, { color: colors.text }]}>
                1. OpenAIのウェブサイト（platform.openai.com）にアクセス
              </Text>
              <Text style={[styles.stepText, { color: colors.text }]}>
                2. アカウントを作成またはログイン
              </Text>
              <Text style={[styles.stepText, { color: colors.text }]}>
                3. API Keysページで新しいキーを作成
              </Text>
              <Text style={[styles.stepText, { color: colors.text }]}>
                4. 生成されたキー（sk-で始まる）をコピー
              </Text>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

// 設定項目コンポーネント
function SettingItem({
  icon,
  title,
  subtitle,
  onPress,
  colors,
  showChevron = false,
  isDanger = false,
  disabled = false,
}: {
  icon: any;
  title: string;
  subtitle?: string;
  onPress: () => void;
  colors: any;
  showChevron?: boolean;
  isDanger?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.settingItem,
        { backgroundColor: colors.card },
        pressed && styles.settingItemPressed,
        disabled && styles.settingItemDisabled,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <View style={[styles.iconContainer, isDanger && styles.iconContainerDanger]}>
        <IconSymbol
          name={icon}
          size={22}
          color={isDanger ? '#EF4444' : colors.tint}
        />
      </View>
      <View style={styles.settingContent}>
        <Text
          style={[
            styles.settingTitle,
            { color: isDanger ? '#EF4444' : colors.text },
            disabled && styles.settingTitleDisabled,
          ]}
        >
          {title}
        </Text>
        {subtitle && (
          <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {showChevron && (
        <IconSymbol
          name="chevron.right"
          size={20}
          color={colors.icon}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  settingItemPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  settingItemDisabled: {
    opacity: 0.5,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F6F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconContainerDanger: {
    backgroundColor: '#FEE2E2',
  },
  settingContent: {
    flex: 1,
    gap: 4,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  settingTitleDisabled: {
    opacity: 0.5,
  },
  settingSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    gap: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
  },
  infoCard: {
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
    gap: 12,
  },
  infoIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoIcon: {
    fontSize: 40,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  infoSubtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  infoStats: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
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
    letterSpacing: 0.3,
  },
  placeholder: {
    width: 40,
  },
  modalContent: {
    flex: 1,
  },
  modalContentInner: {
    padding: 20,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 12,
    marginTop: 8,
  },
  stepCard: {
    padding: 20,
    borderRadius: 16,
    gap: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  stepText: {
    fontSize: 14,
    lineHeight: 22,
  },
  apiKeyInput: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 24,
    fontFamily: 'monospace',
  },
  saveButton: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
