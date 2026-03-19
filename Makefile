# MyWineRecord - 開発コマンド集

# 開発サーバー起動
start:
	npx expo start

# iOS シミュレーターで起動
ios:
	npx expo run:ios

# Android エミュレーターで起動
android:
	npx expo run:android

# Web で起動
web:
	npm run web

# ESLint 実行
lint:
	npm run lint

# ネイティブプロジェクト生成（本番ビルド前に実行）
prebuild:
	npx expo prebuild

# ネイティブプロジェクトをクリーンして再生成
prebuild-clean:
	npx expo prebuild --clean

# 依存パッケージインストール
install:
	npm install

# キャッシュクリアして起動
start-clear:
	npx expo start --clear

# ヘルプ表示
help:
	@echo "使用可能なコマンド:"
	@echo "  make start          - 開発サーバー起動"
	@echo "  make ios            - iOS シミュレーターで起動"
	@echo "  make android        - Android エミュレーターで起動"
	@echo "  make web            - Web で起動"
	@echo "  make lint           - ESLint 実行"
	@echo "  make prebuild       - ネイティブプロジェクト生成"
	@echo "  make prebuild-clean - クリーンして再生成"
	@echo "  make install        - 依存パッケージインストール"
	@echo "  make start-clear    - キャッシュクリアして起動"

.PHONY: start ios android web lint prebuild prebuild-clean install start-clear help
