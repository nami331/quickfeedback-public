// chrome.storage.local から設定を読み込んで返す
function getConfig() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get(['qf_cloudName', 'qf_uploadPreset'], (result) => {
      if (!result.qf_cloudName || !result.qf_uploadPreset) {
        reject(new Error('Cloudinaryの設定が未完了です。拡張機能アイコンをクリックして設定してください。'));
        return;
      }
      resolve({
        cloudName: result.qf_cloudName,
        uploadPreset: result.qf_uploadPreset,
        viewerBaseUrl: 'https://nami331.github.io/quickfeedback-public/viewer/'
      });
    });
  });
}
