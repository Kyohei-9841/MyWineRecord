/**
 * ワイン登録・編集フォームコンポーネント
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Platform,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker from '@react-native-community/datetimepicker';
import { WineFormData } from '@/types/wine';
import { StarRatingInput } from '@/components/star-rating-input';
import { GrapeVarietyPicker } from '@/components/grape-variety-picker';
import { CountryPicker } from '@/components/country-picker';
import { YearPicker } from '@/components/year-picker';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { formatDateToJapanese, getCurrentISOString } from '@/utils/date';
import { takePicture, pickImage } from '@/utils/image-picker';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { analyzeWineImage } from '@/utils/wine-analyzer';

interface WineFormProps {
  /** 初期値（編集モードの場合） */
  initialValues?: Partial<WineFormData>;
  /** 保存ボタン押下時のコールバック */
  onSubmit: (data: WineFormData) => void;
  /** キャンセルボタン押下時のコールバック */
  onCancel: () => void;
  /** 送信中フラグ */
  isSubmitting?: boolean;
}

export function WineForm({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: WineFormProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // フォーム状態
  const [name, setName] = useState(initialValues?.name ?? '');
  const [producer, setProducer] = useState(initialValues?.producer ?? '');
  const [country, setCountry] = useState(initialValues?.country ?? '');
  const [region, setRegion] = useState(initialValues?.region ?? '');
  const [vintage, setVintage] = useState<number | undefined>(initialValues?.vintage);
  const [grapeVariety, setGrapeVariety] = useState(initialValues?.grapeVariety ?? '');
  const [drinkDate, setDrinkDate] = useState(
    initialValues?.drinkDate ? new Date(initialValues.drinkDate) : new Date()
  );
  const [rating, setRating] = useState(initialValues?.rating ?? 3);
  const [notes, setNotes] = useState(initialValues?.notes ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [aromaProfile, setAromaProfile] = useState(initialValues?.aromaProfile ?? '');
  const [foodPairing, setFoodPairing] = useState(initialValues?.foodPairing ?? '');
  const [photoUri, setPhotoUri] = useState(initialValues?.photoUri ?? '');

  // 日付ピッカー表示状態
  const [showDatePicker, setShowDatePicker] = useState(false);

  // AI分析状態
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // AI分析実行
  const handleAnalyzeImage = async (uri: string) => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeWineImage(uri);

      if (result.error) {
        Alert.alert('エラー', result.error);
        return;
      }

      // 抽出された情報を確認
      const fields = [];
      if (result.name) fields.push(`ワイン名: ${result.name}`);
      if (result.producer) fields.push(`生産者: ${result.producer}`);
      if (result.country) fields.push(`生産国: ${result.country}`);
      if (result.region) fields.push(`産地: ${result.region}`);
      if (result.vintage) fields.push(`ヴィンテージ: ${result.vintage}年`);
      if (result.grapeVariety) fields.push(`ブドウ品種: ${result.grapeVariety}`);
      if (result.aromaProfile) fields.push(`香り・味わい: ${result.aromaProfile}`);
      if (result.foodPairing) fields.push(`合う料理: ${result.foodPairing}`);
      if (result.description) fields.push(`説明: ${result.description}`);

      if (fields.length === 0) {
        Alert.alert('情報なし', 'ワイン情報を抽出できませんでした。手動で入力してください。');
        return;
      }

      Alert.alert(
        'AI分析結果',
        `以下の情報が検出されました。フォームに反映しますか？\n\n${fields.join('\n')}\n\n信頼度: ${result.confidence === 'high' ? '高' : result.confidence === 'medium' ? '中' : '低'}`,
        [
          {
            text: 'キャンセル',
            style: 'cancel',
          },
          {
            text: '反映する',
            onPress: () => {
              if (result.name) setName(result.name);
              if (result.producer) setProducer(result.producer);
              if (result.country) setCountry(result.country);
              if (result.region) setRegion(result.region);
              if (result.vintage) setVintage(result.vintage);
              if (result.grapeVariety) setGrapeVariety(result.grapeVariety);
              if (result.aromaProfile) setAromaProfile(result.aromaProfile);
              if (result.foodPairing) setFoodPairing(result.foodPairing);
              if (result.description) setDescription(result.description);
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('エラー', 'ワイン情報の分析に失敗しました');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // 画像選択ハンドラ
  const handleImageSelect = () => {
    Alert.alert(
      '写真を選択',
      'どの方法で写真を追加しますか？',
      [
        {
          text: 'カメラで撮影',
          onPress: async () => {
            const uri = await takePicture();
            if (uri) {
              setPhotoUri(uri);
              // AI分析ダイアログを表示
              Alert.alert(
                'AI分析',
                'この画像からワイン情報を自動抽出しますか？',
                [
                  { text: 'スキップ', style: 'cancel' },
                  {
                    text: '分析する',
                    onPress: () => handleAnalyzeImage(uri),
                  },
                ]
              );
            }
          },
        },
        {
          text: 'ギャラリーから選択',
          onPress: async () => {
            const uri = await pickImage();
            if (uri) {
              setPhotoUri(uri);
              // AI分析ダイアログを表示
              Alert.alert(
                'AI分析',
                'この画像からワイン情報を自動抽出しますか？',
                [
                  { text: 'スキップ', style: 'cancel' },
                  {
                    text: '分析する',
                    onPress: () => handleAnalyzeImage(uri),
                  },
                ]
              );
            }
          },
        },
        {
          text: 'キャンセル',
          style: 'cancel',
        },
      ],
      { cancelable: true }
    );
  };

  // バリデーション
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // バリデーション関数
  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = 'ワイン名を入力してください';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 保存ボタン押下
  const handleSubmit = () => {
    if (!validate()) {
      return;
    }

    const formData: WineFormData = {
      name: name.trim(),
      producer: producer.trim() || undefined,
      country: country.trim() || undefined,
      region: region.trim() || undefined,
      vintage: vintage,
      grapeVariety: grapeVariety.trim() || undefined,
      drinkDate: drinkDate.toISOString(),
      rating,
      notes: notes.trim() || undefined,
      description: description.trim() || undefined,
      aromaProfile: aromaProfile.trim() || undefined,
      foodPairing: foodPairing.trim() || undefined,
      photoUri: photoUri || undefined,
    };

    onSubmit(formData);
  };

  // 保存ボタンの有効/無効
  const isValid = name.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          style={[styles.container, { backgroundColor: colors.background }]}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
      {/* 写真 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>写真</Text>
          {isAnalyzing && (
            <View style={styles.analyzingBadge}>
              <Text style={[styles.analyzingText, { color: colors.tint }]}>AI分析中...</Text>
            </View>
          )}
        </View>
        {photoUri ? (
          <View style={styles.photoContainer}>
            <Image source={{ uri: photoUri }} style={styles.photoPreview} contentFit="cover" />
            <Pressable onPress={handleImageSelect}>
              <LinearGradient
                colors={[colors.tint, colors.tintSecondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.changePhotoButton}
              >
                <IconSymbol name="camera" size={20} color="#FFFFFF" />
                <Text style={styles.changePhotoButtonText}>写真を変更</Text>
              </LinearGradient>
            </Pressable>
          </View>
        ) : (
          <Pressable
            style={[styles.addPhotoButton, { borderColor: colors.tint + '40', backgroundColor: colors.tint + '08' }]}
            onPress={handleImageSelect}
          >
            <LinearGradient
              colors={[colors.tint + '20', colors.tintSecondary + '20']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.photoIconContainer}
            >
              <IconSymbol name="camera" size={40} color={colors.tint} />
            </LinearGradient>
            <Text style={[styles.addPhotoText, { color: colors.tint }]}>写真を追加</Text>
          </Pressable>
        )}
      </View>

      {/* 基本情報セクション */}
      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>基本情報</Text>

        {/* ワイン名 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>
            ワイン名 <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.card,
                borderColor: errors.name ? '#EF4444' : colors.border,
              },
            ]}
            value={name}
            onChangeText={setName}
            placeholder="例: シャトー・マルゴー"
            placeholderTextColor={colors.icon}
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
        </View>

        {/* 生産者 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>生産者</Text>
          <TextInput
            style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.border }]}
            value={producer}
            onChangeText={setProducer}
            placeholder="例: シャトー・マルゴー"
            placeholderTextColor={colors.icon}
          />
        </View>

        {/* 生産国 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>生産国</Text>
          <CountryPicker value={country} onChange={setCountry} />
        </View>

        {/* 産地 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>産地</Text>
          <TextInput
            style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.border }]}
            value={region}
            onChangeText={setRegion}
            placeholder="例: ボルドー"
            placeholderTextColor={colors.icon}
          />
        </View>

        {/* ヴィンテージ */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>ヴィンテージ</Text>
          <YearPicker value={vintage} onChange={setVintage} />
        </View>

        {/* ブドウ品種 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>ブドウ品種</Text>
          <GrapeVarietyPicker value={grapeVariety} onChange={setGrapeVariety} />
        </View>
      </View>

      {/* テイスティング情報セクション */}
      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>テイスティング情報</Text>

        {/* 飲んだ日付 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>
            飲んだ日付 <Text style={styles.required}>*</Text>
          </Text>
          <Pressable
            style={[styles.dateButton, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={[styles.dateText, { color: colors.text }]}>
              {formatDateToJapanese(drinkDate.toISOString())}
            </Text>
          </Pressable>
          {showDatePicker && (
            <DateTimePicker
              value={drinkDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event, selectedDate) => {
                setShowDatePicker(Platform.OS === 'ios');
                if (selectedDate) {
                  setDrinkDate(selectedDate);
                }
              }}
            />
          )}
        </View>

        {/* 評価 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>
            評価 <Text style={styles.required}>*</Text>
          </Text>
          <StarRatingInput rating={rating} onRatingChange={setRating} />
        </View>

        {/* 概要 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>概要</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { color: colors.text, backgroundColor: colors.card, borderColor: colors.border },
            ]}
            value={description}
            onChangeText={setDescription}
            placeholder="このワインの詳細な説明（AIが自動入力します）"
            placeholderTextColor={colors.icon}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        {/* 香り・味わい・特徴 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>香り・味わい・特徴</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { color: colors.text, backgroundColor: colors.card, borderColor: colors.border },
            ]}
            value={aromaProfile}
            onChangeText={setAromaProfile}
            placeholder="例: カシスやブラックチェリーの豊かな香り、滑らかなタンニン"
            placeholderTextColor={colors.icon}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* 合う料理 */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>合う料理</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { color: colors.text, backgroundColor: colors.card, borderColor: colors.border },
            ]}
            value={foodPairing}
            onChangeText={setFoodPairing}
            placeholder="例: 牛フィレのグリル、ラムチョップ、熟成チーズ"
            placeholderTextColor={colors.icon}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* メモ */}
        <View style={styles.fieldContainer}>
          <Text style={[styles.label, { color: colors.text }]}>メモ</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { color: colors.text, backgroundColor: colors.card, borderColor: colors.border },
            ]}
            value={notes}
            onChangeText={setNotes}
            placeholder="自由にメモを記録"
            placeholderTextColor={colors.icon}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      </View>

      {/* ボタン */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={[styles.button, styles.cancelButton, { borderColor: colors.border }]}
          onPress={onCancel}
          disabled={isSubmitting}
        >
          <Text style={[styles.buttonText, { color: colors.text }]}>キャンセル</Text>
        </Pressable>
        <Pressable
          style={[styles.button, (!isValid || isSubmitting) && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!isValid || isSubmitting}
        >
          <LinearGradient
            colors={[colors.tint, colors.tintSecondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.submitButton}
          >
            <Text style={styles.submitButtonText}>
              {isSubmitting ? '保存中...' : '保存'}
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  analyzingBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
  },
  analyzingText: {
    fontSize: 11,
    fontWeight: '700',
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
    letterSpacing: 0.2,
  },
  required: {
    color: '#EF4444',
  },
  input: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  textArea: {
    minHeight: 120,
    paddingTop: 16,
  },
  dateButton: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  dateText: {
    fontSize: 16,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    marginTop: 6,
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cancelButton: {
    borderWidth: 1.5,
    padding: 16,
    alignItems: 'center',
  },
  submitButton: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  photoContainer: {
    gap: 12,
  },
  addPhotoButton: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 48,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  photoIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhotoText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  photoPreview: {
    width: '100%',
    height: 320,
    borderRadius: 16,
  },
  changePhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 14,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  changePhotoButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
