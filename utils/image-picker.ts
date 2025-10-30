/**
 * 画像選択ユーティリティ
 */

import * as ImagePicker from 'expo-image-picker';

/**
 * カメラで写真を撮影する
 * @returns 撮影した画像のURI、キャンセルまたはエラーの場合はnull
 */
export async function takePicture(): Promise<string | null> {
  try {
    // カメラパーミッションをリクエスト
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      console.log('カメラのパーミッションが拒否されました');
      return null;
    }

    // カメラを起動
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (result.canceled) {
      return null;
    }

    return result.assets[0].uri;
  } catch (error) {
    console.error('カメラ撮影中にエラーが発生しました:', error);
    return null;
  }
}

/**
 * ギャラリーから画像を選択する
 * @returns 選択した画像のURI、キャンセルまたはエラーの場合はnull
 */
export async function pickImage(): Promise<string | null> {
  try {
    // メディアライブラリパーミッションをリクエスト
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      console.log('フォトライブラリのパーミッションが拒否されました');
      return null;
    }

    // ギャラリーを起動
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (result.canceled) {
      return null;
    }

    return result.assets[0].uri;
  } catch (error) {
    console.error('画像選択中にエラーが発生しました:', error);
    return null;
  }
}

/**
 * カメラとメディアライブラリのパーミッションをリクエストする
 * @returns 両方のパーミッションが許可された場合true
 */
export async function requestPermissions(): Promise<boolean> {
  try {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    const libraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    return cameraPermission.granted && libraryPermission.granted;
  } catch (error) {
    console.error('パーミッションリクエスト中にエラーが発生しました:', error);
    return false;
  }
}
