# 私のワイン記録

個人用のワイン記録モバイルアプリケーション。飲んだワインの情報を写真と共に記録・管理し、後から振り返ることができます。

<p align="center">
  <img src="./docs/app-store/icon.png" width="200" alt="私のワイン記録 アイコン">
</p>

## 主な機能

- 📸 **ワイン記録** - ワイン名、生産者、産地、ヴィンテージなどの詳細情報を記録
- 🌟 **評価システム** - 5段階の星評価で飲んだワインを評価
- 📷 **写真管理** - カメラまたはギャラリーからワインの写真を保存
- 📊 **統計表示** - 記録したワインの統計情報を可視化
- 🤖 **AI画像分析** - OpenAI Vision APIを使用してワインラベルを自動認識（オプション）
- 🎨 **モダンデザイン** - エメラルドグリーンを基調とした洗練されたUI
- 🌓 **ダークモード対応** - ライト/ダークテーマの自動切り替え
- 💾 **ローカルストレージ** - 全てのデータをデバイス内に安全に保存

## 技術スタック

- **フレームワーク**: Expo SDK ~54.0.19
- **言語**: TypeScript 5.3.0
- **UI**: React Native 0.81.5
- **ナビゲーション**: Expo Router (file-based routing)
- **状態管理**: React Hooks (useState, useEffect, useCallback)
- **データ保存**: AsyncStorage
- **画像処理**: Expo Image Picker
- **広告**: Google AdMob (react-native-google-mobile-ads)
- **AI機能**: OpenAI Vision API (オプション)
- **アニメーション**: React Native Animated API, Expo Linear Gradient

## セットアップ

### 前提条件

- Node.js 18.0以上
- npm または yarn
- iOS開発の場合: macOS、Xcode
- Android開発の場合: Android Studio

### インストール

1. リポジトリをクローン

```bash
git clone https://github.com/yourusername/my-wine.git
cd my-wine
```

2. 依存関係をインストール

```bash
npm install
```

3. 開発サーバーを起動

```bash
npx expo start
```

### プラットフォーム別の起動

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### ネイティブビルドの生成

広告機能などのネイティブモジュールを使用するため、ネイティブビルドが必要です。

```bash
# ネイティブプロジェクトを生成
npx expo prebuild

# クリーンビルド
npx expo prebuild --clean
```

## プロジェクト構造

```
my-wine/
├── app/                          # Expo Routerによるファイルベースルーティング
│   ├── (tabs)/                   # タブナビゲーション
│   │   ├── _layout.tsx          # タブレイアウト設定
│   │   ├── index.tsx            # ホーム画面（ワイン一覧）
│   │   ├── explore.tsx          # 統計画面
│   │   └── settings.tsx         # 設定画面
│   ├── wine/                     # ワイン関連の画面
│   │   ├── add.tsx              # ワイン新規登録
│   │   ├── edit/[id].tsx        # ワイン編集
│   │   └── [id].tsx             # ワイン詳細
│   └── _layout.tsx              # ルートレイアウト
├── components/                   # 再利用可能なコンポーネント
│   ├── ui/                      # UIプリミティブ
│   ├── ad-banner.tsx            # 広告バナー
│   ├── country-picker.tsx       # 国選択ピッカー
│   ├── grape-variety-picker.tsx # ぶどう品種ピッカー
│   ├── splash-screen.tsx        # スプラッシュ画面
│   ├── star-rating.tsx          # 星評価表示
│   ├── star-rating-input.tsx    # 星評価入力
│   ├── wine-form.tsx            # ワイン入力フォーム
│   └── wine-list-item.tsx       # ワインリストアイテム
├── constants/                    # 定数定義
│   ├── theme.ts                 # テーマカラー設定
│   ├── countries.ts             # 国リスト
│   └── grape-varieties.ts       # ぶどう品種リスト
├── hooks/                        # カスタムフック
│   ├── use-wines.ts             # ワインデータ管理
│   ├── use-wine-detail.ts       # ワイン詳細データ管理
│   ├── use-wine-stats.ts        # 統計データ計算
│   └── use-color-scheme.ts      # テーマカラー管理
├── types/                        # TypeScript型定義
│   └── wine.ts                  # Wineインターフェース
├── utils/                        # ユーティリティ関数
│   ├── storage.ts               # AsyncStorage操作
│   └── ai-settings.ts           # AI機能設定管理
├── docs/                         # ドキュメント
│   └── app-store/               # App Store提出用資料
└── assets/                       # 画像・フォントなどの静的ファイル
```

## データモデル

```typescript
interface Wine {
  id: string;              // UUID
  name: string;            // ワイン名（必須）
  producer?: string;       // 生産者
  country?: string;        // 生産国
  region?: string;         // 産地
  vintage?: number;        // ヴィンテージ（年）
  grapeVariety?: string;   // ぶどう品種
  drinkDate: string;       // 飲んだ日付（ISO 8601形式）
  rating: number;          // 評価（1-5）
  notes?: string;          // メモ
  photoUri?: string;       // 写真のローカルURI
  createdAt: string;       // 作成日時（ISO 8601形式）
  updatedAt: string;       // 更新日時（ISO 8601形式）
}
```

## 設定

### OpenAI API（オプション）

AI画像分析機能を使用する場合:

1. 設定画面を開く
2. 「AI機能」をONにする
3. OpenAI APIキーを入力
4. ワイン登録時に画像から自動認識が利用可能に

### Google AdMob

広告を表示するには、`app.json`の以下の部分を実際のIDに置き換えてください:

```json
{
  "plugins": [
    [
      "react-native-google-mobile-ads",
      {
        "androidAppId": "ca-app-pub-YOUR_ANDROID_APP_ID",
        "iosAppId": "ca-app-pub-YOUR_IOS_APP_ID"
      }
    ]
  ]
}
```

## ビルドとデプロイ

### EAS Build（推奨）

```bash
# EASにログイン
eas login

# ビルド設定
eas build:configure

# iOSビルド
eas build --platform ios

# Androidビルド
eas build --platform android
```

### ローカルビルド

```bash
# iOS（macOSのみ）
npx expo run:ios --configuration Release

# Android
npx expo run:android --variant release
```

## App Store提出

`docs/app-store/`ディレクトリに以下の資料が含まれています:

- `README.md` - App Store Connect提出ガイド
- `privacy-policy.html` - プライバシーポリシー
- `support.html` - サポートページ
- `icon-1024.png` - App Store用アイコン（1024×1024px）

詳細は[App Store提出ガイド](./docs/app-store/README.md)を参照してください。

## コード品質

```bash
# リント実行
npm run lint

# TypeScriptチェック
npx tsc --noEmit
```

## トラブルシューティング

### Expo Goで広告が表示されない

広告機能は`react-native-google-mobile-ads`というネイティブモジュールを使用しているため、Expo Goでは動作しません。開発ビルドまたは本番ビルドで動作確認してください。

```bash
npx expo prebuild
npx expo run:ios
# または
npx expo run:android
```

### 画像が保存されない

- カメラとギャラリーへのアクセス許可を確認してください
- iOSの場合: 設定 > プライバシー > 写真
- Androidの場合: 設定 > アプリ > 私のワイン記録 > 権限

### データが消えた

データはAsyncStorageに保存されており、アプリを削除すると消えます。今後のバージョンでバックアップ機能を追加予定です。

## ライセンス

このプロジェクトは個人用途のためのプライベートプロジェクトです。

## 連絡先

質問、バグ報告、機能リクエストは以下までお願いします:

- Email: ibanyohei@gmail.com
- GitHub Issues: [Issues](https://github.com/yourusername/my-wine/issues)

## 謝辞

- [Expo](https://expo.dev) - React Nativeフレームワーク
- [OpenAI](https://openai.com) - AI画像分析API
- [Google AdMob](https://admob.google.com) - 広告プラットフォーム

---

Made with ❤️ and 🍷
