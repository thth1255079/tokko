/* =========================================================
   伝承キャラクター地図のデータ
   ---------------------------------------------------------
   地震ログ（data.js の LOGS）の「関わる神（deities）」に名前が出てきた神さまが、
   地図の上に姿をあらわします。まだ出てきていない神さまは「？」で待っています。

   ■ 神さまを足すとき … 下の { } をひとつコピーして書きかえる
     name    : 地図に出す名前
     aliases : ログの「関わる神」にこの名前が書かれていたら見つかったことにする（別名いろいろ）
     img     : 顔の絵（丸く切り抜いて表示）。まだ無ければ "" で、記号 mark が出ます
     mark    : 絵がないときの記号（絵文字1つ）
     lat,lon : ゆかりの地の位置
     place   : ゆかりの地の名前
     desc    : ひとこと説明
     page    : くわしいページ（なくてもOK）
   ========================================================= */
const DENSHO = [
  { name:"タケミカヅチ", aliases:["タケミカヅチ","武甕槌","建御雷","建御雷神","武甕槌神","鹿島"],
    img:"img/chiba-03-kuniyuzuri.webp", mark:"⚔️", lat:35.9688, lon:140.6315, place:"鹿島神宮（茨城県鹿嶋市）",
    desc:"国譲りの交渉に来た雷の剣の神。要石で大鯰を押さえるとも伝わる。", page:"chiba.html#kanameishi" },
  { name:"艮の金神", aliases:["艮の金神","国常立","国常立尊","国常立神"],
    img:"img/shinji-02-kunitokotachi.webp", mark:"🌀", lat:35.2986, lon:135.2595, place:"京都府綾部市（大本の発祥地）",
    desc:"鬼門（艮）に押し込められていたと説かれる、国のいちばんもとの神。", page:"shinji-iwato.html#ushitora" },
  { name:"鳴神", aliases:["鳴神","鳴神島"],
    img:"", mark:"⚡", lat:51.98, lon:177.50, place:"キスカ島（旧称・鳴神島）",
    desc:"雷鳴の神の名をもつ北の島。2026年11月30日、天城から艮の方角で揺れた。", page:"jishin-log.html#logs" },
  { name:"天津甕星", aliases:["天津甕星","甕星","香香背男","香々背男","カガセオ","ミカボシ"],
    img:"", mark:"⭐", lat:36.5136, lon:140.6342, place:"大甕神社（茨城県日立市）",
    desc:"日本書紀の一書で、経津主・武甕槌が「天に悪神あり」と名をあげた星の神。最後まで従わず、宿魂石に封じられたと伝わる。", page:"matsurowanu-tami.html" },
  { name:"平将門", aliases:["平将門","将門","まさかど"],
    img:"img/card-masakado.webp", mark:"🏯", lat:35.6873, lon:139.7629, place:"将門塚（東京都千代田区大手町）",
    desc:"新皇を名乗り、首が都から東へ飛んだと伝わる武者。日本三大怨霊のひとり。胴塚は坂東（茨城県坂東市）に伝わる。", page:"onryo.html#masakado" },
  { name:"熱田大神", aliases:["熱田大神","熱田","草薙"],
    img:"", mark:"🗡️", lat:35.1278, lon:136.9087, place:"熱田神宮（名古屋市）",
    desc:"草薙の剣をご神体とする熱田神宮の神。", page:"" },
  { name:"フツヌシ", aliases:["フツヌシ","経津主","経津主神","布都主","香取"],
    img:"img/chiba-03-kuniyuzuri.webp", mark:"🗡️", lat:35.8862, lon:140.5274, place:"香取神宮（千葉県香取市）",
    desc:"日本書紀で、タケミカヅチとともに国譲りの交渉に来た剣の神。", page:"chiba.html#kuniyuzuri" },
  { name:"大国主", aliases:["大国主","大国主命","大己貴","大穴牟遅","オオクニヌシ"],
    img:"assets/images/okuninushi-hinata.webp", mark:"🐇", lat:35.4020, lon:132.6855, place:"出雲大社（島根県出雲市）",
    desc:"因幡の白兎（ひなた）を助け、のちに国を譲った神。", page:"kuniyuzuri.html" },
  { name:"天照大御神", aliases:["天照","天照大神","天照大御神","アマテラス"],
    img:"img/chara-amaterasu-face.webp", mark:"☀️", lat:34.4549, lon:136.7255, place:"伊勢神宮 内宮（三重県伊勢市）",
    desc:"岩戸にこもった太陽の神。伊勢の天照は本当は誰か――岩戸ログの大きな問い。", page:"ise-amaterasu.html" },
  { name:"スサノオ", aliases:["スサノオ","須佐之男","素戔嗚","素盞鳴"],
    img:"img/chara-susanoo-face.webp", mark:"🌊", lat:35.2477, lon:132.7046, place:"須佐神社（島根県出雲市）",
    desc:"岩戸隠れのきっかけを作り、出雲へ降りた神。", page:"iwato-biraki.html#susanoo" },
  { name:"猿田彦", aliases:["猿田彦","猿田毘古","サルタヒコ"],
    img:"img/chiba-tsubakinoumi.webp", mark:"🌺", lat:35.7466, lon:140.7700, place:"猿田神社（千葉県銚子市）",
    desc:"国の境に椿を植えたと伝わる、道をひらく神。", page:"chiba.html#tsubakinoumi" },
  { name:"玉依姫", aliases:["玉依姫","玉依毘売","タマヨリヒメ"],
    img:"img/chiba-07-tamayori.webp", mark:"🌸", lat:35.3768, lon:140.3707, place:"玉前神社（千葉県一宮町）",
    desc:"九十九里の海辺にまつられる、海とゆかりの深い女神。", page:"chiba.html#tamayorihime" },
];

/* =========================================================
   つながり方の印（ログごと・神さまごと）
     place … 📍 地名が一致（震源の地名に神さまの名がある など、事実として確かめられる）
     dir   … 🧭 方角が一致（天城からの方角が、神さまに関わる方角・軸に入っている）
     read  … 📖 読みでつながった（十湖の読み・L3。書いていなければこれになります）
   キーはログの id（なければ日付）、その中に 神さまの名前: 印
   ========================================================= */
const DENSHO_LINKS = {
  "2026-11-30-ne": { "鳴神":"place", "艮の金神":"dir", "熱田大神":"place" },
  "2026-08-23-ne": { "平将門":"dir" },
  "2026-06-26":    { "タケミカヅチ":"dir" },
  "2026-04-01":    { "タケミカヅチ":"read", "天津甕星":"read" }
};
const DENSHO_KIND = {
  place:{ icon:"📍", label:"地名が一致", rank:3 },
  dir:  { icon:"🧭", label:"方角が一致", rank:2 },
  read: { icon:"📖", label:"読みでつながった", rank:1 }
};
function densoKind(log,name){ var t=DENSHO_LINKS[log.id]||DENSHO_LINKS[log.date]||{}; return DENSHO_KIND[t[name]]?t[name]:"read"; }
function densoBest(logs,name){ var b="read"; (logs||[]).forEach(function(l){ var k=densoKind(l,name); if(DENSHO_KIND[k].rank>DENSHO_KIND[b].rank) b=k; }); return b; }

/* 天城（ものさしの中心） */
const DENSHO_AMAGI = { lat:34.920, lon:139.018 };

/* ---- Leaflet（地図の部品）を読み込む。いつもの配信元がだめなら別の配信元へ ---- */
function densoLeaflet(cb){
  if (window.L) return cb();
  var css=["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css","https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css"];
  var js =["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js","https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js","https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
  css.forEach(function(h){ var l=document.createElement("link"); l.rel="stylesheet"; l.href=h; document.head.appendChild(l); });
  (function next(i){ if(i>=js.length) return cb(new Error("leaflet")); var s=document.createElement("script"); s.src=js[i];
    s.onload=function(){ cb(); }; s.onerror=function(){ next(i+1); }; document.head.appendChild(s); })(0);
}
/* ---- 明るい地図タイル（国土地理院）→ 読めなければ OpenStreetMap ---- */
function densoTiles(map){
  var T=[["https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png",{attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院</a>',maxZoom:14}],
         ["https://tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:14}]];
  var i=0, errs=0, tl=null;
  (function use(k){ if(tl) map.removeLayer(tl); errs=0; tl=L.tileLayer(T[k][0],T[k][1]).addTo(map);
    tl.on("tileerror",function(){ if(++errs>=3 && k<T.length-1) use(k+1); }); })(0);
}
/* ---- 大円（天城→震源） ---- */
function densoArc(a,b,n){
  n=n||48; var r=Math.PI/180, v=function(la,lo){return [Math.cos(la*r)*Math.cos(lo*r),Math.cos(la*r)*Math.sin(lo*r),Math.sin(la*r)];};
  var A=v(a.lat,a.lon), B=v(b.lat,b.lon), d=Math.acos(Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])), out=[], prev=null;
  if(d<1e-9) return [[a.lat,a.lon],[b.lat,b.lon]];
  for(var i=0;i<=n;i++){ var f=i/n, p=Math.sin((1-f)*d)/Math.sin(d), q=Math.sin(f*d)/Math.sin(d);
    var x=p*A[0]+q*B[0], y=p*A[1]+q*B[1], z=p*A[2]+q*B[2], lo=Math.atan2(y,x)/r, la=Math.atan2(z,Math.hypot(x,y))/r;
    if(prev!=null){ while(lo-prev>180) lo-=360; while(lo-prev<-180) lo+=360; } prev=lo; out.push([la,lo]); }
  return out;
}
/* ---- ログの「関わる神」から見つかった神さまを調べる ---- */
function densoFound(logs){
  var found={};
  (logs||[]).forEach(function(l){ (l.deities||[]).forEach(function(d){
    DENSHO.forEach(function(c){ if(c.aliases.some(function(a){ return String(d).indexOf(a)>=0; })) (found[c.name]=found[c.name]||[]).push(l); });
  }); });
  return found;
}
