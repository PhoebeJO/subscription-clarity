{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 在一般網頁（非擴充功能）打開時用示範資料，方便開發測試：sidepanel.html?url=https://www.netflix.com/
const DEV = !(window.chrome && chrome.tabs && chrome.scripting);
const DEV_TEXT = '方案名稱：雲筆記 Pro\n免費試用 14 天，試用期滿後每月收取 NT$159，並自動續訂。若要避免扣款，須於試用期結束前取消。\n取消方式：前往「設定 > 帳戶 > 管理訂閱」點選取消。\n已收取的費用恕不退款。\n我們不會將您的筆記用於訓練 AI 模型。';

const store = {
  async get(k) { if (DEV) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } } return (await chrome.storage.local.get(k))[k] ?? null; },
  async set(k, v) { if (DEV) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return; } await chrome.storage.local.set({ [k]: v }); }
};

let cur = null, tabId = null, tabUrl = '', libA = null, pageA = null;

// ---------- 讀取目前分頁 ----------
// 從小標籤開的小視窗會帶 ?tab=分頁編號，只分析那個分頁
const FIXED_TAB = +new URLSearchParams(location.search).get('tab') || 0;
async function activeTab() {
  if (DEV) return { id: 0, url: new URLSearchParams(location.search).get('url') || 'https://example.com/terms' };
  if (FIXED_TAB) { try { return await chrome.tabs.get(FIXED_TAB); } catch (e) { return null; } }
  const [t] = await chrome.tabs.query({ active: true, currentWindow: true });
  return t || null;
}
async function readPage(id) {
  if (DEV) return { title: '雲筆記 Pro 訂閱條款', url: tabUrl, text: DEV_TEXT };
  const [r] = await chrome.scripting.executeScript({
    target: { tabId: id },
    func: () => {
      const it = document.body ? document.body.innerText : '';
      const tc = document.body ? document.body.textContent : '';
      return { title: document.title, url: location.href, text: (it.length > 2000 ? it : tc).slice(0, 300000) };
    }
  });
  return r && r.result;
}
function nameFrom(title, url) {
  const t = (title || '').split(/[|｜\-–—:：]/)[0].trim();
  if (t && t.length <= 30) return t;
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return '這個網站'; }
}

function showMsg(html, warn) { const m = $('#msg'); m.innerHTML = html; m.className = 'msg' + (warn ? ' warn' : ''); }
function hideMsg() { $('#msg').className = 'msg hide'; }

async function refresh() {
  const t = await activeTab();
  if (!t) return;
  tabId = t.id; tabUrl = t.url || '';
  let host = '';
  try { host = new URL(tabUrl).hostname; } catch (e) {}
  $('#host').textContent = host || '目前分頁';
  libA = tabUrl ? scLibAnalysis(tabUrl) : null;
  pageA = null;
  hideMsg();
  if (libA) { show(libA, 'lib'); return; }
  await analyzePage();
}

async function analyzePage() {
  if (tabUrl && !/^https?:/.test(tabUrl)) {
    $('#result').classList.add('hide'); cur = null; go(1);
    showMsg('這個分頁不是一般網頁，沒辦法分析。請切到服務的訂閱說明或條款頁。');
    return;
  }
  let p;
  try { p = await readPage(tabId); } catch (e) { p = null; }
  if (!p || !p.text) {
    $('#result').classList.add('hide'); cur = null; go(1);
    showMsg('還沒有權限讀取這一頁。<br>請<b>點一下瀏覽器右上角的「訂閱明白」圖示</b>，或允許擴充功能在所有網站分析：<br><button id="grant" class="pri">允許在所有網站分析</button>', true);
    $('#grant').addEventListener('click', async () => {
      try { if (await chrome.permissions.request({ origins: ['https://*/*'] })) refresh(); } catch (e) {}
    });
    return;
  }
  tabUrl = p.url || tabUrl;
  pageA = SC.analyze(p.text, nameFrom(p.title, p.url));
  pageA.risk = SC.risk(pageA);
  pageA.tag = '本頁文字分析';
  const found = SC.FIELDS.filter(([k]) => pageA.F[k].c !== 'm').length;
  show(pageA, 'page');
  if (found < 3) showMsg(`這一頁只找到 ${found} 項線索，看起來不是條款頁。請打開服務的「使用條款」「訂閱說明」或「隱私權政策」再按「重新讀取」。`, true);
}

// ---------- 顯示結果 ----------
function fieldHTML(lab, o) {
  const src = (o.src || []).map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('、');
  const more = o.q || src ? `<details><summary>${o.q ? '原文' : '來源'}</summary>${o.q ? `<blockquote>${esc(o.q)}</blockquote>` : ''}${src ? `<div class="small">來源：${src}</div>` : ''}</details>` : '';
  return `<div class="fr ${o.c}"><span class="k">${esc(lab)}</span><span class="bd c-${o.c}">${SC.CL[o.c]}</span><span class="v">${esc(o.v)}</span>${more}</div>`;
}
function show(a, mode) {
  const changed = !cur || cur.name !== a.name;
  cur = a;
  $('#result').classList.remove('hide');
  const [lv, lt] = SC.level(a.risk);
  $('#label').className = 'label lv-' + lv;
  $('#score').textContent = a.risk;
  $('#lv').textContent = lt;
  $('#svc').textContent = a.name + '・' + a.tag;
  $('#verdict').textContent = SC.verdict(a);
  const w = SC.watch(a);
  $('#watch').innerHTML = w.length ? w.map(x => `<li>${esc(x)}</li>`).join('') : '<li class="none">沒有特別要注意的規定</li>';
  $('#srcLine').innerHTML = a.srcs ? '條款庫是整理過的重點，可能不是最新版本。來源：' + a.srcs.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('、') : '依本頁文字做規則分析，可能漏判，請點「原文」核對。';
  $('#pageBtn').classList.toggle('hide', mode !== 'lib');
  $('#libBtn').classList.toggle('hide', !(mode === 'page' && libA));
  $('#g1').innerHTML = SC.FIELDS.filter(x => x[2] === 1).map(([k, l]) => fieldHTML(l, a.F[k])).join('');
  $('#g2').innerHTML = SC.FIELDS.filter(x => x[2] === 2).map(([k, l]) => fieldHTML(l, a.F[k])).join('');
  $('#rTrial').value = a.X.trialDays || 0;
  $('#rCycle').value = a.X.cycle || 'm';
  $('#rHours').value = a.X.hours || 24;
  $('#s3t').textContent = `什麼時候要取消 ${a.name}？`;
  if (changed) { $('#answers').innerHTML = ''; ansSync(); go(1); } else go(step);
  remind();
}

// ---------- 最晚取消日 ----------
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const addC = (d, c, k = 1) => { const x = new Date(d); if (c === 'w') x.setDate(x.getDate() + 7 * k); else x.setMonth(x.getMonth() + ({ m: 1, q: 3, y: 12 }[c]) * k); return x; };
const today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
const fmt = d => `${d.getMonth() + 1}/${d.getDate()}`;
const fmtL = d => `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}（${'日一二三四五六'[d.getDay()]}）`;
const days = (a, b) => Math.round((b - a) / 864e5);
const dstr = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

function sched() {
  const st = pd($('#rStart').value || ymd(today()));
  const tr = +$('#rTrial').value || 0, cy = $('#rCycle').value, h = +$('#rHours').value || 0;
  const cut = c => { const l = new Date(c.getTime() - Math.max(h, 24) * 36e5); return new Date(l.getFullYear(), l.getMonth(), l.getDate()); };
  let charge = tr > 0 ? addD(st, tr) : addC(st, cy); let k = 1;
  while (tr === 0 && cut(charge) < today() && k < 600) { k++; charge = addC(st, cy, k); }
  const latest = cut(charge);
  return { charge, latest, sug: addD(latest, -2), cy };
}
function remind() {
  if (!cur) return;
  const s = sched(), left = days(today(), s.latest);
  $('#countdown').textContent = left >= 0 ? `距離最晚取消還有 ${left} 天（${fmt(s.latest)}），扣款日 ${fmt(s.charge)}` : '已過最晚取消日，下一期才能取消';
  $('#dates').innerHTML = `<div class="dt"><small>建議取消</small><b class="num">${fmt(s.sug)}</b></div><div class="dt hot"><small>最晚取消</small><b class="num">${fmt(s.latest)}</b></div><div class="dt"><small>扣款日</small><b class="num">${fmt(s.charge)}</b></div>`;
  $('#gcal').href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('取消 ' + cur.name)}&dates=${dstr(s.sug)}/${dstr(addD(s.sug, 1))}&details=${encodeURIComponent(`最晚取消：${fmtL(s.latest)}；扣款日：${fmtL(s.charge)}。`)}`;
}
['#rStart', '#rTrial', '#rCycle', '#rHours'].forEach(s => $(s).addEventListener('input', remind));
$('#rStart').value = ymd(today());

$('#icsBtn').addEventListener('click', () => {
  if (!cur) return;
  const s = sched(), n = new Date();
  const stamp = `${n.getUTCFullYear()}${pad(n.getUTCMonth() + 1)}${pad(n.getUTCDate())}T${pad(n.getUTCHours())}${pad(n.getUTCMinutes())}00Z`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//subscription-clarity//TW', 'BEGIN:VEVENT', `UID:${Date.now()}@subscription-clarity`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${dstr(s.sug)}`, `DTEND;VALUE=DATE:${dstr(addD(s.sug, 1))}`, `SUMMARY:取消 ${cur.name}`, `DESCRIPTION:最晚取消 ${fmtL(s.latest)}，扣款日 ${fmtL(s.charge)}`, 'BEGIN:VALARM', 'TRIGGER:-PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:記得取消訂閱', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `取消提醒-${cur.name.replace(/[\\/:*?"<>|\s]+/g, '_')}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  $('#rMsg').textContent = '已下載行事曆檔，打開它就能加入行事曆。';
});

// ---------- 我的訂閱 ----------
const PERM = SC.PERM, CY = SC.CY;
async function mineUI() {
  const list = (await store.get('mine')) || [];
  const t0 = today();
  const mon = list.reduce((s, x) => s + (x.price || 0) * PERM[x.cycle || 'm'], 0);
  $('#mine').innerHTML = list.length
    ? `<div class="tot">每月約 NT$${Math.round(mon).toLocaleString()}・一年約 NT$${Math.round(mon * 12).toLocaleString()}</div>` +
      list.slice().sort((a, b) => a.latest < b.latest ? -1 : 1).map(x => { const d = days(t0, pd(x.latest)); return `<div class="mi"><div><b>${esc(x.name)}</b><span class="small">${x.price ? `NT$${(+x.price).toLocaleString()}／${CY[x.cycle]}・` : ''}最晚取消 ${fmt(pd(x.latest))}（${d >= 0 ? d + ' 天' : '已過'}）・要注意 ${x.F ? SC.watch({ F: x.F, X: x.X }).length : '—'} 項</span></div><button data-del="${esc(x.id)}">移除</button></div>`; }).join('')
    : '<p class="small">還沒有加入任何訂閱。檢查完一個服務後，在第 3 步按「加入我的訂閱」。</p>';
}
$('#saveBtn').addEventListener('click', async () => {
  if (!cur) return;
  const s = sched(), list = (await store.get('mine')) || [];
  list.push({ id: String(Date.now()), name: cur.name, price: cur.X.price || 0, cycle: s.cy, charge: ymd(s.charge), latest: ymd(s.latest), risk: cur.risk, url: tabUrl, F: cur.F, X: cur.X, tag: cur.tag });
  await store.set('mine', list);
  $('#rMsg').innerHTML = `已加入<a href="#" id="toMine">我的訂閱</a>：${esc(cur.name)}`;
  $('#toMine').onclick = e => { e.preventDefault(); view('mine'); };
  mineUI(); cmpOpts();
});
$('#mine').addEventListener('click', async e => {
  const b = e.target.closest('[data-del]'); if (!b) return;
  const list = ((await store.get('mine')) || []).filter(x => x.id !== b.dataset.del);
  await store.set('mine', list); mineUI(); cmpOpts();
});

// ---------- 比較 ----------
// 比較清單最多留 2 筆（最新的兩次「加入比較」）
async function cmpItems() {
  const picked = (await store.get('cmp')) || [];
  const mine = ((await store.get('mine')) || []).filter(x => x.F);
  const it = picked.map((x, i) => ({ key: 'c:' + i, label: `已加入：${x.name}`, name: x.name, F: x.F, X: x.X, risk: x.risk }));
  for (const l of SC.LIB) {
    const a = { name: l.name, F: l.F, X: l.X }; a.risk = SC.risk(a);
    it.push({ key: 'lib:' + l.id, label: `條款庫：${l.name}`, name: l.name, F: l.F, X: l.X, risk: a.risk });
  }
  for (const m of mine) it.push({ key: 'm:' + m.id, label: `我的訂閱：${m.name}`, name: m.name, F: m.F, X: m.X || { price: m.price, cycle: m.cycle }, risk: m.risk });
  return it;
}
async function cmpOpts(prefer) {
  const it = await cmpItems(), a = $('#cA').value, b = $('#cB').value;
  const o = '<option value="">— 選一個服務 —</option>' + it.map(x => `<option value="${esc(x.key)}">${esc(x.label)}</option>`).join('');
  $('#cA').innerHTML = o; $('#cB').innerHTML = o;
  const has = k => it.some(x => x.key === k);
  const picked = it.filter(x => x.key.startsWith('c:'));
  const other = k => { const n = (it.find(x => x.key === k) || {}).name; return (it.find(x => x.name !== n) || { key: '' }).key; };
  if (prefer && picked.length) {
    // 剛加入比較：已加入的排前面，另一邊挑不同的服務
    $('#cA').value = picked[0].key;
    $('#cB').value = picked[1] ? picked[1].key : other(picked[0].key);
  } else {
    // 沒有選過也沒有加入過，就留空，不自動塞條款庫的服務
    $('#cA').value = has(a) ? a : (picked[0] ? picked[0].key : '');
    $('#cB').value = has(b) && b !== $('#cA').value ? b : (picked[1] ? picked[1].key : picked[0] ? other(picked[0].key) : '');
  }
  cmpUI(it);
}
async function cmpUI(it) {
  it = it || await cmpItems();
  const A = it.find(x => x.key === $('#cA').value), B = it.find(x => x.key === $('#cB').value);
  if (!A || !B) {
    $('#cmpSum').textContent = A || B ? '再選一個服務就能比較。' : '在兩個服務的頁面各按一次「加入比較」，或從上面的選單挑兩個服務。';
    $('#cmpList').innerHTML = '';
    return;
  }
  if (A.key === B.key) { $('#cmpSum').textContent = 'A 和 B 選到同一個，請換一個。'; $('#cmpList').innerHTML = ''; return; }
  const mo = x => x.X && x.X.price ? x.X.price * PERM[x.X.cycle || 'm'] : null;
  const mA = mo(A), mB = mo(B), p = [];
  if (mA != null && mB != null && Math.round(mA) !== Math.round(mB)) p.push(`${mA < mB ? A.name : B.name} 每月約便宜 NT$${Math.abs(Math.round(mA - mB)).toLocaleString()}`);
  const wA = SC.watch(A), wB = SC.watch(B);
  if (wA.length !== wB.length) p.push(`${wA.length < wB.length ? A.name : B.name} 要注意的項目較少（${Math.min(wA.length, wB.length)} 項對 ${Math.max(wA.length, wB.length)} 項）`);
  const nd = SC.FIELDS.filter(([k]) => A.F[k].v !== B.F[k].v).length;
  p.push(`${SC.FIELDS.length} 項中有 ${nd} 項不同`);
  $('#cmpSum').textContent = p.join('；') + '。';
  const ln = (t, o) => `<div class="ln"><span class="tg">${t}</span><span>${esc(o.v)} <span class="bd c-${o.c}">${SC.CL[o.c]}</span></span></div>`;
  const plain = (t, v) => `<div class="ln"><span class="tg">${t}</span><span>${esc(v)}</span></div>`;
  const money = x => x.X && x.X.price ? `NT$${Math.round(mo(x)).toLocaleString()}` : '未列';
  $('#cmpList').innerHTML =
    `<div class="cr${wA.join() !== wB.join() ? ' diff' : ''}"><div class="k">要注意</div>${plain('A', wA.join('、') || '沒有')}${plain('B', wB.join('、') || '沒有')}</div>` +
    `<div class="cr${money(A) !== money(B) ? ' diff' : ''}"><div class="k">約每月</div>${plain('A', money(A))}${plain('B', money(B))}</div>` +
    SC.FIELDS.map(([k, l]) => `<div class="cr${A.F[k].v !== B.F[k].v ? ' diff' : ''}"><div class="k">${esc(l)}</div>${ln('A', A.F[k])}${ln('B', B.F[k])}</div>`).join('');
}
$('#cA').addEventListener('change', () => cmpUI());
$('#cB').addEventListener('change', () => cmpUI());
$('#addCmp').addEventListener('click', async () => {
  if (!cur) return;
  let picked = (await store.get('cmp')) || [];
  picked = picked.filter(x => x.name !== cur.name);
  picked.push({ name: cur.name, F: cur.F, X: cur.X, risk: cur.risk, url: tabUrl });
  picked = picked.slice(-2);
  await store.set('cmp', picked);
  $('#cmpMsg').textContent = picked.length < 2
    ? `已加入比較：${cur.name}。再到另一個服務的頁面按一次「加入比較」，或到上方「比較」分頁選一個條款庫服務。`
    : `已加入比較：${cur.name}。`;
  await cmpOpts(true);
  if (picked.length >= 2) view('cmp');
});
$('#cmpClear').addEventListener('click', async () => {
  await store.set('cmp', []);
  $('#cmpMsg').textContent = '';
  $('#cA').value = ''; $('#cB').value = '';
  await cmpOpts();
  $('#cmpSum').textContent = '比較清單已清空。在兩個服務的頁面各按一次「加入比較」，或從上面的選單挑兩個服務。';
});

// ---------- 問條款（同義詞規則） ----------
$('#chips').innerHTML = SC.QUICK.map(q => `<button type="button">${esc(q)}</button>`).join('');
function ask(q) {
  q = q.trim(); if (!q || !cur) return;
  const hit = SC.INT.find(([, re]) => re.test(q));
  [...$('#answers').children].forEach(x => { if (x.dataset.q === q) x.remove(); });
  const d = document.createElement('div'); d.className = 'ans'; d.dataset.q = q;
  const who = `<div class="who"><span>你問：${esc(q)}</span><button type="button" class="rm" data-rm aria-label="刪除這個回答" title="刪除這個回答">×</button></div>`;
  if (hit) {
    const k = hit[0], o = cur.F[k], lab = SC.FIELDS.find(x => x[0] === k)[1];
    d.innerHTML = `${who}<b>${esc(lab)}：</b>${esc(o.v)} <span class="bd c-${o.c}">${SC.CL[o.c]}</span>${o.q ? `<blockquote>${esc(o.q)}</blockquote>` : ''}`;
  } else {
    d.innerHTML = `${who}這題判斷不了，試試「退款」「取消期限」「第三方」等說法，或到網站版請 Claude 回答。`;
  }
  $('#answers').prepend(d); ansSync();
}
function ansSync() { const n = $('#answers').children.length; $('#ansBar').classList.toggle('hide', n < 2); $('#ansN').textContent = `${n} 個回答`; }
$('#answers').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { b.closest('.ans').remove(); ansSync(); } });
$('#ansClear').addEventListener('click', () => { $('#answers').innerHTML = ''; ansSync(); });
$('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
$('#qaForm').addEventListener('submit', e => { e.preventDefault(); ask($('#q').value); $('#q').value = ''; });

// ---------- 步驟與分頁 ----------
let step = 1;
function go(n) {
  if (!cur) n = 1;
  step = n;
  for (const k of [1, 2, 3]) $('#s' + k).classList.toggle('hide', k !== n);
  document.querySelectorAll('.steps button').forEach(b => {
    const k = +b.dataset.s;
    if (k === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    b.classList.toggle('done', k < n);
    b.disabled = k > 1 && !cur;
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function view(v) {
  for (const k of ['check', 'cmp', 'mine']) $('#v-' + k).classList.toggle('hide', k !== v);
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === v));
  window.scrollTo({ top: 0, behavior: 'instant' });
}
document.querySelector('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) view(b.dataset.v); });
document.querySelector('.steps').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b && !b.disabled) go(+b.dataset.s); });
document.querySelectorAll('.stepnav [data-to]').forEach(b => b.addEventListener('click', () => go(+b.dataset.to)));
const stick = () => { $('.steps').style.top = $('.top').offsetHeight + 'px'; };
new ResizeObserver(stick).observe($('.top'));


// ---------- 導覽（聚光燈逐步介紹；第一次打開自動跑，標頭「怎麼用」可重看） ----------
const TOUR = [
  { t: '.tabs', h: '三個分頁', p: '「檢查這一頁」分析你正在看的網頁；「比較」把兩個服務逐項並排；「我的訂閱」列出存過的服務和每月總花費。' },
  { s: 1, t: '.steps', h: '三步看懂這一頁', p: '看結果、問條款、設提醒。點步驟可以直接跳過去。' },
  { s: 1, t: '#label', need: 1, h: '這一頁的重點', p: '一句話結論、要注意的項目（圓圈裡是項目數），以及還有幾天可以決定要不要取消。往下捲是 11 項重點，點「原文」看條款句子。' },
  { s: 1, t: '#result .acts', need: 1, h: '加入比較、重新讀取', p: '在兩個服務的頁面各按一次「加入比較」，就會自動切到比較分頁。換了頁面沒更新時，按「重新讀取」。' },
  { s: 2, t: '#chips', need: 1, h: '用自己的話問條款', p: '點常見問題或直接打字，回答會附上條款原文。' },
  { s: 3, t: '#dates', need: 1, h: '算出最晚取消日', p: '下次扣款日、最晚取消日和建議取消日。可以下載行事曆檔、用 Google 日曆新增，或加入我的訂閱。' },
  { h: '網頁右下角的小標籤', p: '打開 Netflix、Spotify 等條款庫網站時，右下角會出現小標籤，列出要注意的項目數和一句結論，按「看完整分析」就會打開這個側邊欄；按 × 這個網站一週內不再顯示。', last: true },
];
let tourEls = null, tourBack = null;
const tourKey = e => { if (e.key === 'Escape') endTour(); };
function endTour() {
  if (!tourEls) return;
  tourEls.forEach(e => e.remove()); tourEls = null; document.removeEventListener('keydown', tourKey);
  store.set('tourSeen', 1);
  if (tourBack) { view(tourBack.v); if (tourBack.v === 'check') go(tourBack.s); }
  $('#help').focus({ preventScroll: true });
}
function startTour() {
  endTour();
  tourBack = { v: ['check', 'cmp', 'mine'].find(k => !$('#v-' + k).classList.contains('hide')), s: step };
  const steps = TOUR.filter(x => !x.need || cur);
  let i = 0;
  const veil = document.createElement('div'), hole = document.createElement('div'), box = document.createElement('div');
  veil.className = 'tour-veil'; hole.className = 'tour-hole'; box.className = 'tour-box';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'tourH'); box.tabIndex = -1;
  veil.onclick = () => endTour();
  tourEls = [veil, hole, box]; document.body.append(veil, hole, box); document.addEventListener('keydown', tourKey);
  const draw = () => {
    const st = steps[i];
    view('check'); if (st.s) go(st.s);
    box.innerHTML = `<span class="n">第 ${i + 1} 步，共 ${steps.length} 步</span><h3 id="tourH">${esc(st.h)}</h3><p>${esc(st.p)}</p><div class="tour-nav"><span class="dots" aria-hidden="true">${steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</span><button type="button" data-a="skip">略過</button>${i ? '<button type="button" data-a="prev">上一步</button>' : ''}<button type="button" class="pri" data-a="${st.last ? 'done' : 'next'}">${st.last ? '知道了' : '下一步'}</button></div>`;
    const el = st.t && document.querySelector(st.t), pad = 5, bh = box.offsetHeight + 24;
    if (el) {
      const top0 = $('.top').offsetHeight + $('.steps').offsetHeight + 8;
      let r = el.getBoundingClientRect();
      if (el.closest('main')) { window.scrollBy(0, r.top - top0); r = el.getBoundingClientRect(); }
      const up = r.top + r.height / 2 > innerHeight * 0.5;
      const h = up ? r.height : Math.min(r.height, innerHeight - bh - r.top - pad * 2);
      hole.className = 'tour-hole';
      Object.assign(hole.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: Math.max(h, 20) + pad * 2 + 'px' });
      box.classList.toggle('top', up);
    } else { hole.className = 'tour-hole none'; hole.removeAttribute('style'); box.classList.remove('top'); }
    box.focus({ preventScroll: true });
  };
  box.onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'skip' || a === 'done') endTour(); else if (a === 'prev') { i--; draw(); } else if (a === 'next') { i++; draw(); } };
  draw();
}
$('#help').addEventListener('click', startTour);
// ---------- 按鈕 ----------
$('#reload').addEventListener('click', refresh);
$('#pageBtn').addEventListener('click', () => analyzePage());
$('#libBtn').addEventListener('click', () => { hideMsg(); if (libA) show(libA, 'lib'); });
if (!DEV && FIXED_TAB) {
  chrome.tabs.onUpdated.addListener((id, info) => { if (id === FIXED_TAB && info.status === 'complete') refresh(); });
} else if (!DEV) {
  chrome.tabs.onActivated.addListener(refresh);
  chrome.tabs.onUpdated.addListener((id, info, tab) => { if (tab.active && info.status === 'complete') refresh(); });
}
const ready = refresh();
mineUI();
cmpOpts();
Promise.resolve(ready).catch(() => {}).then(() => store.get('tourSeen')).then(v => { if (!v) setTimeout(startTour, 400); });
}
