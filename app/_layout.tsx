import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreenExpo from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { SplashScreen } from '@/components/splash-screen';

// Expoのスプラッシュスクリーンを自動で隠さないようにする
SplashScreenExpo.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [showSplash, setShowSplash] = useState(true);
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // ここで必要な初期化処理を行う
        // 例：フォント読み込み、データ読み込みなど
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    if (appIsReady) {
      // Expoのスプラッシュスクリーンを隠す
      SplashScreenExpo.hideAsync();
    }
  }, [appIsReady]);

  const handleSplashAnimationEnd = () => {
    setShowSplash(false);
  };

  if (!appIsReady || showSplash) {
    return <SplashScreen onAnimationEnd={handleSplashAnimationEnd} />;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="wine/add" options={{ presentation: 'modal', title: '新規登録' }} />
        <Stack.Screen name="wine/[id]" options={{ title: 'ワイン詳細' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
