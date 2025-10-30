# アプリアイコン作成ガイド

## 要件

App Store Connectに提出するアプリアイコンには、以下の要件があります：

- **サイズ**: 1024×1024ピクセル
- **形式**: PNG
- **カラースペース**: RGB
- **透明度**: なし（アルファチャンネルなし）
- **角丸**: なし（iOSが自動で適用します）
- **ファイル名**: `icon-1024.png`

## デザインガイドライン

### カラー
現在のアプリテーマに合わせて、以下のカラーを使用することを推奨します：

- **メインカラー**: エメラルドグリーン `#10B981`
- **セカンダリカラー**: ティールグリーン `#14B8A6`
- **背景**: ホワイトまたはライトグレー

### デザイン案

#### オプション1: ワイングラスアイコン
```
- 中央にワイングラスのシルエット
- エメラルドグリーンのグラデーション背景
- シンプルでモダンなデザイン
```

#### オプション2: ワインボトル
```
- ワインボトルのミニマルなアイコン
- エメラルドグリーンとティールのグラデーション
- 上品で高級感のあるデザイン
```

#### オプション3: 頭文字「私」または「W」
```
- 日本語「私」または英語「W」の文字
- エメラルドグリーン背景
- モダンなタイポグラフィ
```

## 作成方法

### 方法1: Figmaを使用
1. Figmaで1024×1024のキャンバスを作成
2. デザインを作成
3. エクスポート設定:
   - 形式: PNG
   - スケール: 1x
   - 透明度: なし

### 方法2: Canvaを使用
1. Canvaで「カスタムサイズ」を選択
2. 1024×1024ピクセルを指定
3. デザインを作成
4. PNG形式でダウンロード

### 方法3: Adobe Illustratorを使用
1. 1024×1024pxの新規ドキュメントを作成
2. カラーモード: RGB
3. デザインを作成
4. 書き出し:
   - ファイル形式: PNG
   - 透明部分: チェックを外す

## 簡易的な作成方法（絵文字を使用）

すぐに提出する必要がある場合、絵文字を使用した簡易アイコンを作成できます：

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { margin: 0; }
        .icon {
            width: 1024px;
            height: 1024px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #10B981 0%, #14B8A6 100%);
            font-size: 600px;
        }
    </style>
</head>
<body>
    <div class="icon">🍷</div>
</body>
</html>
```

このHTMLをブラウザで開き、スクリーンショットを撮影して使用できます。

## 現在のアイコン

プロジェクトの `assets/images/icon.png` を1024×1024にリサイズして使用することもできます。

リサイズ方法（macOS）:
```bash
sips -z 1024 1024 assets/images/icon.png --out docs/app-store/icon-1024.png
```

## チェックリスト

提出前に以下を確認してください：

- [ ] サイズが正確に1024×1024ピクセル
- [ ] PNG形式で保存
- [ ] 透明度がない（背景が塗りつぶされている）
- [ ] アルファチャンネルがない
- [ ] 角丸処理をしていない
- [ ] ファイル名が `icon-1024.png`
- [ ] ファイルサイズが1MB以下

## 参考

- [Apple Human Interface Guidelines - App Icons](https://developer.apple.com/design/human-interface-guidelines/app-icons)
- [App Store Connect - App Icon Requirements](https://help.apple.com/app-store-connect/#/devd274dd925)
