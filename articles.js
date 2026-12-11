/* =========================================================
   岩戸ログ 記事の登録ファイル
   ---------------------------------------------------------
   noteで記事を出したら、下の ARTICLES の中に1行足すだけです。
   関係するページ（テーマのページ・棚のページ・トップの新着）に
   自動で並びます。

   書き方（1記事＝1行）：
   { date:"2026.12.05", title:"記事のタイトル", url:"https://note.com/…", tags:["崇徳天皇","地震ログ"] },

   ・date  … 日付。「2026.12.05」の形で（新しい順に自動で並びます）
   ・title … 記事のタイトル
   ・url   … noteの記事のURL
   ・tags  … どのテーマに載せるか。下の「使えるタグ」から選びます。いくつでも。
   ・src   … 省略すると「note」と表示。別の場所なら src:"YouTube" のように書く

   使えるタグ（テーマの名前と同じ）：
     ①神話を開く   … 天の岩戸／国譲り／世界の岩戸
                     （海の向こうの岩戸ログの中のテーマ：サグラダファミリア／コリマ／スペインの植民地／海外の地震／遺跡）
     ②隠された神   … ツクヨミ／伊勢の天照／記紀に載らない神／上書きされた神々／神示の岩戸（艮の金神／日月神示）／香香背男／坤の金神
     ③消された歴史 … 記紀の編纂／欠史八代／蘇我
     ④まつろわぬ民 … 海の民／隼人
     ⑤封じられた魂 … 崇徳天皇／菅原道真／平将門／御霊信仰／祈りと呪い
     ⑥揺れる土地から … 地震ログ／千葉
                       （千葉の中のテーマ：要石／椿海／上総の麻／玉依姫／印旛沼／ヤマトタケル）
   ※国譲りの記事を千葉にも出したいときは tags:["国譲り","千葉"] のように並べます。

   注意：行の最後の「,」を忘れずに。「"」は半角で。
   ========================================================= */

const ARTICLES = [

  { date:"2026.11.14", title:"消えた33本の椿と海へ逃げた魔王（前編）", url:"https://note.com/tokko_geo/n/n05c71d892461", tags:["椿海","千葉","国譲り"] },

  { date:"2026.08.23", title:"岩戸ログ 8/23 2:00:43 将門と弁財天", url:"https://note.com/tokko_geo/n/nb4ab7eeda9b2", tags:["地震ログ","平将門"] },

  { date:"2026.08.25", title:"世界岩戸ログ 第6話　回路図としての地球", url:"https://note.com/tokko_geo/n/n21570b1b6ba7", tags:["世界の岩戸","地震ログ","海外の地震"] },

  { date:"2026.08.25", title:"世界岩戸ログ 第5話　点灯・噴出・封印解除——大西洋の向こう側で", url:"https://note.com/tokko_geo/n/nd6a301a892e9", tags:["世界の岩戸","地震ログ","海外の地震"] },

  { date:"2026.08.25", title:"世界岩戸ログ 第4話　偶像根絶運動——「まつろわぬ神」が制度になった土地", url:"https://note.com/tokko_geo/n/n2928972249e7", tags:["世界の岩戸","地震ログ","スペインの植民地"] },

  { date:"2026.08.25", title:"世界岩戸ログ 第3話　黙らされたことのない神——アプリマク", url:"https://note.com/tokko_geo/n/nf2cdb60a1951", tags:["世界の岩戸","地震ログ","スペインの植民地"] },

  { date:"2026.08.25", title:"世界岩戸ログ 第2話　上書きされた女神——マリア・リオンサ", url:"https://note.com/tokko_geo/n/n197d29691324", tags:["世界の岩戸","上書きされた神々","地震ログ","スペインの植民地"] },

  { date:"2026.08.25", title:"世界岩戸ログ 第1話　南米三連発は、南へ向かっていた", url:"https://note.com/tokko_geo/n/n8d2271614a5e", tags:["世界の岩戸","地震ログ","海外の地震"] },

  { date:"2026.08.10", title:"岩戸ログ　伊吹山『忌火』をめぐる一族――息長氏という岩戸", url:"https://note.com/tokko_geo/n/nc4604bd8b808", tags:["地震ログ"] },

  { date:"2026.07.29", title:"岩戸ログ　「太陽暦が廻り出した？」――7月28日、阿蘇の御田祭と熊本地震", url:"https://note.com/tokko_geo/n/nd32d1a9cf957", tags:["地震ログ"] },

  { date:"2026.05.14", title:"イザナミの贈り物が、地から動き出した日——2026年5月12日、13日の地震ログより", url:"https://note.com/tokko_geo/n/n5266c3f611f3", tags:["地震ログ"] },

  { date:"2026.02.07", title:"「八」が交差する地点としての秩父——地形と神話の観測ログ（追記）", url:"https://note.com/tokko_geo/n/n4fcc0aea04ff", tags:["地震ログ"] },

  { date:"2025.12.05", title:"序章. 追放神の逃走ライン ─ 古層日本の封印地図", url:"https://note.com/tokko_geo/n/n745e4e25344a", tags:["記紀に載らない神"] },

  { date:"2026.03.10", title:"ホワイトアウトの先に待つもの――境界の番人「アラハバキ」", url:"https://note.com/tokko_geo/n/n0ff1ebf2b115", tags:["記紀に載らない神"] },

  { date:"2026.02.23", title:"阿仁の秘匿「地図にない坑道跡」結界三角形", url:"https://note.com/tokko_geo/n/ne5604e44f903", tags:["記紀に載らない神"] },

  { date:"2026.03.09", title:"北斗信仰の「本家」千葉氏と伊達正宗との関係", url:"https://note.com/tokko_geo/n/n2e46c959a799", tags:["千葉"] },

  { date:"2026.03.19", title:"宮下文書が言う「高天原は富士山だった」をclaudeで計算した", url:"https://note.com/tokko_geo/n/nc1ea9fcf0d85", tags:["記紀に載らない神"] },

  { date:"2026.03.20", title:"越（こし）の国は、記紀の境界線をなぞっていた", url:"https://note.com/tokko_geo/n/n82de0650bb97", tags:["記紀の編纂"] },

  { date:"2026.03.20", title:"位山を原点にして計算してみた", url:"https://note.com/tokko_geo/n/nb63b2b397751", tags:["記紀に載らない神"] },

  { date:"2026.03.20", title:"御嶽山の主神は、記紀が「一行で消した」神だった", url:"https://note.com/tokko_geo/n/ncf4bfb4369a4", tags:["記紀に載らない神","記紀の編纂"] },

  { date:"2026.03.20", title:"「鬼門（北東）」という概念は、平安時代に輸入された", url:"https://note.com/tokko_geo/n/n6e125e36908e", tags:["艮の金神","坤の金神"] },

  { date:"2026.03.20", title:"桃太郎の鬼は、天城から見て真西にいた", url:"https://note.com/tokko_geo/n/nc669558d3588", tags:["記紀に載らない神"] },

  { date:"2026.03.20", title:"常陸は「古代国家の北端」だった", url:"https://note.com/tokko_geo/n/nf89cd3f24e4b", tags:["香香背男"] },

  { date:"2026.03.20", title:"記紀が「脇役にした兄」と「主役にした弟」の方位構造", url:"https://note.com/tokko_geo/n/n0bc588ca2b21", tags:["記紀の編纂"] },

  { date:"2026.05.03", title:"イブキドヌシ（気吹戸主神）と千葉の地層、上総国分寺台史跡から平安の鬼門を考察", url:"https://note.com/tokko_geo/n/n87825cd13a38", tags:["千葉","艮の金神"] },

  { date:"2026.05.03", title:"鬼門の正体——封じた側が作り出したもの", url:"https://note.com/tokko_geo/n/nf9a2f8213c63", tags:["艮の金神","坤の金神"] },

  { date:"2026.05.09", title:"祓戸四神——日本神道が生んだ最強の浄化システム", url:"https://note.com/tokko_geo/n/n841aa98b2226", tags:["伊勢の天照"] },

  { date:"2026.05.15", title:"イザナミの苦しみが生んだ神々——地の底から届く、最も深い恵み", url:"https://note.com/tokko_geo/n/n7baa34c45e7f", tags:["地震ログ"] },

  { date:"2026.05.26", title:"「やはた」の謎——書き換えられる前の八幡の姿", url:"https://note.com/tokko_geo/n/n4e66aef68dbc", tags:["記紀に載らない神"] },

  { date:"2026.05.26", title:"祇園祭は「病気よけ」じゃなかった——6人の怨霊と、封じた側が作った制度", url:"https://note.com/tokko_geo/n/n53f958ffe096", tags:["御霊信仰"] },

  { date:"2026.05.26", title:"祇園精舎の鐘の声——怨霊を鎮める者たちの系譜", url:"https://note.com/tokko_geo/n/nf34c3a82d291", tags:["御霊信仰"] },

  { date:"2026.06.06", title:"1300年前に、本当の呪術回戦があった——藤原不比等・長屋王・そして消されたツキヨミの話", url:"https://note.com/tokko_geo/n/n3c2961a7922d", tags:["ツクヨミ","記紀の編纂"] },

  { date:"2026.06.18", title:"月を消したら、太陽まで変わってしまった——藤原宮地下に眠る古代日本の矛盾", url:"https://note.com/tokko_geo/n/nde4098a756c1", tags:["ツクヨミ"] },

  { date:"2026.06.18", title:"月を隠せなかった人たち〜縄文の観測装置から律令の封印まで〜", url:"https://note.com/tokko_geo/n/nde1021ac245d", tags:["ツクヨミ"] },

  { date:"2026.06.20", title:"2026年、今が最大の好機。大湯環状列石にも“月の大静止”検証を", url:"https://note.com/tokko_geo/n/nf86b57579a23", tags:["ツクヨミ"] },

  { date:"2026.06.24", title:"千葉に隠された古代の秘密——消された神「フツヌシ」の話", url:"https://note.com/tokko_geo/n/ne90e8e6fb657", tags:["千葉","国譲り"] },

  { date:"2026.06.26", title:"千葉に隠された古代の秘密・第2話　関東屈指の名将たちを退け続けた城と、12年に一度の「水の地鎮」", url:"https://note.com/tokko_geo/n/ne664f729a623", tags:["千葉"] },

  { date:"2026.06.27", title:"岩戸ログ 4/1 スカイツリー「冬」エレベーター完全再開10時→10時6分茨城地震", url:"https://note.com/tokko_geo/n/nbe04aa5cc075", tags:["地震ログ","香香背男"] },

  { date:"2026.06.28", title:"サグラダファミリアの塔が完成した日、“封印の回路”が通じた", url:"https://note.com/tokko_geo/n/n14cfb8c3bb75", tags:["世界の岩戸","サグラダファミリア"] },

  { date:"2026.07.02", title:"祇園祭の正体——1300年前に張られた結界は、今年も更新される", url:"https://note.com/tokko_geo/n/n60f9f24cd19f", tags:["御霊信仰"] },

  { date:"2026.07.05", title:"青木ヶ原　剗の海（せのうみ）は眠っている", url:"https://note.com/tokko_geo/n/nabf4f6380889", tags:["記紀に載らない神"] },

  { date:"2026.07.11", title:"鳥にしか見えないライン——渡り鳥・縄文の方位・鳥居はなぜ「鳥」なのか", url:"https://note.com/tokko_geo/n/nd74f5b2b5c50", tags:["世界の岩戸"] },

  { date:"2026.07.24", title:"呪いの「生態」を知らないと、祓えない——害虫駆除から学ぶ、負のエネルギーとの正しい向き合い方", url:"https://note.com/tokko_geo/n/nf18ec46fd9f7", tags:["祈りと呪い"] },

  { date:"2026.07.25", title:"山が消えた場所に、龍が棲んでいた——十和田湖カルデラと915年噴火が生んだ神話", url:"https://note.com/tokko_geo/n/n1e86e2cb591f", tags:["記紀に載らない神"] },

  { date:"2026.08.01", title:"花の女神は、いつ富士山へ来たのか——木花咲耶姫と磐長姫、上書きされた浅間信仰", url:"https://note.com/tokko_geo/n/n10d204ade654", tags:["上書きされた神々"] },

  { date:"2026.08.13", title:"前編:隼人の怨霊を鎮めた、日本最古級の放生会", url:"https://note.com/tokko_geo/n/n0611e1c41c54", tags:["隼人"] },

  { date:"2026.08.13", title:"中編:隼人は、なぜ海幸彦にされたのか", url:"https://note.com/tokko_geo/n/na4b5a39d473e", tags:["隼人"] },

  { date:"2026.08.14", title:"後編:屈辱の隼人舞と、もう一つの神社", url:"https://note.com/tokko_geo/n/n5fde971491c3", tags:["隼人"] },

  { date:"2026.08.14", title:"地名に残る后――弟橘媛と房総半島", url:"https://note.com/tokko_geo/n/nbc65ba85e3b4", tags:["ヤマトタケル","千葉"] },

  { date:"2026.08.15", title:"水は輪郭をなぞる——豪雨が浮かび上がらせた、千葉の記憶と神々の輪郭", url:"https://note.com/tokko_geo/n/n6c660ccb6315", tags:["千葉"] },

  { date:"2026.08.18", title:"日月神示を書いたのは誰か", url:"https://note.com/tokko_geo/n/n80a061a4a5ca", tags:["日月神示"] },

  { date:"2026.08.23", title:"将門も道真の怨霊にあやかっていた！― 平安の二人の「怨霊」がつながっていた、ちょっと不思議な話", url:"https://note.com/tokko_geo/n/ne4b093d1f949", tags:["平将門","菅原道真"] },

  { date:"2026.08.23", title:"平将門はなぜ、「新皇」を名乗るという前代未聞の一線を越えられたのか ― 血統と神託、そして筑波というおのころ島", url:"https://note.com/tokko_geo/n/n520bb5f30d40", tags:["平将門"] },

  { date:"2026.08.23", title:"将門と筑波 ― 「封じ込め」は本当にあったのか ― L1計算で検証してみた", url:"https://note.com/tokko_geo/n/n818388d3a679", tags:["平将門","香香背男"] },

  { date:"2026.08.24", title:"将門が問うているのは、実は私たちの方かもしれない ―「祟り」という反射について", url:"https://note.com/tokko_geo/n/n586e1083ab7b", tags:["平将門"] },

  { date:"2026.08.25", title:"将門を討った朝廷は、誰だったのか ― 宇多天皇から朱雀天皇まで、そして将門自身の年表", url:"https://note.com/tokko_geo/n/nedc4fe43235c", tags:["平将門"] },

  { date:"2026.08.25", title:"みんな「隠された将門」を探しに来る。でも本当に隠されているのは扁額の中の神だった ― つくば・樋の沢 月讀神社", url:"https://note.com/tokko_geo/n/n7bb165d8a7fb", tags:["ツクヨミ","平将門","香香背男"] },

  { date:"2026.08.25", title:"伊勢の斎王は、なぜ宇智で殺されたのか——井上内親王、二つの土地をつなぐ女性", url:"https://note.com/tokko_geo/n/n7235a79ece38", tags:["御霊信仰"] },

  { date:"2026.08.31", title:"桃はなぜ、最強だったのか――黄泉比良坂から桃太郎まで、「境界を通過する果実」を追う", url:"https://note.com/tokko_geo/n/n15b361dcf695", tags:["祈りと呪い"] },

  { date:"2026.09.04", title:"千葉に隠された古代の秘密・第3話　誰が消したのか——名前を奪われた神", url:"https://note.com/tokko_geo/n/nd79696313660", tags:["千葉","国譲り"] },

  { date:"2026.09.06", title:"千葉に隠された古代の秘密・第4話　どこで薄いのか——本殿の向きと、南北ではなかった二社", url:"https://note.com/tokko_geo/n/n2c4c6a2ba158", tags:["千葉","香香背男"] },

  { date:"2026.09.06", title:"千葉に隠された古代の秘密・第5話　午は馬ではなかった——香取と鹿島、明治に固定された12年目の水上祭", url:"https://note.com/tokko_geo/n/n9aff83c5b3c3", tags:["千葉"] },

  { date:"2026.09.13", title:"千葉に隠された古代の秘密・第6話　水上では消えていない——津宮から加藤洲へ、動かされた終着点", url:"https://note.com/tokko_geo/n/nd60d535b80ba", tags:["千葉"] },

  { date:"2026.10.03", title:"印旛沼――麻賀多・宗像・鳥見・埴生、四つの神社圏と消えた「佐久知穴」", url:"https://note.com/tokko_geo/n/n38afd4b0a96e", tags:["印旛沼","千葉"] },

  { date:"2026.10.03", title:"クジラは恵比寿か？", url:"https://note.com/tokko_geo/n/n39a2155d89ce", tags:["海の民"] },

  { date:"2026.10.03", title:"黒潮という漂着の道――いくつもの層が、同じ海岸に積もっていた", url:"https://note.com/tokko_geo/n/nb9a9fb3d9cd3", tags:["海の民"] },

  { date:"2026.10.09", title:"名前を書き換えられた人たち", url:"https://note.com/tokko_geo/n/n582302a5a4ad", tags:["蘇我"] },

  { date:"2026.10.10", title:"700年前、もっとすごい呪術回戦があった", url:"https://note.com/tokko_geo/n/n6b9fe4f03ea2", tags:["祈りと呪い"] },

  { date:"2026.10.23", title:"キリストの磔と、将門の首塚は、同じだった！――なぜ、啓示を受けたものは留め置かれるのか", url:"https://note.com/tokko_geo/n/nf9334a6f4b7a", tags:["平将門"] },

  { date:"2026.10.29", title:"元寇の神風は、国を挙げて祈り倒した先にあった", url:"https://note.com/tokko_geo/n/n5ce8135b299e", tags:["祈りと呪い"] },

  { date:"2026.11.01", title:"神風を祈った上皇の孫は、なぜ幕府を呪ったのか", url:"https://note.com/tokko_geo/n/n758c7d1a42d8", tags:["祈りと呪い"] },

  { date:"2026.11.03", title:"蜻蛉（あきつ）国の神風ーー祈りと呪いは方向が違うだけなのか", url:"https://note.com/tokko_geo/n/n680bdb52bce9", tags:["祈りと呪い"] },

  { date:"2026.11.08", title:"午年に切れた湖——浜名湖の今切をめぐる歴史と、戊午・庚午・丙午の符合", url:"https://note.com/tokko_geo/n/nf504b0961cbb", tags:["地震ログ"] },

  { date:"2026.11.28", title:"消えた33本の椿と海へ逃げた魔王（後編）", url:"https://note.com/tokko_geo/n/n9af8bf16fb1d", tags:["椿海","千葉","国譲り"] },

  // ▼ここに記事を足していきます（下の行は書き方の見本。先頭の // を消すと表示されます）
  // { date:"2026.12.05", title:"見本：崇徳院と讃岐の揺れ", url:"https://note.com/", tags:["崇徳天皇","地震ログ"] },

];
