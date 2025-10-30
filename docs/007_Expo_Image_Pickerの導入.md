# 007: Expo Image Pickerの導入

## 概要
Expo Image Pickerを導入し、写真撮影・選択機能の基盤を整える。

## 目的
ワインの写真を撮影またはギャラリーから選択できるようにする。

## 前提条件
- Phase 1の基本CRUD機能が完了していること

## 実装内容

### 1. パッケージのインストール
```bash
npx expo install expo-image-picker
```

### 2. パーミッション設定
`app.json` にカメラとギャラリーのパーミッション設定を追加:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "ワインの写真を記録するために、フォトライブラリへのアクセスを許可してください。",
          "cameraPermission": "ワインの写真を撮影するために、カメラへのアクセスを許可してください。"
        }
      ]
    ]
  }
}
```

### 3. 画像選択ユーティリティの作成
`utils/image-picker.ts` を作成:

```typescript
import * as ImagePicker from 'expo-image-picker';

// カメラで撮影
export async function takePicture(): Promise<string | null>

// ギャラリーから選択
export async function pickImage(): Promise<string | null>

// パーミッションリクエスト
export async function requestPermissions(): Promise<boolean>
```

### 4. 画像リサイズ処理
- 選択した画像を最大1080pxにリサイズ
- 品質を適切に調整してファイルサイズを最適化

## 受け入れ条件
- [ ] expo-image-pickerがインストールされている
- [ ] パーミッション設定が追加されている
- [ ] カメラ撮影機能が動作する
- [ ] ギャラリー選択機能が動作する
- [ ] パーミッションリクエストが適切に処理される
- [ ] 画像が適切にリサイズされる
- [ ] パーミッション拒否時のエラーハンドリングがある

## 依存関係
- Phase 1 (#001-#006) の完了

## 見積もり
1時間

## Todo
- [ ] expo-image-pickerパッケージのインストール
- [ ] app.json へのパーミッション設定追加
- [ ] utils/image-picker.ts ファイルの作成
- [ ] takePicture 関数の実装
- [ ] pickImage 関数の実装
- [ ] requestPermissions 関数の実装
- [ ] 画像リサイズ処理の実装
- [ ] エラーハンドリングの実装
- [ ] 実機での動作確認
