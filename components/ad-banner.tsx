/**
 * Google AdMobバナー広告コンポーネント
 * UXを阻害しないよう、画面下部に控えめに表示
 */

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

// ネイティブモジュールを動的にインポート（Expo Goでは利用不可）
let BannerAd: any;
let BannerAdSize: any;
let TestIds: any;
let isAdMobAvailable = false;

try {
  const AdMob = require('react-native-google-mobile-ads');
  BannerAd = AdMob.BannerAd;
  BannerAdSize = AdMob.BannerAdSize;
  TestIds = AdMob.TestIds;
  isAdMobAvailable = true;
} catch (error) {
  console.log('AdMob is not available (running in Expo Go or module not found)');
  isAdMobAvailable = false;
}

// 広告ユニットID（本番環境では実際のIDに置き換える必要があります）
const getAdUnitId = () => {
  if (!isAdMobAvailable) return '';
  return __DEV__
    ? TestIds?.BANNER // 開発環境ではテストID
    : Platform.select({
        ios: 'ca-app-pub-7530687990164321/6967015016', // TODO: 実際のiOS広告ユニットIDに置き換え
        android: 'ca-app-pub-7530687990164321/6967015016', // TODO: 実際のAndroid広告ユニットIDに置き換え
      }) || TestIds?.BANNER || '';
};

// スクリーンショット撮影時などに広告を非表示にするフラグ
// リリース時は false に戻す
export const HIDE_ADS_FOR_SCREENSHOT = false;

interface AdBannerProps {
  /** 広告の配置場所（分析用） */
  placement?: string;
}

export function AdBanner({ placement = 'default' }: AdBannerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // スクリーンショット撮影用に広告を非表示
  if (HIDE_ADS_FOR_SCREENSHOT) {
    return null;
  }

  // AdMobが利用できない場合（Expo Go実行時など）
  if (!isAdMobAvailable) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.adWrapper, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <Text style={[styles.placeholderText, { color: colors.icon }]}>
            {__DEV__ ? '広告スペース (Development Build で表示)' : ''}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.adWrapper, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <BannerAd
          unitId={getAdUnitId()}
          size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
          requestOptions={{
            requestNonPersonalizedAdsOnly: false,
            keywords: ['wine', 'beverage', 'gourmet', 'food', 'lifestyle'],
          }}
          onAdLoaded={() => {
            console.log(`AdMob: Banner ad loaded (${placement})`);
          }}
          onAdFailedToLoad={(error: any) => {
            console.error(`AdMob: Banner ad failed to load (${placement}):`, error);
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  adWrapper: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 50,
  },
  placeholderText: {
    fontSize: 12,
    textAlign: 'center',
    padding: 10,
  },
});
