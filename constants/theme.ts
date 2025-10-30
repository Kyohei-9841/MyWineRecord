/**
 * モダンワインアプリのテーマカラー
 * ミニマル × ラグジュアリーなデザインシステム
 */

import { Platform } from 'react-native';

// メインカラー - エメラルドグリーン
const emeraldLight = '#10B981'; // 鮮やかなエメラルド
const emeraldDark = '#34D399'; // 明るいエメラルド

// セカンダリカラー - ティールグリーン
const tealLight = '#14B8A6';
const tealDark = '#2DD4BF';

export const Colors = {
  light: {
    text: '#1F2937', // ダークグレー
    textSecondary: '#6B7280', // ミディアムグレー
    background: '#F9FAFB', // 非常に淡いグレー
    backgroundSecondary: '#FFFFFF', // ホワイト
    tint: emeraldLight, // エメラルドグリーン
    tintSecondary: tealLight, // ティールグリーン
    icon: '#9CA3AF', // グレー
    tabIconDefault: '#D1D5DB', // ライトグレー
    tabIconSelected: emeraldLight,
    border: '#E5E7EB', // 淡いグレー
    card: '#FFFFFF',
    shadow: 'rgba(0, 0, 0, 0.06)',
    overlay: 'rgba(31, 41, 55, 0.5)', // チャコールグレーのオーバーレイ
  },
  dark: {
    text: '#F9FAFB', // ほぼホワイト
    textSecondary: '#D1D5DB', // ライトグレー
    background: '#111827', // ダークチャコール
    backgroundSecondary: '#1F2937', // チャコールグレー
    tint: emeraldDark, // 明るいエメラルド
    tintSecondary: tealDark, // 明るいティール
    icon: '#9CA3AF', // ミディアムグレー
    tabIconDefault: '#6B7280', // ダークグレー
    tabIconSelected: emeraldDark,
    border: '#374151', // ダークグレー
    card: '#1F2937', // チャコールグレー
    shadow: 'rgba(0, 0, 0, 0.3)',
    overlay: 'rgba(0, 0, 0, 0.75)',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
