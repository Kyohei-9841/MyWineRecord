/**
 * カスタムスプラッシュスクリーン
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onAnimationEnd?: () => void;
}

export function SplashScreen({ onAnimationEnd }: SplashScreenProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // アニメーション用の値
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // アニメーションシーケンス
    Animated.sequence([
      // ロゴのフェードイン & スケール
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 4,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      // テキストのスライドイン
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      // 少し待機
      Animated.delay(800),
      // フェードアウト
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // アニメーション完了後のコールバック
      if (onAnimationEnd) {
        onAnimationEnd();
      }
    });
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, colors.backgroundSecondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        {/* アプリアイコン */}
        <Animated.View
          style={[
            styles.iconContainer,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.iconBackground}>
            <Image
              source={require('@/assets/images/icon.png')}
              style={styles.iconImage}
              contentFit="contain"
            />
          </View>
        </Animated.View>

        {/* アプリ名 */}
        <Animated.View
          style={[
            styles.textContainer,
            {
              transform: [{ translateY: slideAnim }],
              opacity: fadeAnim,
            },
          ]}
        >
          <Text style={[styles.title, { color: colors.text }]}>私のワイン記録</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            あなただけのワインコレクション
          </Text>
        </Animated.View>

        {/* 装飾的なドット */}
        <Animated.View
          style={[
            styles.dotsContainer,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={[styles.dot, { backgroundColor: colors.tint }]} />
          <View style={[styles.dot, { backgroundColor: colors.tintSecondary }]} />
          <View style={[styles.dot, { backgroundColor: colors.tint }]} />
        </Animated.View>
      </Animated.View>

      {/* 背景装飾 */}
      <Animated.View
        style={[
          styles.decorationCircle,
          styles.decorationCircle1,
          {
            opacity: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.1],
            }),
            transform: [
              {
                scale: scaleAnim.interpolate({
                  inputRange: [0.3, 1],
                  outputRange: [0.5, 1],
                }),
              },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[colors.tint + '40', 'transparent']}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.decorationCircle,
          styles.decorationCircle2,
          {
            opacity: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.08],
            }),
            transform: [
              {
                scale: scaleAnim.interpolate({
                  inputRange: [0.3, 1],
                  outputRange: [0.8, 1],
                }),
              },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[colors.tintSecondary + '40', 'transparent']}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    zIndex: 10,
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconBackground: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 20,
    overflow: 'hidden',
  },
  iconImage: {
    width: 140,
    height: 140,
  },
  textContainer: {
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  decorationCircle: {
    position: 'absolute',
    borderRadius: 9999,
    overflow: 'hidden',
  },
  decorationCircle1: {
    width: width * 1.5,
    height: width * 1.5,
    top: -width * 0.7,
    right: -width * 0.5,
  },
  decorationCircle2: {
    width: width * 1.2,
    height: width * 1.2,
    bottom: -width * 0.6,
    left: -width * 0.4,
  },
});
