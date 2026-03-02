chrome.action.onClicked.addListener(() => {
  chrome.storage.local.get(['qf_cloudName', 'qf_uploadPreset'], (result) => {
    if (!result.qf_cloudName || !result.qf_uploadPreset) {
      // 未設定 → 初回設定画面を開く
      chrome.tabs.create({ url: chrome.runtime.getURL('setup.html') });
    } else {
      // 設定済み → 録画画面を開く
      chrome.tabs.create({ url: chrome.runtime.getURL('recorder.html') });
    }
  });
});
