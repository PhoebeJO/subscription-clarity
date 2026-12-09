// 由 build_engine.py 從 ../index.html 自動產生，請勿直接修改。
var SC=(()=>{
const FP={faq:['訂閱 FAQ','https://www.foodpanda.com.tw/contents/subscription-faq'],terms:['pandapro 條款與細則','https://www.foodpanda.com.tw/contents/subscription-terms'],priv:['隱私權條款','https://www.foodpanda.com.tw/contents/privacy.htm'],cs:['foodpanda 客服說明','https://www.foodpanda.com.tw/contents/contact.htm']};
const PRESETS=[
 {id:'trial',name:'雲筆記 Pro',tag:'虛構範例',text:'方案名稱：雲筆記 Pro\n免費試用 14 天，試用期滿後每月收取 NT$159，並自動續訂。若要避免扣款，須於試用期結束前取消。\n取消方式：前往「設定 > 帳戶 > 管理訂閱」點選取消。\n已收取的費用恕不退款。\n我們不會將您的筆記用於訓練 AI 模型。'},
 {id:'pandapro',name:'foodpanda pandapro',tag:'官方條款節錄',text:'pandapro是訂閱制的服務方案，讓你每月在訂購餐點和生鮮雜貨時取得優惠。\n若你不欲續約，則需於方案到期日24小時前取消訂閱。\n如要取消訂閱，你必須前往你的帳戶，於「訂閱」下方點擊「我要取消續訂」。\n一旦取消訂閱，你仍可以繼續使用優惠內容，直到本期(月/半年度/年度)訂閱周期結束為止。\nfoodpanda蒐集您提供於本網站上的資料，包括您所訂購的餐點、生鮮雜貨及服務，且對您所完成的消費者心得作紀錄。',
  over:{price:{v:'官方 FAQ 未列固定費用，以 App 結帳畫面為準',c:'m',src:[FP.faq]},
   refund:{v:'首次訂閱或自動續約次日起 7 日內、未用過任何優惠可申請退費；逾期或已用優惠不退，取消不按比例退費',c:'o',src:[FP.terms]},
   ai:{v:'隱私權條款第 6 節提到機器學習用於風險判斷，但沒寫是否拿個資訓練模型',c:'i',src:[FP.priv]},
   third:{v:'可能提供給集團公司、付款及行銷合作方，以及 Google、LINE 等平台；外送時會向外送員揭露姓名、地址、電話',c:'o',src:[FP.priv]},
   retain:{v:'提到資料銷毀，但沒列出具體保存期限',c:'i',src:[FP.priv]},
   del:{v:'可到 App「客服中心」申請刪除；刪除帳號後，依法須保存的資料仍可能保留',c:'o',src:[FP.priv,FP.cs]}},
  srcs:[FP.faq,FP.terms,FP.priv]},
 {id:'gym',name:'動感健身 12 個月方案',tag:'虛構範例',text:'動感健身 12 個月會籍方案，每月月費新台幣 1,288 元，以信用卡每月自動扣款。\n合約期滿後將自動續約為月繳方案，如不續約，須於到期日 30 天前以書面通知本公司。\n合約期間提前解約者，須支付違約金 NT$3,000，已繳月費不予退還。\n會員之出入紀錄及體測資料將保存 2 年，並可能提供給合作之保險及營養品廠商作為行銷用途。\n會員得以書面請求刪除個人資料。'},
 {id:'stream',name:'影光串流 年繳方案',tag:'虛構範例',text:'影光串流年繳方案每年收取 NT$2,390，到期時自動續訂並以原付款方式扣款。\n請於續訂日前 7 天取消，可於網站「帳號 > 會員方案」中點選取消自動續訂。\n取消後不退還剩餘期間費用。\n您的觀看紀錄會用於個人化推薦，並可能用於訓練及改善我們的推薦模型。\n我們可能與廣告合作夥伴分享去識別化的使用資料。\n刪除帳號後，相關資料將於 180 天內刪除。'}
];
// 條款庫：2026-12-04 讀取官方頁面後整理（摘要為改寫，引用僅取短句）
const S={nfP:['Netflix 方案及價格','https://help.netflix.com/zh-tw/node/24926'],nfT:['Netflix 使用條款','https://help.netflix.com/legal/termsofuse'],nfV:['Netflix 隱私權聲明','https://help.netflix.com/legal/privacy'],
 dpP:['Disney+ 方案頁','https://www.disneyplus.com/zh-tw'],dpT:['Disney+ 訂閱協議（台灣）','https://www.disneyplus.com/zh-tw/legal/subscriber-agreement'],dpV:['Disney+ 隱私權政策','https://www.disneyplus.com/zh-tw/legal/subscriber-agreement'],
 spP:['Spotify Premium 方案','https://www.spotify.com/tw/premium/'],spT:['Spotify 使用條款','https://www.spotify.com/tw/legal/end-user-agreement/'],spV:['Spotify 隱私權政策','https://www.spotify.com/tw/legal/privacy-policy/'],
 ytP:['YouTube Premium 方案','https://www.youtube.com/premium'],ytT:['YouTube 付費服務條款','https://www.youtube.com/t/terms_paidservice'],ytV:['Google 隱私權政策','https://policies.google.com/privacy?hl=zh-TW'],
 kkP:['KKBOX 付費中心','https://ssl.kkbox.com/tw/billing/index.php'],kkT:['KKBOX 服務條款','https://www.kkbox.com/about/tw/zh-tw/terms'],kkV:['KKBOX 隱私權政策','https://www.kkbox.com/about/tw/zh-tw/privacy']};
const O=(v,src,q,c='o')=>({v,c,src:[src],q});
const LIB=[
 {id:'netflix',name:'Netflix 標準方案',cat:'影音',X:{dl:'每月收費日前',price:380,cycle:'m',hours:24,renew:1,noRefund:1,ai:.3,third:1,retain:1},F:{
  trial:O('官方說明頁沒有提到免費試用',S.nfP,'','m'),
  price:O('NT$380／月（基本 290、高級 460；額外成員每位 +100）',S.nfP,'標準：每月新台幣 380 元'),
  renew:O('會自動續訂，每月在註冊日收費，直到你取消',S.nfT,'訂閱會一直延續直到終止為止'),
  deadline:O('在收費日之前取消（沒寫要提前幾小時）',S.nfT,'除非您在收費日期前取消訂閱'),
  cancel:O('到「帳戶」頁面依指示取消；若用第三方付款，要到該第三方取消',S.nfT,'請前往「帳戶」頁面並按照指示操作'),
  refund:O('付款不退還，不足月或沒看的部分也不退款、不抵用',S.nfT,'付款不可退還'),
  collect:O('會收集帳戶、購買、觀看使用、裝置與廣告相關資訊',S.nfV),
  ai:O('隱私權聲明沒提到 AI 或模型訓練',S.nfV,'','m'),
  third:O('可能分享給 Netflix 集團、合作夥伴、行銷服務商與廣告公司；聲明不會把你看過的節目分享出去',S.nfV,'我們可能會將某些個人資訊揭露給廣告公司'),
  retain:O('在達成用途所需的期間內保留，沒寫具體期限',S.nfV,'在達成以下目的之所需期間內保留個人資訊','i'),
  del:O('可要求存取、更正或刪除個人資訊',S.nfV,'要求我們刪除所持有關於您的個人資訊')}},
 {id:'disney',name:'Disney+ 標準方案（月繳）',cat:'影音',X:{dl:'當期結束前',price:285,cycle:'m',hours:24,renew:1,noRefund:1,ai:.3,third:.5,retain:1},F:{
  trial:O('不保證提供；若有試用，結束後立即收費，而且不會另外通知試用要結束',S.dpT,'台端不會收到另一則通知'),
  price:O('NT$285／月（高級 335；年繳 2,790／3,280）',S.dpP,'NT$285 | 每月'),
  renew:O('訂閱期滿會自動續訂',S.dpT,'將會於公布之訂閱期間結束時自動續訂'),
  deadline:O('當期訂閱期間或試用結束前取消',S.dpT,'於當期訂閱期間或免費試用或促銷方案結束前'),
  cancel:O('到 disneyplus.com/account/cancel-subscription 點「全部取消」；App 商店訂閱要到該商店取消',S.dpT,'點選「全部取消」'),
  refund:O('已開始的計費期間不退費、不抵免；登入服務後就沒有法定解除權',S.dpT,'本公司不予退費或提供抵免'),
  collect:O('會收集帳戶、付款與使用資料；經同意可把付款資訊分享給迪士尼集團',S.dpT),
  ai:O('隱私權政策沒寫是否拿使用者資料訓練 AI',S.dpV,'','m'),
  third:O('原則上不分享給迪士尼集團以外，但有例外，例如投放廣告時可能分享有限的識別資訊',S.dpV,'可能會與第三方分享關於您的有限個人資訊'),
  retain:O('保留到達成政策所述目的為止，沒寫具體期限',S.dpV,'','i'),
  del:O('可透過資料主體權利入口，或寄信給台灣個資窗口要求刪除',S.dpV,'就個資請求查看或更正或刪除')}},
 {id:'spotify',name:'Spotify Premium Individual',cat:'音樂',X:{dl:'試用或當期結束前',price:168,cycle:'m',trialDays:90,hours:24,renew:1,noRefund:.6,ai:1,third:1,retain:0},F:{
  trial:O('沒試用過的人前 3 個月 $0（優惠至 2026/12/31），之後每月 $168',S.spP,'前 3 個月只要 $0，之後每月 $168'),
  price:O('NT$168／月（學生 88；其他多人方案 228、298）',S.spP,'後續每月只要 $168'),
  renew:O('持續生效到你取消，每個收費期第一天扣款',S.spT,'付費訂用會持續生效至取消為止'),
  deadline:O('下個收費期開始前取消；試用者要在試用結束前取消',S.spT,'如果您在試用結束前未取消付費訂用'),
  cancel:O('登入後在「帳戶」頁面依提示取消，期滿降為免費版',S.spT,'遵循「帳戶」頁面上的提示進行'),
  refund:O('不退部分期間；沒有試用的購買在 14 天內可退出（須付已使用的費用）',S.spT,'我們不提供訂用期間任何部分的退款'),
  collect:O('會收集帳戶、串流播放、搜尋等使用資料',S.spV),
  ai:O('會用於開發及訓練演算法和機器學習模型',S.spV,'包括開發及訓練演算法和機器學習模型'),
  third:O('可能與廣告、行銷、付款等合作夥伴分享特定資料',S.spV,'必要時與合作夥伴分享特定使用者資料'),
  retain:O('多數資料保留到帳戶刪除為止；搜尋輸入 90 天後刪除',S.spV,'會在 90 天後刪除'),
  del:O('可依支援頁面步驟申請刪除帳戶，或聯絡 Spotify 要求刪除特定資料',S.spV,'您有權利要求我們刪除特定個人資料')}},
 {id:'youtube',name:'YouTube Premium 個人方案',cat:'影音',X:{dl:'試用或帳單週期結束前',price:199,cycle:'m',trialDays:30,hours:24,renew:1,noRefund:.8,ai:.5,third:.3,retain:.5},F:{
  trial:O('首次訂閱通常可免費試用 1 個月，結束前 7 天會提醒；試用結束後自動收費',S.ytT,'試用期結束時，系統將自動依訂閱價格收取費用'),
  price:O('每月 $199（台灣頁面；Lite 119、學生 119、雙人 299、家庭 479）',S.ytP,'每月 $199.00'),
  renew:O('每個帳單週期首日自動扣款，直到你取消',S.ytT,'在該方案的每個帳單週期首日收費'),
  deadline:O('當前帳單週期結束前取消；試用要在結束前取消',S.ytT,'您必須於試用期結束前取消訂閱'),
  cancel:O('可隨時取消、週期結束時生效；條款沒寫取消入口在哪裡',S.ytT,'可以隨時取消訂閱 Premium 服務','i'),
  refund:O('剩餘天數不退款、不抵免；部分地區聯絡支援立即取消才可能退款',S.ytT,'剩餘時間恕不提供退款或抵免額'),
  collect:O('依 Google 隱私權政策收集觀看紀錄、搜尋紀錄等',S.ytV),
  ai:O('政策寫明會用網路公開資訊訓練 Google AI 模型；是否用你的帳戶資料訓練沒寫清楚',S.ytV,'用於訓練 Google 的 AI 模型','i'),
  third:O('除非你同意等特定情況，不與 Google 以外分享個人資訊；不提供姓名或 email 給廣告客戶',S.ytV,'不會與廣告客戶分享您的個人識別資訊'),
  retain:O('依資料類型不同，可手動或設定自動刪除；刪除後備份可能還會留一段時間',S.ytV,'','i'),
  del:O('可刪除特定內容、活動紀錄或整個 Google 帳戶',S.ytV,'刪除整個 Google 帳戶')}},
 {id:'kkbox',name:'KKBOX 個人月租方案',cat:'音樂',X:{dl:'下次扣款日前（建議提早幾天）',price:159,cycle:'m',hours:72,renew:1,noRefund:1,ai:.3,third:1,retain:.5},F:{
  trial:O('個人月租方案頁沒有提供免費試用',S.kkP,'','m'),
  price:O('NT$159／月（個人年優惠 1,800／365 天；3 人家庭 229、6 人家庭 260）',S.kkP,'個人月租方案 $159 /月租'),
  renew:O('信用卡自動扣款，直到你終止授權',S.kkT,'自您指定之信用卡帳戶扣款'),
  deadline:O('終止授權要等到「下次扣款日」才生效，沒寫要提前多久；建議提早幾天',S.kkT,'授權之終止將自次個扣款日生效','i'),
  cancel:O('要用電話、電子郵件或「KKBOX 線上客服快易通」通知客服終止扣款',S.kkT,'以電話、電子郵件或透過「KKBOX 線上客服快易通」通知'),
  refund:O('一經扣款即算完成服務，不適用 7 天解除權',S.kkT,'不適用消費者保護法第十九條'),
  collect:O('會收集 email、姓名、性別、生日、電話、地址、職業與喜歡的音樂類型',S.kkV),
  ai:O('隱私權政策沒提到 AI 訓練',S.kkV,'','m'),
  third:O('經你同意，可把推薦結果、受眾標籤等提供給關係企業或合作夥伴做精準行銷',S.kkV,'提供必要資料…予關係企業或第三方合作夥伴'),
  retain:O('當會員期間都會保存；退會後多久刪除沒寫',S.kkV,'於您為KKBOX服務會員的期間內'),
  del:O('可要求停止利用或刪除，但刪除後就不能再使用服務',S.kkV,'您本人可要求停止利用或刪除')}}
];
for(const l of LIB){l.tag='條款庫・2026/12/4 讀取';l.srcs=[...new Map(Object.values(l.F).flatMap(f=>f.src||[]).map(s=>[s[1]+s[0],s])).values()];
  l.text=`${l.name}（條款庫整理，非條款全文）\n`+Object.entries(l.F).map(([k,f])=>`${({trial:'免費試用',price:'收費金額',renew:'自動續訂',deadline:'取消期限',cancel:'取消方式',refund:'退款',collect:'個資蒐集',ai:'AI 訓練',third:'第三方分享',retain:'保存多久',del:'申請刪除'})[k]}：${f.v}${f.q?`（原文：「${f.q}」）`:''}`).join('\n')}
const FIELDS=[['trial','免費試用',1],['price','收費金額',1],['renew','自動續訂',1],['deadline','取消期限',1],['cancel','取消方式',1],['refund','退款',1],['collect','個資蒐集',2],['ai','AI 訓練',2],['third','第三方分享',2],['retain','保存多久',2],['del','申請刪除',2]];
const CL={e:'條款明寫',i:'推測，需確認',m:'未提及',o:'官方來源補充'};

function sents(t){return t.replace(/\r/g,'').split(/\n|(?<=[。！？!?；;])/).map(s=>s.trim()).filter(Boolean)}
function analyze(text,name){
  const ss=sents(text),f=(re)=>ss.find(s=>re.test(s)),F={},X={};
  // 從整頁挑「最像」的一句：先過濾（must／not／最短長度），再依加分規則取分數最高的，同分取最前面
  const pick=(must,o={})=>{let b=null,bs=-1e9;for(const s of ss){if(s.length<(o.min??8)||!must.test(s)||(o.not&&o.not.test(s)))continue;let sc=0;for(const[re,w]of o.pre||[])if(re.test(s))sc+=w;if(sc>bs){b=s;bs=sc}}return b};
  const E=(v,q)=>({v,c:'e',q}),I=(v,q)=>({v,c:'i',q}),M=v=>({v,c:'m'});
  let s,m;
  // trial
  s=pick(/試用/,{min:4,not:/(試用版|試聽|試吃)/,pre:[[/\d+\s*(天|日|週|周|個月)/,3],[/免費/,1],[/(取消|收費|扣款)/,1]]});
  if(s&&/(無|不提供|沒有)(免費)?試用/.test(s))F.trial=E('沒有試用',s);
  else if(s&&(m=s.match(/(\d+)\s*(天|日|週|周|個月)/))){const k={'天':1,'日':1,'週':7,'周':7,'個月':30}[m[2]];X.trialDays=+m[1]*k;F.trial=E(`${m[1]} ${m[2]}`,s)}
  else if(s)F.trial=I('有試用，但沒寫幾天',s);
  else F.trial=M('條款沒提到試用');
  // price：跳過 $0（試用優惠價），一句有好幾個金額時取第一個不是 0 的
  const pre=/(NT\$|NTD|新台幣|新臺幣|US\$|＄|\$)\s*([\d,]+(?:\.\d+)?)|([\d,]+)\s*元/g;
  const amts=x=>[...x.matchAll(pre)].map(m=>({n:+(m[2]||m[3]).replace(/,/g,''),i:m.index,e:m.index+m[0].length})).filter(a=>a.n>0);
  s=pick(/(NT\$|NTD|新台幣|新臺幣|US\$|＄|\$|\d\s*元)/,{min:4,not:/(違約|手續費|罰|賠償|上限|以下|折抵|購物金|點數|仲裁|和解|判決|爭議|責任|損害)/,pre:[[/(每月|月費|月繳|每個月|\/\s*月|／月|每年|年費|年繳|\/\s*年|／年|每季|每週)/,3],[/(收取|費用|訂閱|扣款|價格|售價|方案)/,2],[/(平均|約|起)/,-1]]});
  if(s&&(!amts(s).length||!/(每月|月費|月繳|每個月|\/\s*月|／月|每年|年費|年繳|\/\s*年|／年|每季|每週|訂閱|訂用|方案|會員|Premium|費用|價格|售價|收費|扣款|首月|次月)/i.test(s)))s=null;
  if(s){const a0=amts(s)[0],amt=a0.n,w=s.slice(Math.max(0,a0.i-10),a0.e+12);const cy=/(每年|年費|年繳|\/\s*年|／年|一年|365\s*天)/.test(w)?'y':/(每季|季繳)/.test(w)?'q':/(每週|每周)/.test(w)?'w':/(每月|月費|月繳|每個月|\/\s*月|／月|30\s*天)/.test(w)?'m':/(每年|年費|年繳)/.test(s)?'y':/(每月|月費|月繳|每個月)/.test(s)?'m':'';X.price=amt;X.cycle=cy||'m';F.price=cy?E(`NT$${amt.toLocaleString()}／${CY[cy]}`,s):I(`NT$${amt.toLocaleString()}（沒寫週期，先當每月）`,s)}
  else F.price=M('條款沒寫金額，以結帳畫面為準');
  // renew
  s=pick(/自動(續訂|續約|續費|扣款|更新|延長|收費|轉為|轉成|升級為)|(續訂|續約|延長|計費).{0,6}自動/,{pre:[[/(取消|終止)/,1],[/(訂閱|會員|方案)/,1]]});
  if(s&&/(不會|不)自動(續|扣)/.test(s))F.renew=E('不會自動續訂',s);
  else if(s){F.renew=E('會自動續訂，沒取消就扣款',s);X.renew=1}
  else if((s=pick(/(續約|續訂|續費)/))){F.renew=I('可能會續訂：提到續約，但沒寫「自動」',s);X.renew=.6}
  else F.renew=M('條款沒寫是否續訂');
  // deadline：只算「你要取消」的期限，不算「我們會提前通知你漲價」
  const dre=/(\d+)\s*(小時|天|日)\s*(以)?前|前\s*(\d+)\s*(小時|天|日)(?!\s*內)/;
  const cact=/(取消|解約|退訂|終止|不續約|不續訂|通知本公司|通知我們|書面通知)/;
  s=pick(dre,{not:/((變更|調整|修改|漲價|價格).{0,25}通知|通知您|告知您|提醒您|寄送)/,pre:[[cact,3]]});
  if(s&&!cact.test(s))s=null;
  if(s){m=s.match(dre);const n=m[1]||m[4],u=m[2]||m[5];X.hours=+n*(u==='小時'?1:24);const at=/(試用)/.test(s)?'試用結束':/(到期|期滿)/.test(s)?'到期':/(續訂|續約|扣款|計費|帳單)/.test(s)?'續訂日':'到期';F.deadline=E(`${at}前 ${n} ${u}`,s)}
  else if((s=f(/試用.{0,6}(結束|屆滿|期滿|到期).{0,4}前.{0,10}取消|取消.{0,10}試用.{0,6}(結束|屆滿|期滿|到期)(之)?前/))){X.hours=24;F.deadline=E('試用期結束前（建議至少提前 1 天）',s)}
  else if((s=f(/(到期|續訂|續約|下一?(個)?(計費|帳單|扣款|付款)(週期|日|期)).{0,10}(前|之前).{0,12}取消|取消.{0,20}(下一?(個)?(計費|帳單|扣款|付款)(週期|日|期)|到期)(日)?(前|之前)/))){X.hours=24;F.deadline=I('續訂日（下次扣款）前，但沒寫要提前多久',s)}
  else F.deadline=M('條款沒寫取消期限');
  // cancel：要是「取消訂閱／會員／付費」，不是取消訊息、取消優惠或我們終止你的帳號
  const cobj=/(取消|退訂|終止|解約).{0,10}(訂閱|訂用|會員|方案|付費|服務|試用|自動續|續訂|定期)|(訂閱|訂用|會員資格|方案|付費服務).{0,12}(取消|退訂|終止|解約)/;
  const cwhere=/(前往|點(擊|選)|按一下|設定|帳戶|帳號|頁面|App|應用程式|網站|客服|>|＞|→|書面|臨櫃|來電|email|信箱|付費中心|會員中心)/i;
  s=pick(cobj,{not:/((我們|本公司|Google|Spotify|Netflix|KKBOX|Disney).{0,6}(取消|終止)您的|不同意|訊息|電子報|郵件|簡訊|推播|行銷|優惠資格|取消優惠|虛擬商品|我們保留|本公司保留|有權|得終止您|暫停您的帳戶|停權)/,pre:[[cwhere,3],[/(隨時|可以|得)/,1]]});
  if(s&&cwhere.test(s))F.cancel=E(s.replace(/^(取消方式[:：])/,'').slice(0,70),s);
  else if(s)F.cancel=I('有提到可以取消，但沒寫去哪裡取消',s);
  else F.cancel=M('條款沒寫去哪裡取消');
  // refund
  s=pick(/(退款|退費|退還|退錢|不予退|恕不退)/,{not:/(退貨|退換)/,pre:[[/(訂閱|會員|付費|費用|方案)/,2],[/(不(予)?退|恕不|無法退|概不|不按比例|不會退|不退還|\d+\s*(日|天)內)/,2]]});
  if(s&&(m=s.match(/(\d+)\s*(日|天)內/))&&!/不(予)?退/.test(s))F.refund=E(`${m[1]} 天內可申請退款`,s);
  else if(s&&/(不(予)?退|恕不|無法退|概不|不按比例|不會退|不退還)/.test(s)){F.refund=E('不退款，或只在特定條件下退',s);X.noRefund=1}
  else if(s)F.refund=I('有退款規定，細節請看原文',s);
  else{F.refund=M('條款沒寫退款規則');X.noRefund=.5}
  // collect
  s=pick(/(蒐集|收集|紀錄|記錄|觀看紀錄|出入紀錄|體測|使用資料)/,{min:10,not:/(不得|禁止|機器人|爬蟲|網路蜘蛛|robot|spider)/i,pre:[[/(個人|資料|資訊|個資)/,2]]});
  F.collect=s?E('會蒐集或記錄使用者資料',s):M('條款沒寫蒐集哪些資料');
  // ai：只有「拿使用者的資料／內容去訓練」才算會訓練；禁止使用者拿服務內容去訓練 AI 的條款不算
  const udata=/(您的|你的|使用者|用戶|會員|個人).{0,6}(資料|資訊|內容|個資|輸入|對話|紀錄|記錄|筆記|使用情形)|(資料|資訊|個資|內容|紀錄|記錄).{0,10}(用於|用來|拿來|作為).{0,10}(訓練|開發)/;
  const ban=/(不得|禁止|您同意不|不可|嚴禁|未經.{0,10}同意)/;
  s=pick(/(訓練|機器學習|人工智慧|\bAI\b|生成式|模型)/i,{not:/(員工|教育訓練|職業訓練|模型車)/,pre:[[/訓練/,2],[udata,3]]});
  if(s&&/(不會|絕不|並未|沒有|不).{0,12}(用於|用來|拿來)?.{0,6}(訓練|AI|模型)/i.test(s)&&!ban.test(s))F.ai=E('明確表示不會用於 AI 訓練',s);
  else if(s&&/訓練/.test(s)&&udata.test(s)&&!ban.test(s)){F.ai=E('會用於 AI／模型訓練',s);X.ai=1}
  else if(s){F.ai=I('提到 AI、機器學習或模型，是否拿你的資料訓練不清楚',s);X.ai=.5}
  else{F.ai=M('條款沒提到 AI 訓練');X.ai=.3}
  // third：要同時講到「別家公司」和「資料」
  const tp=/(第三方|合作夥伴|合作廠商|合作之|關係企業|其他公司|廣告商|廣告主|服務供應商|服務提供者|委外)/,dat=/(資料|資訊|個資)/;
  const give=/(提供(?!者)|分享|揭露|出售|販售|移轉|傳輸|共享|委託|交付|轉交)/;
  s=pick(tp,{min:10,not:/((您|使用者|會員|付款人)\S{0,15}(應|不得)|妥善保管)/,pre:[[dat,3],[give,2],[/(提供|分享|揭露|出售|移轉|傳輸|共享)(?!者).{0,12}(第三方|合作夥伴|關係企業|其他公司|廣告)/,3],[/(向我們提供|提供我們|提供給我們|收到.{0,12}提供)/,-4]]});
  if(s&&!(dat.test(s)&&give.test(s)))s=null;
  if(s&&/(不(會)?(提供|分享|揭露|出售)|不會.{0,6}(出售|販售))/.test(s)&&!/(除非|但|除外)/.test(s))F.third=E('表示不會分享給第三方',s);
  else if(s){F.third=E('可能分享給其他公司',s);X.third=1}
  else{F.third=M('條款沒提到第三方分享');X.third=.3}
  // retain
  s=pick(/(保存|保留|留存|於\s*\d+\s*(天|日|年|個月)內刪除)/,{not:/(保留.{0,15}權利|保留取消|保留變更|保留修改|保留.{0,4}所有權)/,pre:[[/(資料|資訊|個資|紀錄)/,2],[/\d+\s*(年|個月|天|日)/,2]]});
  if(s&&!/(資料|資訊|個資|紀錄|記錄)/.test(s))s=null;
  if(s&&(m=s.match(/(\d+)\s*(年|個月|天|日)/)))F.retain=E(`${m[1]} ${m[2]}`,s);
  else if(s){F.retain=I('有提到保存，但沒寫多久',s);X.retain=1}
  else{F.retain=M('條款沒寫保存期限');X.retain=1}
  // delete
  s=pick(/(刪除|刪掉|移除).{0,12}(帳號|帳戶|資料|個資)|(請求|申請|要求).{0,10}(刪除|停止)|(帳號|帳戶).{0,6}刪除/,{not:/虛擬商品/,pre:[[/(個人|資料|個資)/,2],[/(請求|申請|要求|權利)/,1]]});
  if(s&&/(仍|可能).{0,6}保留/.test(s))F.del=I('可申請刪除，但部分資料仍可能保留',s);
  else if(s)F.del=E('可以申請刪除或帳號刪除後會刪',s);
  else{F.del=M('條款沒寫怎麼刪除個資');X.del=1}
  return{name,text,F,X};
}
const CY={m:'月',q:'季',y:'年',w:'週'},PERM={m:1,q:1/3,y:1/12,w:52/12};
// 要注意的項目：只列條款明寫的不利規定，或該寫卻沒寫的扣款／取消資訊（不加權、不打總分）
function watch(a){const F=a.F,X=a.X||{},w=[];
  const renew=X.renew!=null?X.renew>=.6:(F.renew.c!=='m'&&!F.renew.v.startsWith('不'));
  if(renew)w.push(X.trialDays?`試用 ${X.trialDays} 天後自動扣款`:'會自動續訂');
  if(F.refund.c==='m')w.push('沒寫退款規則');else if((X.noRefund??0)>=.8)w.push('扣款後通常不退');
  if(F.deadline.c==='m')w.push('沒寫取消期限');else if((X.hours||0)>=72)w.push(`要提前 ${Math.round(X.hours/24)} 天取消`);
  if(F.cancel.c==='m')w.push('沒寫怎麼取消');
  if((X.ai??0)>=1)w.push('會拿資料訓練 AI');
  if((X.third??0)>=1)w.push('個資可能給其他公司');
  return w}
function risk(a){return watch(a).length}
function level(n){return[n>=4?'hi':n>=2?'mid':'lo','項要注意']}
function verdict(a){const{F,X}=a,p=[];
  if(X.trialDays)p.push(`試用 ${X.trialDays} 天後`+(X.price?`開始扣 NT$${X.price.toLocaleString()}／${CY[X.cycle]}`:'開始收費'));
  else if(X.price)p.push(`每${CY[X.cycle]} NT$${X.price.toLocaleString()}`);
  if(X.renew===1)p.push('會自動續訂');
  if(X.dl)p.push(`要在${X.dl}取消`);
  else if(F.deadline.c==='i')p.push('要在到期前取消（沒寫要提前多久）');
  else if(F.deadline.c!=='m')p.push(`要在${F.deadline.v.replace(/（.*）/,'')}取消`);else p.push('條款沒寫取消期限，要自己問清楚');
  if(X.noRefund===1)p.push('扣了通常拿不回來');
  if(X.ai===1)p.push('資料會拿去訓練模型');
  return p.join('，')+'。'}

const INT=[['refund',/(退款|退費|退錢|拿回|拿得回|還錢|退還|按比例|要回)/],['deadline',/(何時|什麼時候|多久前|期限|截止|來得及|最晚|幾天前|幾小時前|不被扣|不會被扣|不被收費|避免扣款)/],['cancel',/(哪裡取消|怎麼取消|如何取消|取消方式|在哪|退訂|解約|怎麼停|取消入口)/],['price',/(多少|價格|費用|月費|年費|收費|要付|貴|錢)/],['trial',/(試用|免費)/],['renew',/(自動|續訂|續約|續費)/],['ai',/(AI|ＡＩ|訓練|模型|機器學習|人工智慧)/i],['third',/(第三方|分享|給別人|外送員|合作|廣告|揭露|看到我|賣給|提供給)/],['retain',/(保存|保留|留存|存多久)/],['del',/(刪除|刪掉|刪帳|移除)/],['collect',/(蒐集|收集|哪些資料|個資)/]];
const QUICK=['何時取消才不會被收費？','訂閱要付多少？','到哪裡取消？','現在取消可以拿回錢嗎？','會用於 AI 訓練嗎？','會分享給第三方嗎？','資料保存多久？','怎麼申請刪除個資？'];
return{LIB,PRESETS,FIELDS,CL,CY,PERM,INT,QUICK,analyze,watch,risk,level,verdict};
})();
