// 在條款庫網站右下角顯示一個小標籤：風險分數＋一句結論
(() => {
  if (window.top !== window || document.getElementById('subclarity-badge')) return;
  const a = scLibAnalysis(location.href);
  if (!a) return;
  const key = 'dismiss:' + location.hostname;
  const WEEK = 7 * 864e5;

  chrome.storage.local.get(key).then(st => {
    if (st[key] && Date.now() - st[key] < WEEK) return;
    show();
  });

  function show() {
    const [lv, lt] = SC.level(a.risk);
    const col = { hi: '#e0245e', mid: '#e0a400', lo: '#00a86b' }[lv];
    const host = document.createElement('div');
    host.id = 'subclarity-badge';
    host.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647';
    const root = host.attachShadow({ mode: 'closed' });
    root.innerHTML = `<style>
      .b{font:14px/1.45 "Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;color:#0b0f0d;background:#fff;border:2px solid #0b0f0d;border-radius:12px;box-shadow:0 6px 24px rgb(0 0 0/.25);width:300px;overflow:hidden}
      .h{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#00a86b;color:#fff;font-weight:700}
      .s{width:42px;height:42px;border-radius:50%;background:#fff;color:#0b0f0d;border:5px solid ${col};display:grid;place-items:center;font-weight:800;flex:none}
      .t{flex:1;min-width:0}.t small{display:block;font-weight:500;opacity:.9;font-size:12px}
      .x{background:none;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1;padding:4px}
      .v{padding:10px 12px;margin:0}
      .r{display:flex;gap:8px;padding:0 12px 12px}
      button.o{flex:1;min-height:36px;border-radius:8px;border:0;background:#0b0f0d;color:#fff;font:inherit;font-weight:700;cursor:pointer}
      .n{padding:0 12px 10px;font-size:12px;color:#4b5751}
    </style>
    <div class="b" role="complementary" aria-label="訂閱明白">
      <div class="h"><div class="s"></div><div class="t"><span class="nm"></span><small></small></div><button class="x" aria-label="一週內不再顯示">×</button></div>
      <p class="v"></p>
      <div class="r"><button class="o">看完整分析</button></div>
      <div class="n"></div>
    </div>`;
    root.querySelector('.s').textContent = a.risk;
    root.querySelector('.nm').textContent = '訂閱明白｜' + a.name;
    root.querySelector('small').textContent = lt + '・' + a.tag;
    root.querySelector('.v').textContent = SC.verdict(a);
    root.querySelector('.x').addEventListener('click', () => {
      chrome.storage.local.set({ [key]: Date.now() });
      host.remove();
    });
    const hint = t => { root.querySelector('.n').textContent = t; };
    const ICON = '請點瀏覽器右上角的「訂閱明白」圖示開啟分析。';
    root.querySelector('.o').addEventListener('click', () => {
      hint('');
      // 擴充功能重新載入後，舊頁面上的小標籤會跟擴充功能斷線，這時 sendMessage 會直接丟錯
      if (!chrome.runtime || !chrome.runtime.id) { hint('訂閱明白剛更新過，請重新整理這一頁（F5）再按一次。'); return; }
      let done = false;
      const t = setTimeout(() => { if (!done) hint(ICON); }, 3000);
      try {
        chrome.runtime.sendMessage({ type: 'open-panel' }).then(r => {
          done = true; clearTimeout(t);
          if (!r || !r.ok) hint(ICON);
        }).catch(() => { done = true; clearTimeout(t); hint(ICON); });
      } catch (e) {
        done = true; clearTimeout(t);
        hint('訂閱明白剛更新過，請重新整理這一頁（F5）再按一次。');
      }
    });
    document.documentElement.appendChild(host);
  }
})();
