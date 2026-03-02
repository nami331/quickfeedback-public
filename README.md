# QuickFeedback

画面を録画してURLでシェアできるChrome拡張機能です。
動画はあなた自身のCloudinaryアカウントに保存されます。

## インストール手順

### 1. このリポジトリをダウンロード

GitHubページ右上の「Code」→「Download ZIP」をクリックして、ZIPファイルをダウンロードします。
ダウンロードしたZIPを解凍してください。

### 2. Chromeに拡張機能を読み込む

1. Chromeのアドレスバーに `chrome://extensions` と入力してEnterを押す
2. 右上の「デベロッパーモード」をONにする（トグルスイッチをクリック）
3. 「パッケージ化されていない拡張機能を読み込む」ボタンをクリック
4. 解凍したフォルダの中にある **`extension`フォルダ**を選択する

### 3. 初期設定

1. Chromeのツールバーに「QuickFeedback」のアイコンが表示されます（ない場合はパズルのアイコンをクリックして固定）
2. アイコンをクリックすると初期設定画面が開きます
3. [Cloudinary](https://cloudinary.com/users/register_free) の無料アカウントを作成する（クレジットカード不要）
4. Cloudinaryの「Cloud Name」と「Upload Preset（Unsignedのもの）」を入力して保存

> **Upload Presetの作り方:**
> Cloudinaryにログイン → Settings → Upload → Upload presets → Add upload preset
> Signing Mode を **"Unsigned"** に変更 → 保存

### 4. 使い方

1. 拡張機能アイコンをクリックして録画画面を開く
2. カメラ・マイクのON/OFFを設定して「録画を開始」をクリック
3. 録画したい画面を選択する
4. 録画が終わったら録画タブに戻って「録画を停止」をクリック
5. アップロード完了後にURLが表示されます。そのURLを相手に送れば動画が見られます

## 設定の変更

設定を変更したい場合は、`extension/setup.html` をChromeで直接開くか、
`chrome://extensions` のページから「QuickFeedback」→「詳細」→「拡張機能のページ」から `setup.html` を開いてください。

## 動作確認

- Chrome（デスクトップ版）で動作します
- 録画データはあなた自身のCloudinaryアカウントに保存されます
- 動画のURLを共有するだけで相手がブラウザで視聴できます
