/* =========================================================
   岩戸ログ 共通処理
   - iwatoArticleHTML(text) … 本文テキストを表示用HTMLにする
   - amagiInverse(lat, lon) … 天城からの方位角・距離（WGS84楕円体・Vincenty法）
   - bandOf(deg)            … 方位角 → 16方位帯
   iwato-log.html と iwato-log-editor.html の両方で使う
   ========================================================= */

const AMAGI = { lat: 34.920, lon: 139.018 };
const DIRS16 = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];

/* ── 本文の書き方 ──
   空行で段落を分ける
   ## 見出し        → 小見出し
   **太字**         → 太字
   [L1] [L2] [L3]   → 色バッジ
   ![説明](img/xx.jpg) → 画像（1行で書く）
   > 引用           → 引用ブロック
   URL              → 自動でリンク                        */
function escHTML(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function inlineMD(s){
  let h = escHTML(s);
  h = h.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  h = h.replace(/\[(L[123])\]/g, (m, l) => `<span class="lvb ${l.toLowerCase()}">${l}</span>`);
  h = h.replace(/(https?:\/\/[^\s<>「」（）()、。]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  return h;
}
function iwatoArticleHTML(text){
  if(!text) return "";
  const blocks = String(text).replace(/\r\n?/g, "\n").trim().split(/\n{2,}/);
  return blocks.map(b => {
    const t = b.trim();
    let m;
    if((m = t.match(/^#{2,3}\s+(.+)$/))) return `<h3>${inlineMD(m[1])}</h3>`;
    if((m = t.match(/^!\[(.*?)\]\((.+?)\)$/))){
      const cap = escHTML(m[1]), src = escHTML(m[2]);
      return `<figure><img src="${src}" alt="${cap}" loading="lazy" data-cap="${cap}">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
    }
    if(/^>/.test(t)) return `<blockquote>${t.split("\n").map(l => inlineMD(l.replace(/^>\s?/, ""))).join("<br>")}</blockquote>`;
    return `<p>${t.split("\n").map(inlineMD).join("<br>")}</p>`;
  }).join("\n");
}

/* ── 方位計算（Vincenty 逆解法、WGS84） ──
   戻り値：{ az: 初期方位角（度・真北から時計回り）, km: 距離 }      */
function amagiInverse(lat2, lon2, lat1 = AMAGI.lat, lon1 = AMAGI.lon){
  const a = 6378137, f = 1/298.257223563, b = (1 - f) * a;
  const rad = Math.PI / 180;
  const L = (lon2 - lon1) * rad;
  const U1 = Math.atan((1 - f) * Math.tan(lat1 * rad));
  const U2 = Math.atan((1 - f) * Math.tan(lat2 * rad));
  const sinU1 = Math.sin(U1), cosU1 = Math.cos(U1), sinU2 = Math.sin(U2), cosU2 = Math.cos(U2);
  let lambda = L, lambdaP, iter = 0, sinSigma, cosSigma, sigma, cosSqAlpha, cos2SigmaM, sinLambda, cosLambda;
  do{
    sinLambda = Math.sin(lambda); cosLambda = Math.cos(lambda);
    sinSigma = Math.sqrt((cosU2 * sinLambda) ** 2 + (cosU1 * sinU2 - sinU1 * cosU2 * cosLambda) ** 2);
    if(sinSigma === 0) return { az: 0, km: 0 };
    cosSigma = sinU1 * sinU2 + cosU1 * cosU2 * cosLambda;
    sigma = Math.atan2(sinSigma, cosSigma);
    const sinAlpha = cosU1 * cosU2 * sinLambda / sinSigma;
    cosSqAlpha = 1 - sinAlpha * sinAlpha;
    cos2SigmaM = cosSqAlpha ? cosSigma - 2 * sinU1 * sinU2 / cosSqAlpha : 0;
    const C = f / 16 * cosSqAlpha * (4 + f * (4 - 3 * cosSqAlpha));
    lambdaP = lambda;
    lambda = L + (1 - C) * f * sinAlpha * (sigma + C * sinSigma * (cos2SigmaM + C * cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM)));
  }while(Math.abs(lambda - lambdaP) > 1e-12 && ++iter < 200);
  if(iter >= 200) return sphericalInverse(lat2, lon2, lat1, lon1); // 対蹠点付近は球面で代用
  const uSq = cosSqAlpha * (a * a - b * b) / (b * b);
  const A = 1 + uSq / 16384 * (4096 + uSq * (-768 + uSq * (320 - 175 * uSq)));
  const B = uSq / 1024 * (256 + uSq * (-128 + uSq * (74 - 47 * uSq)));
  const dSigma = B * sinSigma * (cos2SigmaM + B / 4 * (cosSigma * (-1 + 2 * cos2SigmaM ** 2) - B / 6 * cos2SigmaM * (-3 + 4 * sinSigma ** 2) * (-3 + 4 * cos2SigmaM ** 2)));
  const s = b * A * (sigma - dSigma);
  let az = Math.atan2(cosU2 * sinLambda, cosU1 * sinU2 - sinU1 * cosU2 * cosLambda) / rad;
  az = (az + 360) % 360;
  return { az, km: s / 1000, method: "Vincenty（WGS84楕円体）" };
}
function sphericalInverse(lat2, lon2, lat1, lon1){
  const r = Math.PI / 180, p1 = lat1 * r, p2 = lat2 * r, dl = (lon2 - lon1) * r;
  const az = (Math.atan2(Math.sin(dl) * Math.cos(p2), Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl)) / r + 360) % 360;
  const km = 6371.0088 * Math.acos(Math.min(1, Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl)));
  return { az, km, method: "球面計算（参考値）" };
}
function bandOf(deg){ return DIRS16[Math.round(((deg % 360) + 360) % 360 / 22.5) % 16]; }

/* ── 貼り付けた文章の掃除 ──
   互換漢字（見た目は同じで別の文字コード）・部首用文字・ゼロ幅文字などを直す */
function cleanPastedText(s){
  let n = 0;
  const out = String(s)
    .replace(/\r\n?/g, "\n")
    .replace(/[​-‍⁠﻿]/g, () => { n++; return ""; })              // ゼロ幅文字
    .replace(/ /g, () => { n++; return " "; })                                    // ノーブレークスペース
    .replace(/[豈-﫿⼀-⿟⺀-⻿]|[\uD87E][\uDC00-\uDE1F]/g, ch => { // 互換漢字・康煕部首
      const k = ch.normalize("NFKC"); if(k !== ch){ n++; } return k;
    })
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n");
  return { text: out.trim(), fixed: n };
}
