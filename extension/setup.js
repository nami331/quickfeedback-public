const saveBtn = document.getElementById('save-btn');
const cloudNameInput = document.getElementById('cloud-name');
const uploadPresetInput = document.getElementById('upload-preset');
const successMsg = document.getElementById('success-msg');
const errorMsg = document.getElementById('error-msg');

// 既存の設定があれば入力欄に表示する
chrome.storage.local.get(['qf_cloudName', 'qf_uploadPreset'], (result) => {
  if (result.qf_cloudName) cloudNameInput.value = result.qf_cloudName;
  if (result.qf_uploadPreset) uploadPresetInput.value = result.qf_uploadPreset;
});

saveBtn.addEventListener('click', () => {
  const cloudName = cloudNameInput.value.trim();
  const uploadPreset = uploadPresetInput.value.trim();

  // 未入力チェック
  if (!cloudName || !uploadPreset) {
    errorMsg.style.display = 'block';
    successMsg.style.display = 'none';
    return;
  }

  // chrome.storage.local に保存
  chrome.storage.local.set({ qf_cloudName: cloudName, qf_uploadPreset: uploadPreset }, () => {
    successMsg.style.display = 'block';
    errorMsg.style.display = 'none';
  });
});
