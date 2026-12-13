/* =========================================================
   岩戸ログ サイトの仕組み（メニュー・フッター・記事一覧の自動表示）
   ---------------------------------------------------------
   ふだん書きかえるのは articles.js だけで大丈夫です。
   新しいテーマのページを足すときだけ、下の THEMES に1行足します。
   ========================================================= */

/* ---------- 6つの棚 ---------- */
const SHELVES = [
  { id:"shinwa",  num:"一", name:"神話を開く",   en:"OPEN THE MYTH",        page:"tana-shinwa.html",  color:"#e08a2a", ph:"ph-gold",
    desc:"岩戸が開く物語そのもの。天の岩戸、国譲り、そして世界中に残る岩戸の話。" },
  { id:"kami",    num:"二", name:"隠された神",   en:"HIDDEN GODS",          page:"tana-kami.html",    color:"#3a8fb5", ph:"ph-sea",
    desc:"名前を消され、姿を変えられ、記紀に載らなかった神々。" },
  { id:"rekishi", num:"三", name:"消された歴史", en:"ERASED HISTORY",       page:"tana-rekishi.html", color:"#a0403a", ph:"ph-peach",
    desc:"誰が書き、何を消したのか。空白の八代と、名前を変えられた人たち。" },
  { id:"tami",    num:"四", name:"まつろわぬ民", en:"UNYIELDING PEOPLES",   page:"tana-tami.html",    color:"#2f9a7e", ph:"ph-forest",
    desc:"従わされ、物語の外に置かれた海の民と隼人。" },
  { id:"onryo",   num:"五", name:"封じられた魂", en:"SEALED SPIRITS",       page:"tana-onryo.html",   color:"#7d5bd0", ph:"ph-world",
    desc:"怨霊として恐れられ、やがて神としてまつられた人たち。" },
  { id:"tochi",   num:"六", name:"揺れる土地から", en:"FROM THE SHAKING LAND", page:"tana-tochi.html", color:"#2f4d6b", ph:"ph-quake",
    desc:"揺れた地から、神話を探る。地震ログと、千葉という場所。" },
];

/* ---------- テーマ（タグ）一覧 ----------
   tag   … articles.js の tags に書く名前
   shelf … どの棚に入るか
   page  … テーマのページ（#以下はページの中の場所）
   feature:true … トップの「特集」に大きく出す
   sub:true     … 棚のカードには出さない（千葉の中のテーマなど）
*/
const THEMES = [
  { tag:"天の岩戸",       shelf:"shinwa",  page:"iwato-biraki.html",        img:"card-iwato",      title:"天の岩戸開きとは何か", desc:"登場人物と物語の流れ。" },
  { tag:"国譲り",         shelf:"shinwa",  page:"kuniyuzuri.html",          img:"card-kuniyuzuri", title:"国譲り神話とは何か", desc:"出雲の国は、どのように「譲られた」のか。" },
  { tag:"世界の岩戸",     shelf:"shinwa",  page:"iwato-biraki.html#world",  img:"card-world-iwato", title:"世界中にある天の岩戸", desc:"隠れた太陽が戻る話は、世界中にある。" },
  { tag:"海外の岩戸",     shelf:"shinwa",  page:"kaigai-iwato.html",        img:"card-kaigai",     title:"海の向こうの岩戸ログ", desc:"御宿から帆船に乗って、メキシコ、南米、スペインへ。" },
  { tag:"サグラダファミリア", shelf:"shinwa", page:"kaigai-iwato.html#sagrada", sub:true },
  { tag:"コリマ",         shelf:"shinwa",  page:"kaigai-iwato.html#colima",  sub:true },
  { tag:"スペインの植民地", shelf:"shinwa", page:"kaigai-iwato.html#spain",  sub:true },
  { tag:"海外の地震",     shelf:"shinwa",  page:"kaigai-iwato.html#quake",   sub:true },
  { tag:"遺跡",           shelf:"shinwa",  page:"kaigai-iwato.html#iseki",   sub:true },

  { tag:"ツクヨミ",       shelf:"kami",    page:"tsukuyomi.html",           img:"card-tsukuyomi",  title:"最大の謎、ツクヨミ", desc:"三貴子の一柱なのに、なぜほとんど語られないのか。", feature:true },
  { tag:"伊勢の天照",     shelf:"kami",    page:"ise-amaterasu.html",       img:"card-ise",        title:"伊勢の天照大神は、本当は誰なのか", desc:"本当の天照は男神で、妻の瀬織津姫がなりかわったのではないか。", feature:true },
  { tag:"記紀に載らない神", shelf:"kami",  page:"kiki-ni-noranai-kami.html", img:"card-kakurekami", title:"記紀に載らない神様一覧", desc:"古事記にも日本書紀にも出てこない神々の名前を集める。" },
  { tag:"神示の岩戸",     shelf:"kami",    page:"shinji-iwato.html",        img:"card-shinji",     title:"神示の岩戸 ― 艮の金神と日月神示", desc:"押し込められた国常立尊と、五度の岩戸閉め。" },
  { tag:"艮の金神",       shelf:"kami",    page:"shinji-iwato.html#ushitora", sub:true },
  { tag:"日月神示",       shelf:"kami",    page:"shinji-iwato.html#hitsuki",  sub:true },
  { tag:"香香背男",       shelf:"kami",    page:"kagaseo.html",             img:"card-kagaseo",    title:"星の神、香香背男", desc:"鹿島・香取の神でも従わせられなかった、ただ一柱の神。" },
  { tag:"天津甕星",       shelf:"kami",    page:"kagaseo.html",             sub:true },
  { tag:"坤の金神",       shelf:"kami",    page:"hitsujisaru.html",         img:"card-hitsujisaru", title:"坤の金神とは？", desc:"艮の金神の妻神は、南西のどこに押し込められたのか。雲仙普賢岳と、九州の揺れ。" },
  { tag:"上書きされた神々", shelf:"kami",  page:"uwagaki-kamigami.html",    img:"card-uwagaki",    title:"世界中の上書きされた神々", desc:"新しい信仰の下に隠された、世界の女神たち。" },

  { tag:"記紀の編纂",     shelf:"rekishi", page:"kiki-hensan.html",         img:"card-kiki",       title:"記紀は誰が書き、何を消したのか", desc:"誰が書き、どの神々を、どのように消したのか。", feature:true },
  { tag:"欠史八代",       shelf:"rekishi", page:"kesshi-hachidai.html",     img:"card-kesshi",     title:"欠史八代とは何か", desc:"系譜だけが残り、物語が消えた八人の天皇。" },
  { tag:"蘇我",           shelf:"rekishi", page:"soga.html",                img:"card-soga",       title:"蘇我 ― 名前を変えられた人たち", desc:"馬子、蝦夷、入鹿。その名前は本当の名前だったのか。" },

  { tag:"海の民",         shelf:"tami",    page:"matsurowanu-tami.html#umi",    img:"card-umi",     title:"海の民", desc:"海を渡り、潮とともに生きた人々。" },
  { tag:"隼人",           shelf:"tami",    page:"matsurowanu-tami.html#hayato", img:"card-hayato",  title:"隼人", desc:"南九州の人々は、なぜ「海幸彦の子孫」とされたのか。" },

  { tag:"崇徳天皇",       shelf:"onryo",   page:"onryo.html#sutoku",        img:"card-sutoku",     title:"崇徳天皇", desc:"讃岐に流され、大魔縁となると誓った上皇。" },
  { tag:"菅原道真",       shelf:"onryo",   page:"onryo.html#michizane",     img:"card-michizane",  title:"菅原道真", desc:"大宰府に流され、雷となって都を襲ったとされる学者。" },
  { tag:"御霊信仰",       shelf:"onryo",   page:"onryo.html",               sub:true },
  { tag:"祈りと呪い",     shelf:"onryo",   page:"onryo.html",               sub:true },
  { tag:"平将門",         shelf:"onryo",   page:"onryo.html#masakado",      img:"card-masakado",   title:"平将門", desc:"新皇を名乗り、首が都から東へ飛んだと伝わる武者。" },

  { tag:"地震ログ",       shelf:"tochi",   page:"jishin-log.html",          img:"card-jishin",     title:"地震ログ", desc:"揺れた地から、神話の神様を探る記録。" },
  { tag:"千葉",           shelf:"tochi",   page:"chiba.html",               img:"card-chiba",      title:"千葉という場所", desc:"要石、椿海、上総の麻、玉依姫、印旛沼、ヤマトタケル。" },
  { tag:"要石",           shelf:"tochi",   page:"chiba.html#kanameishi",    sub:true },
  { tag:"椿海",           shelf:"tochi",   page:"chiba.html#tsubakinoumi",  sub:true },
  { tag:"上総の麻",       shelf:"tochi",   page:"chiba.html#asa",           sub:true },
  { tag:"玉依姫",         shelf:"tochi",   page:"chiba.html#tamayorihime",  sub:true },
  { tag:"印旛沼",         shelf:"tochi",   page:"chiba.html#inbanuma",      sub:true },
  { tag:"ヤマトタケル",   shelf:"tochi",   page:"chiba.html#yamatotakeru",  sub:true },
];

/* =========================================================
   ここから下は仕組みの部分です（ふだんは触らなくて大丈夫）
   ========================================================= */
(function(){
  const list = (typeof ARTICLES !== "undefined" && Array.isArray(ARTICLES)) ? ARTICLES : [];
  const themeOf = t => THEMES.find(x => x.tag === t);
  const shelfOf = id => SHELVES.find(s => s.id === id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const sorted = list.slice().sort((a,b) => String(b.date).localeCompare(String(a.date)));
  const here = location.pathname.split("/").pop() || "index.html";

  function shelvesOfArticle(a){
    const out = new Set();
    (a.tags || []).forEach(t => { const th = themeOf(t); if (th) out.add(th.shelf); });
    return out;
  }
  function matchTags(a, tags){ return (a.tags || []).some(t => tags.includes(t)); }

  /* ---- ヘッダー ---- */
  const head = document.getElementById("site-head");
  if (head){
    head.className = "site-head";
    const menu = SHELVES.map(s => {
      const ths = THEMES.filter(t => t.shelf === s.id && !t.sub)
        .map(t => `<a href="${t.page}">${esc(t.title)}</a>`).join("");
      return `<div class="menu-col"><a class="menu-shelf" href="${s.page}" style="--c:${s.color}"><span>${s.num}</span>${esc(s.name)}</a>${ths}</div>`;
    }).join("");
    head.innerHTML = `
      <a class="logo" href="./">
        <div class="logo-mark" aria-hidden="true"></div>
        <div><small>天城を中心に伝説を読み直す</small><span>岩戸ログ</span></div>
      </a>
      <nav class="head-nav">
        <a href="jishin-log.html" class="quake-link">地震ログ</a>
        <button type="button" class="menu-btn" aria-expanded="false">棚をひらく</button>
      </nav>
      <div class="menu-panel" hidden><div class="menu-inner">${menu}<div class="menu-col"><a class="menu-shelf" href="genten.html" style="--c:#b07a2a"><span>典</span>原典を読む</a><a href="genten.html">古事記・日本書紀・古語拾遺・旧事本紀・風土記・祝詞</a></div></div></div>`;
    const btn = head.querySelector(".menu-btn"), panel = head.querySelector(".menu-panel");
    btn.addEventListener("click", () => {
      const open = panel.hasAttribute("hidden");
      if (open) panel.removeAttribute("hidden"); else panel.setAttribute("hidden","");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "とじる" : "棚をひらく";
    });
    panel.addEventListener("click", e => { if (e.target.tagName === "A") { panel.setAttribute("hidden",""); btn.textContent = "棚をひらく"; btn.setAttribute("aria-expanded","false"); } });
  }

  /* ---- フッター ---- */
  const foot = document.getElementById("site-foot");
  if (foot){
    foot.innerHTML = `
      <div class="foot-shelves">${SHELVES.map(s => `<a href="${s.page}"><span style="color:${s.color}">${s.num}</span> ${esc(s.name)}</a>`).join("")}</div>
      <p><a href="genten.html">📜 原典を読む（古事記・日本書紀・古語拾遺・風土記）</a></p>
      <p><a href="./">岩戸ログ</a> ― 天城を中心に、伝説を読み直す</p>
      <p>運営：十湖（陽光文明研究会 習志野有志の会）</p>`;
  }

  /* ---- 記事一覧 ----
     <ul class="art-list" data-tags="崇徳天皇">   … そのタグの記事
     <ul class="art-list" data-shelf="onryo">     … その棚の記事すべて
     <ul class="art-list" data-latest="6">        … 新しい順に6件
     data-limit="5" で表示件数をしぼれます
  */
  /* note記事の解説（summaries.js）。URL末尾の n… をキーにして探す */
  function sumOf(a){
    if (typeof SUMMARIES === "undefined" || !a.url) return null;
    const m = String(a.url).match(/\/n\/(n[0-9a-z]+)/); return m ? SUMMARIES[m[1]] || null : null;
  }
  function row(a){
    const chips = (a.tags || []).map(t => {
      const th = themeOf(t); const sh = th && shelfOf(th.shelf);
      return th ? `<span class="art-tag" style="--c:${sh ? sh.color : "#6b6280"}">${esc(t)}</span>` : "";
    }).join("");
    const sm = sumOf(a);
    if (sm){
      return `<li class="has-sum"><details>
      <summary>
        <span class="art-date">${esc(a.date)}</span>
        <span class="art-title">${esc(a.title)}</span>
        <span class="art-tags">${chips}</span>
        <span class="art-src sum">解説を読む</span></summary>
      <div class="sum-body">
        ${sm.lead ? `<p class="sum-lead">${esc(sm.lead)}</p>` : ""}
        ${(sm.points || []).length ? `<ul class="sum-points">${sm.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        ${sm.kasetsu ? `<div class="sum-kasetsu"><figure class="sum-kato"><img src="img/kato-think-face.webp" alt="十湖の見立て（仮説）" title="十湖の見立て（仮説）" width="56" height="56" loading="lazy"><figcaption>見立て</figcaption></figure><p>${esc(sm.kasetsu)}</p></div>` : ""}
        ${sm.memo ? `<p class="sum-memo">${esc(sm.memo)}</p>` : ""}
        <p class="sum-ref"><a href="${esc(a.url)}" target="_blank" rel="noopener">noteで全文を読む（参考）→</a></p>
      </div></details></li>`;
    }
    return `<li><a href="${esc(a.url || "#")}" target="_blank" rel="noopener">
      <span class="art-date">${esc(a.date)}</span>
      <span class="art-title">${esc(a.title)}</span>
      <span class="art-tags">${chips}</span>
      <span class="art-src">${esc(a.src || "note")}</span></a></li>`;
  }
  document.querySelectorAll(".art-list[data-tags], .art-list[data-shelf], .art-list[data-latest]").forEach(ul => {
    let items = sorted;
    if (ul.dataset.tags){ const tags = ul.dataset.tags.split(",").map(s => s.trim()); items = items.filter(a => matchTags(a, tags)); }
    if (ul.dataset.shelf){ const id = ul.dataset.shelf; items = items.filter(a => shelvesOfArticle(a).has(id)); }
    const n = parseInt(ul.dataset.latest || ul.dataset.limit || "0", 10);
    if (n > 0) items = items.slice(0, n);
    ul.innerHTML = items.length ? items.map(row).join("")
      : `<li><div class="art"><span class="art-title empty">記事は準備中です</span><span class="art-src soon">準備中</span></div></li>`;
  });

  /* ---- 記事の本数 <span data-count="崇徳天皇"></span> ---- */
  function countTag(tag){ return list.filter(a => (a.tags || []).includes(tag)).length; }
  document.querySelectorAll("[data-count]").forEach(el => { el.textContent = countTag(el.dataset.count) + "本"; });

  /* ---- 棚のカード <div data-shelves></div> ---- */
  document.querySelectorAll("[data-shelves]").forEach(box => {
    box.classList.add("shelf-grid");
    box.innerHTML = SHELVES.map(s => {
      const ths = THEMES.filter(t => t.shelf === s.id && !t.sub);
      const n = list.filter(a => shelvesOfArticle(a).has(s.id)).length;
      return `<a class="shelf-card" href="${s.page}" style="--c:${s.color}">
        <div class="shelf-top ${s.ph}" style="--img:url('img/tana-${s.id}.webp')">
          <span class="shelf-num">${s.num}</span>
        </div>
        <div class="shelf-body">
          <p class="shelf-en">${s.en}</p>
          <h3>${esc(s.name)}</h3>
          <p class="shelf-desc">${esc(s.desc)}</p>
          <div class="shelf-themes">${ths.map(t => `<span>${esc(t.tag)}</span>`).join("")}</div>
          <p class="shelf-meta">記事 ${n}本 →</p>
        </div></a>`;
    }).join("");
  });

  /* ---- テーマのカード <div data-themes="onryo"></div> / data-themes="feature" ---- */
  document.querySelectorAll("[data-themes]").forEach(box => {
    const key = box.dataset.themes;
    const ths = key === "feature" ? THEMES.filter(t => t.feature) : THEMES.filter(t => t.shelf === key && !t.sub);
    box.innerHTML = ths.map(t => {
      const sh = shelfOf(t.shelf);
      return `<a class="card" href="${t.page}">
        <div class="card-img ${sh.ph}" style="--img:url('img/${t.img}.webp')">
          <span class="card-tag" style="--tag:${sh.color}">${key === "feature" ? "特集" : esc(sh.name)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(t.title)}</h3>
          <p class="card-text">${esc(t.desc)}</p>
          <span class="card-meta">記事 ${countTag(t.tag)}本 → 読む</span>
        </div></a>`;
    }).join("");
  });
})();

/* ---- ひなた（案内役の白うさぎ）と、サイト全体の動きを読み込む ---- */
(function(){
  if (document.querySelector('script[src*="assets/js/hinata.js"]')) return;
  ["assets/css/animations.css","assets/css/hinata.css"].forEach(function(h){
    var l=document.createElement("link"); l.rel="stylesheet"; l.href=h+"?v=1"; document.head.appendChild(l);
  });
  var s=document.createElement("script"); s.src="assets/js/hinata.js?v=9"; document.body.appendChild(s);
})();
