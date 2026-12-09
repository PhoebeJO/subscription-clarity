// 點工具列圖示 → 開側邊欄（同時授予 activeTab，側邊欄就能讀這一頁）
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
});
chrome.runtime.onStartup.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
});

// 頁面上的小標籤按「看完整分析」→ 開側邊欄。
// Chrome 常常不把網頁上的點擊算成「使用者操作」，側邊欄會開不起來；
// 這時改開一個小視窗，內容跟側邊欄一樣，分析的是同一個分頁。
chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (!(msg && msg.type === 'open-panel' && sender.tab)) return;
  const tab = sender.tab;
  // sidePanel.open 必須在收到訊息的當下呼叫；沒有使用者操作時有的版本會直接丟錯，而不是回傳失敗，所以包起來一起走備案
  let p;
  try { p = chrome.sidePanel.open({ tabId: tab.id }); } catch (e) { p = Promise.reject(e); }
  Promise.resolve(p)
    .then(() => reply({ ok: true, how: 'panel' }))
    .catch(async () => {
      try {
        const w = await chrome.windows.get(tab.windowId);
        const width = 420, height = Math.min(820, (w.height || 820) - 40);
        await chrome.windows.create({
          url: `sidepanel.html?tab=${tab.id}`, type: 'popup', width, height,
          left: Math.max(0, (w.left || 0) + (w.width || 1200) - width - 16), top: (w.top || 0) + 60
        });
        reply({ ok: true, how: 'window' });
      } catch (e) {
        reply({ ok: false, error: String(e && e.message || e) });
      }
    });
  return true;
});
