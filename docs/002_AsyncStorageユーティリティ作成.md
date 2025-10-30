# 002: AsyncStorageユーティリティ作成

## 概要
AsyncStorageを使用したデータ永続化の共通ユーティリティ関数を実装する。

## 目的
ワインデータのCRUD操作を一元管理し、データアクセス層を抽象化する。

## 前提条件
- #001 データモデル定義が完了していること
- `@react-native-async-storage/async-storage` パッケージがインストールされていること

## 実装内容

### 1. 必要なパッケージのインストール
```bash
npx expo install @react-native-async-storage/async-storage
```

### 2. ストレージユーティリティの作成
`utils/storage.ts` を作成し、以下の関数を実装:

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Wine } from '@/types/wine';

const STORAGE_KEY = '@wine_records';

// 全ワインデータの取得
export async function getAllWines(): Promise<Wine[]>

// ワインデータの保存
export async function saveWine(wine: Wine): Promise<void>

// ワインデータの更新
export async function updateWine(wine: Wine): Promise<void>

// ワインデータの削除
export async function deleteWine(id: string): Promise<void>

// 単一ワインの取得
export async function getWineById(id: string): Promise<Wine | null>
```

### 3. UUID生成ユーティリティの作成
`utils/uuid.ts` を作成:

```typescript
export function generateUUID(): string {
  // UUIDv4の生成ロジック
}
```

## 受け入れ条件
- [ ] AsyncStorageパッケージがインストールされている
- [ ] `utils/storage.ts` ファイルが作成されている
- [ ] 全てのCRUD関数が実装されている
- [ ] エラーハンドリングが適切に行われている
- [ ] `utils/uuid.ts` が作成され、UUID生成関数が実装されている
- [ ] 型安全性が保たれている

## 依存関係
- #001 データモデル定義

## 見積もり
1時間

## Todo
- [ ] AsyncStorageパッケージのインストール
- [ ] utils ディレクトリの作成
- [ ] storage.ts ファイルの作成
- [ ] getAllWines 関数の実装
- [ ] saveWine 関数の実装
- [ ] updateWine 関数の実装
- [ ] deleteWine 関数の実装
- [ ] getWineById 関数の実装
- [ ] uuid.ts ファイルの作成
- [ ] generateUUID 関数の実装
- [ ] エラーハンドリングの追加
- [ ] 型チェックの確認
