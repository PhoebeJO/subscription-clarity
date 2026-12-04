// 網址 → 條款庫項目。lib: 對應 engine.js 的 LIB id；preset: 對應 PRESETS id。
var SITES = [
  { re: /(^|\.)netflix\.com$/, lib: 'netflix' },
  { re: /(^|\.)disneyplus\.com$/, lib: 'disney' },
  { re: /(^|\.)spotify\.com$/, lib: 'spotify' },
  { re: /^www\.youtube\.com$/, lib: 'youtube', path: /^\/(premium|paid_memberships|t\/terms_paidservice)/ },
  { re: /(^|\.)kkbox\.com$/, lib: 'kkbox' },
  { re: /(^|\.)foodpanda\.com\.tw$/, preset: 'pandapro' }
];

function scMatch(url) {
  let u;
  try { u = new URL(url); } catch (e) { return null; }
  const s = SITES.find(x => x.re.test(u.hostname) && (!x.path || x.path.test(u.pathname)));
  return s ? { ...s, host: u.hostname } : null;
}

// 回傳某網址的分析結果（條款庫或示範），沒有就回傳 null
function scLibAnalysis(url) {
  const m = scMatch(url);
  if (!m) return null;
  if (m.lib) {
    const l = SC.LIB.find(x => x.id === m.lib);
    const a = { name: l.name, text: l.text, F: JSON.parse(JSON.stringify(l.F)), X: { ...l.X }, tag: l.tag, srcs: l.srcs, lib: true };
    a.risk = SC.risk(a);
    return a;
  }
  const p = SC.PRESETS.find(x => x.id === m.preset);
  const a = SC.analyze(p.text, p.name);
  if (p.over) for (const k in p.over) a.F[k] = p.over[k];
  a.X.noRefund = .6; a.X.third = 1;
  a.tag = '官方條款節錄'; a.srcs = p.srcs; a.lib = true;
  a.risk = SC.risk(a);
  return a;
}
