/* =========================================================
   ひなた ― 岩戸ログの案内役（白うさぎ）
   ---------------------------------------------------------
   ■ ページごとのセリフと案内  … HINATA_PAGES
       greet : ページを開いたときに吹き出しで話すひとこと（いくつでも）
       about / gods / nearby / hint / next : 会話パネルの5つの選択肢の答え
         { say:"ひなたのことば（**太字**OK）", go:[["ボタンの文字","リンク先"], …] }
   ■ 質問への答え  … HINATA_KB（キーワードで探す）
   ■ AIにつなぐとき … このファイルより前で window.HINATA_AI を定義する
       window.HINATA_AI = async (質問, {page, title}) => "答えの文章（HTML可）" または null
       null を返すか未定義なら、登録済みの案内文で答えます。
   ■ ほかのページから動かすとき
       Hinata.say("あれ？ 何かつながってきたね！","excited")
       Hinata.celebrate()   … 金色の星がはじける（地域の解放・正解のとき用）
       Hinata.open()        … 会話パネルを開く
   ========================================================= */

const HINATA_PAGES = {
  "index": {
    greet:["今日はどこを探検する？","ねえねえ、天城から線を引くと、遠くの場所がつながるんだよ！","気になる神さまの名前を聞いてみて！"],
    about:{say:"岩戸ログは、**天城を中心に伝説を読み直す**場所だよ。土台は3つ。**天の岩戸開き**、**国譲り**、そして**天城から見た方角**。",go:[["天の岩戸開きとは何か","iwato-biraki.html"],["国譲り神話とは何か","kuniyuzuri.html"],["出発点の三角形","index.html#about"]]},
    gods:{say:"まずは天の岩戸に出てくる**10柱の神さま**から。役目を知ると、ほかの神話とのつながりが見えてくるよ。",go:[["岩戸の登場人物","iwato-biraki.html#chara"],["記紀に載らない神","kiki-ni-noranai-kami.html"]]},
    nearby:{say:"千葉には**要石・椿海・印旛沼**など、伝承がぎっしり！",go:[["千葉という場所","chiba.html"]]},
    hint:{say:"謎を解くコツは、「**誰が閉じ込められ、誰が出てきたのか**」を考えること！",go:[["神示の岩戸とくらべる","shinji-iwato.html#compare"],["伊勢の天照は誰か","ise-amaterasu.html"]]},
    next:{say:"岩戸ログ最大の謎、**ツクヨミ**はどう？ 原典の本棚もおすすめだよ。",go:[["最大の謎、ツクヨミ","tsukuyomi.html"],["原典を読む","genten.html"]]}
  },
  "iwato-biraki": {
    greet:["太陽が隠れたら、世界はどうなると思う？","登場人物は10柱。きみはだれが好き？"],
    about:{say:"天照大御神が岩屋にこもり、神々が**知恵と踊りと力**で光を取り戻した物語だよ。古事記・日本書紀・古語拾遺で、少しずつ話がちがうんだ。",go:[["物語の流れ","#story"],["原典で読みくらべる","genten.html"]]},
    gods:{say:"作戦を考えた**思金神**、踊った**天宇受売命**、戸を開けた**天手力男神**…。祝詞の**天児屋命**は中臣氏、榊の**布刀玉命**は忌部氏のご先祖なんだ。",go:[["登場人物","#chara"],["記紀は誰が書いたか","kiki-hensan.html"]]},
    nearby:{say:"千葉には、忌部氏が**麻**を伝えたという話が残っているよ。",go:[["上総の麻","chiba.html#asa"]]},
    hint:{say:"日月神示は「岩戸は**五度**閉められた」と言うんだ。2回目が天照の時。くらべてみて！",go:[["五度の岩戸閉め","shinji-iwato.html#godo"]]},
    next:{say:"光を取り戻した高天原は、次に地上の出雲へ…。",go:[["国譲り神話へ","kuniyuzuri.html"],["世界の岩戸","#world"]]}
  },
  "kuniyuzuri": {
    greet:["大好きな大国主様のお話…。ちょっとだけ、さみしいお話なんだ。","大国主様は、本当に国を譲ったのかな？","交渉に来た神さま、千葉と茨城にまつられているんだよ！"],
    about:{say:"出雲の**大国主**が、高天原の神々に国を譲った物語。日本書紀では**タケミカヅチとフツヌシ**、古事記では**タケミカヅチとアメノトリフネ**が交渉に来るよ。",go:[["原典を読む","genten.html"]]},
    gods:{say:"大国主の子どもは、**コトシロヌシ**が承知して、**タケミナカタ**は諏訪へ。従った神と、従わなかった神がいるんだ。二人はお母さんもちがうんだよ。",go:[["大国主の相関図","okuninushi-soukanzu.html"],["まつろわぬ民","matsurowanu-tami.html"]]},
    nearby:{say:"鹿島神宮（茨城）と香取神宮（千葉）は、**利根川の河口をはさんで向かい合って**いるよ。",go:[["千葉と国譲り","chiba.html#kuniyuzuri"],["要石","chiba.html#kanameishi"]]},
    hint:{say:"岩戸開きで光を取り戻した高天原が、次に地上を手に入れる。**二つを続けて読む**と見えてくるものがあるよ。",go:[["天の岩戸開き","iwato-biraki.html"]]},
    next:{say:"国を譲ったあと、天照はどうなったのかな？",go:[["伊勢の天照は本当は誰か","ise-amaterasu.html"],["出雲国風土記を読む","genten.html"]]}
  },
  "okuninushi-soukanzu": {
    greet:["大国主様のまわりの人たち、ぜんぶ集めたよ！","ぼくもいるんだ。白い丸、見つけてね！","大国主様、奥さんがたくさんいるんだよね…。"],
    about:{say:"大国主様を真ん中に、**妻たち・子どもたち・敵・味方・高天原**を一枚にした相関図だよ。丸を押すと、つながりが光るんだ。",go:[["相関図","#chart"]]},
    gods:{say:"正妻は**須勢理毘売**。スサノオの娘で、試練のたびに大国主様を助けたんだ。",go:[["相関図","#chart"],["読み方","#read"]]},
    nearby:{say:"妻たちは**因幡・越・宗像・出雲**。妻の数は、つながった土地の数かもしれないね。",go:[["読み方","#read"]]},
    hint:{say:"国を譲った**事代主**と、最後まで抵抗した**建御名方**。お母さんの土地がちがうんだ。",go:[["読み方","#read"],["まつろわぬ民","matsurowanu-tami.html"]]},
    next:{say:"国を譲るところは、国譲りのページでくわしく！",go:[["国譲り神話とは何か","kuniyuzuri.html"]]}
  },
  "chiba": {
    greet:["昔の千葉には、大きな湖があったんだって！","ねえねえ、この土地には不思議な伝説があるんだよ！","この神さま、別の場所でも見かけなかった？"],
    about:{say:"千葉には、**要石・国譲りの神・椿海・上総の麻・玉依姫・印旛沼・ヤマトタケル**の伝承がそろっているよ。",go:[["要石","#kanameishi"],["椿海","#tsubakinoumi"],["印旛沼","#inbanuma"]]},
    gods:{say:"香取の**経津主神**と鹿島の**武甕槌神**は、国譲りでも、椿海の魔王退治でも出てくるんだ。同じ神さま、別の場所でも見かけたね！",go:[["国譲り神話","#kuniyuzuri"],["椿海","#tsubakinoumi"]]},
    nearby:{say:"椿海の伝説では、**猿田彦が国の境に植えた大椿**に魔王が住みついたんだって。出典は『干潟町史』。",go:[["椿海","#tsubakinoumi"],["千葉の郷土史","genten.html#sankou"]]},
    hint:{say:"要石も椿海も、「**大地の下で暴れるものを押さえる**」話。あれ？ 何かつながってきたね！",go:[["要石","#kanameishi"],["地震ログ","jishin-log.html"]]},
    next:{say:"印旛沼の先、成田の**麻賀多神社**は日月神示の入り口なんだ。",go:[["神示の岩戸","shinji-iwato.html#hitsuki"],["国譲り神話","kuniyuzuri.html"]]}
  },
  "shinji-iwato": {
    greet:["岩戸は五度閉められたんだって。知ってた？","押し込められた神さまの話、聞いてみる？"],
    about:{say:"大本の**艮の金神**と、千葉の麻賀多神社で書かれた**日月神示**。神示が語る「もうひとつの岩戸」のページだよ。記紀とは分けて読んでね。",go:[["このページの読み方","#ushitora"]]},
    gods:{say:"艮の金神は、大本では**国常立尊**とされるよ。日月神示の神も同じ神とされているんだ。",go:[["艮の金神","#ushitora"],["日月神示","#hitsuki"]]},
    nearby:{say:"日月神示の入り口は、**成田市台方の麻賀多神社**。",go:[["印旛沼と麻賀多神社","chiba.html#inbanuma"]]},
    hint:{say:"2つめの岩戸閉め「**騙した岩戸からは騙した神**」…伊勢の天照の謎と同じ問いだね。",go:[["五度の岩戸閉め","#godo"],["伊勢の天照は誰か","ise-amaterasu.html"]]},
    next:{say:"記紀の岩戸と読みくらべてみよう！",go:[["天の岩戸開き","iwato-biraki.html"],["もうひとつの本棚","genten.html#another"]]}
  },
  "kagaseo": {
    greet:["鹿島と香取の神さまでも、従わせられなかった神がいるんだって！","星の神さま、いまも岩の下で眠っているのかな？"],
    about:{say:"**香香背男**（天津甕星）は、日本書紀だけに出てくる**星の神**。国譲りで、最後まで従わなかったんだ。古事記には一度も出てこないよ。",go:[["日本書紀の記述","#shoki"]]},
    gods:{say:"従わせたのは剣の神じゃなくて、**倭文神・建葉槌命**。織物の神さまなんだ。",go:[["大甕神社と宿魂石","#omika"]]},
    nearby:{say:"茨城の**大甕神社**は、**鹿島神宮のほぼ真北**（0.24°）にあるよ。",go:[["天城から見た星の神","#amagi"]]},
    hint:{say:"2026年10月8日、**大甕神社から約4kmの真上**が揺れたんだ。",go:[["星の神のまわりの揺れ","#logs"],["伝承キャラクター地図","densho-map.html"]]},
    next:{say:"消された天体の神は、もう一柱いるよ。**月の神**。",go:[["最大の謎、ツクヨミ","tsukuyomi.html"],["国譲り神話","kuniyuzuri.html"]]}
  },
  "hitsujisaru": {
    greet:["北東の反対は、南西。そこにも押し込められた神さまがいるんだって。","雲仙普賢岳は、本当に坤なのかな？ 一緒に手がかりを探そう！"],
    about:{say:"**坤の金神**は、大本の教えで**艮の金神（国常立尊）の妻神・豊雲野尊**とされる神。夫は北東へ、妻は南西へ押し込められた、と語られるんだ。",go:[["坤の金神とは","#what"],["艮の金神","shinji-iwato.html#ushitora"]]},
    gods:{say:"雲仙の温泉神社（**四面宮**）は、古事記の「筑紫島は身一つにして面四つ」の、**九州そのものの神**をまつっているよ。",go:[["雲仙普賢岳は坤なのか","#unzen"]]},
    nearby:{say:"王仁三郎が坤の金神の隠れ場所と言ったのは、**高砂沖の神島**と**奄美の喜界島**。喜界島は、伊勢内宮から見るとほぼ真南西（225.2°）なんだ！",go:[["天城から見た坤","#amagi"]]},
    hint:{say:"「坤＝雲仙」の出どころは、まだ**■要確認**。見つけたら教えてね！",go:[["手がかり","#unzen"]]},
    next:{say:"熊本・天草・日向…この一帯は何度も揺れているよ。**不知火**の読みものもある。",go:[["坤のまわりの揺れ","#logs"],["不知火","#shiranui"]]}
  },
  "ise-amaterasu": {
    greet:["伊勢の天照大神は、本当はだれなんだろう？"],
    about:{say:"十湖の仮説を検証するページ。【十湖の仮説】国譲りの時点で天照は副神、本当の天照は男神で、妻の**瀬織津姫**がなりかわったのでは――という見方だよ。",go:[["仮説の中身","#hypothesis"]]},
    gods:{say:"瀬織津姫は記紀に名前がないけれど、**大祓詞**には祓戸の神として出てくるんだ。",go:[["延喜式の祝詞（原典）","genten.html"],["記紀に載らない神","kiki-ni-noranai-kami.html"]]},
    nearby:{say:"千葉の**玉依姫**も、海にゆかりの女神だよ。",go:[["玉依姫","chiba.html#tamayorihime"]]},
    hint:{say:"神示の「**騙した神**」とくらべてみて！",go:[["五度の岩戸閉め","shinji-iwato.html#godo"]]},
    next:{say:"太陽の陰にかくれた、もうひとりの神さまへ。",go:[["最大の謎、ツクヨミ","tsukuyomi.html"],["記紀は誰が書いたか","kiki-hensan.html"]]}
  },
  "tsukuyomi": {
    greet:["月の神さまだけ、なぜかほとんど語られないんだ…"],
    about:{say:"ツクヨミは天照・スサノオと並ぶ**三貴子**なのに、記紀にほとんど出てこない。岩戸ログ最大の謎だよ。",go:[]},
    gods:{say:"日本書紀の一書には、ツクヨミが**保食神**を斬って、天照と**昼と夜に分かれて住む**ようになった話があるんだ。",go:[["原典を読む","genten.html"]]},
    nearby:{say:"伊勢の内宮には、別宮として**月讀宮**があるよ。",go:[["伊勢の天照は誰か","ise-amaterasu.html"]]},
    hint:{say:"太陽と海の物語は、岩戸と国譲りに続いていく。なのに**月だけが消えた**。消えた理由を考えてみよう。",go:[["記紀は誰が書いたか","kiki-hensan.html"]]},
    next:{say:"消された神さまは、ほかにもいるよ。",go:[["記紀に載らない神","kiki-ni-noranai-kami.html"],["神示の岩戸","shinji-iwato.html"]]}
  },
  "genten": {
    greet:["原典を読むと、新しい発見があるよ！"],
    about:{say:"古事記・日本書紀・古語拾遺・風土記・祝詞を、**国会図書館などで無料で読める**本棚だよ。",go:[["原典の本棚","#sankou"]]},
    gods:{say:"神さまの関係をたしかめるなら、まずは**古事記の上巻**から！",go:[["古事記 上巻","https://ja.wikibooks.org/wiki/古事記/上巻"]]},
    nearby:{say:"千葉の伝説は、**市町村史**に残っていることが多いよ。『干潟町史』には椿海の話が。",go:[["参考の本棚","#sankou"]]},
    hint:{say:"「一書に曰く」がたくさん並ぶ**日本書紀**は、消された話の手がかりなんだ。",go:[]},
    next:{say:"読んだら、物語のページでたしかめてみよう！",go:[["天の岩戸開き","iwato-biraki.html"],["神示の岩戸","shinji-iwato.html"]]}
  },
  "jishin-log": {
    greet:["地面が揺れたら、どの神さまが動いたのかな？"],
    about:{say:"揺れた場所を**天城からの方角**で記録して、その土地の神話を探る記録だよ。",go:[["いまの地震","iwato-log.html"]]},
    gods:{say:"地震を押さえる**要石**には、鹿島・香取の神さまがかかわっているよ。",go:[["要石","chiba.html#kanameishi"]]},
    nearby:{say:"最近の揺れは、方位つきでここに集めているよ。",go:[["いまの地震（方位つき）","iwato-log.html"]]},
    hint:{say:"「ふるべ」の考え方：揺れで**この世とあの世の境目がなくなる**のでは…。神示の1つめの岩戸閉め（黄泉比良坂）とくらべてみて。",go:[["五度の岩戸閉め","shinji-iwato.html#godo"]]},
    next:{say:"揺れる土地の代表、千葉へ行ってみよう！",go:[["千葉という場所","chiba.html"]]}
  },
  "onryo": {
    greet:["怨霊にされた人たちは、のちに神さまとしてまつられたんだ。"],
    about:{say:"**崇徳天皇・菅原道真・平将門**。恐れられ、まつられた人たちのページだよ。",go:[["崇徳天皇","#sutoku"],["菅原道真","#michizane"],["平将門","#masakado"]]},
    gods:{say:"道真は**天神さま**として、全国の天満宮にまつられているよ。",go:[["菅原道真","#michizane"]]},
    nearby:{say:"将門ゆかりの地は、**関東**にたくさんあるよ。",go:[["平将門","#masakado"]]},
    hint:{say:"封じられた魂も、**岩戸に閉じ込められたもの**のひとつ。どう封じ、どう開いたのかを見てみよう。",go:[["神示の岩戸","shinji-iwato.html"]]},
    next:{say:"従わなかった人たちの物語へ。",go:[["まつろわぬ民","matsurowanu-tami.html"]]}
  }
};
HINATA_PAGES["densho-map"]={
  greet:["揺れた土地の神さまが、地図に姿をあらわすんだ！","金色の「？」は、まだ眠っている神さまだよ。"],
  about:{say:"地震ログで**名前が出てきた神さま**が、ゆかりの地に姿をあらわす地図だよ。真ん中の天城には、ひなたがいるよ。",go:[["地図","#map"],["神さま図鑑","#list"]]},
  gods:{say:"**タケミカヅチとフツヌシ**は国譲りの神さま。鹿島と香取に向かい合ってまつられているよ。",go:[["国譲り神話","kuniyuzuri.html"]]},
  nearby:{say:"千葉には、**猿田彦・玉依姫・フツヌシ**が眠っているよ。揺れたら目をさますかも！",go:[["千葉という場所","chiba.html"]]},
  hint:{say:"神さまの印を見てごらん。**📍地名が一致**と**🧭方角が一致**は事実でつながった神さま、**📖**は読みでつながった神さまだよ。神さまを見つけるには、**揺れた場所の方角**と、その先の神社を調べてみるんだ。",go:[["印の見かた","#map"],["地震ログ","jishin-log.html"]]},
  next:{say:"いま揺れているところを見てみよう！",go:[["いまの地震","iwato-log.html"]]}
};
/* 登録のないページで使う、共通の案内 */
const HINATA_DEFAULT = {
  greet:["今日はどこを探検する？","もう少し調べてみようか？"],
  about:{say:"このページのテーマを、**天の岩戸開き・国譲り・天城**の目で読み直しているよ。",go:[["岩戸ログのはじまり","index.html#about"]]},
  gods:{say:"神さまの関係は、まず**天の岩戸の登場人物**から見ると分かりやすいよ。",go:[["岩戸の登場人物","iwato-biraki.html#chara"]]},
  nearby:{say:"近くの伝承なら、**千葉**の棚がいちばん充実しているよ。",go:[["千葉という場所","chiba.html"]]},
  hint:{say:"謎を解くコツは、「**誰が閉じ込められ、誰が出てきたのか**」！",go:[["神示の岩戸","shinji-iwato.html#compare"]]},
  next:{say:"6つの棚から、気になるところを選んでみて！",go:[["6つの棚","index.html#shelves"],["原典を読む","genten.html"]]}
};
const HINATA_CHOICES = [["about","この場所について教えて"],["gods","神様の関係を知りたい"],["nearby","近くの伝承を探したい"],["hint","謎解きのヒントが欲しい"],["next","次はどこへ行こう？"]];

const HINATA_KB = [
  /* ---------- ひなたとスダジイ ---------- */
  { keys:["ひなた","うさぎ","兎","白兎","因幡","いなば","スダジイ","すだじい","シイ","どんぐり"],
    say:"ひなたは、むかし因幡の海辺で、ワニ（サメ）をだまして皮をはがれ、泣いていた白うさぎだよ。そこへ通りかかったのが大穴牟遅神、のちの**大国主**。河口の真水で体を洗い、蒲の穂の花粉の上を転がるよう教えて、助けてくれたんだ。わしスダジイは、銚子の**猿田神社**の森のような、房総のシイの森で何千年も見てきた木の精だよ。",
    lens:"ひなたを助けた大国主は、のちに国を譲る神。やさしい神が、なぜ国を手放したのか――それが岩戸ログの大きな問いのひとつなんだ。",
    go:[["国譲り神話とは何か","kuniyuzuri.html"],["椿海と猿田彦","chiba.html#tsubakinoumi"]],
    genten:["古事記 上巻（稲羽の素兎）","https://ja.wikibooks.org/wiki/古事記/上巻"] },

  /* ---------- 土台 ---------- */
  { keys:["岩戸ログ","このサイト","はじめて","初めて","何から","なにから","どこから","おすすめ","使い方"],
    say:"ようこそ！岩戸ログは、**天城を中心に、伝説を読み直す**場所だよ。土台は3つ。**天の岩戸開き**、**国譲り**、そして**天城から見た方角**。まずは岩戸開きの物語から読むのがおすすめ！",
    go:[["天の岩戸開きとは何か","iwato-biraki.html"],["国譲り神話とは何か","kuniyuzuri.html"],["6つの棚を見る","index.html#shelves"]] },

  { keys:["天城","あまぎ","アマギ","伊豆","中心","方位","方角","16方位","十六"],
    say:"天城山（伊豆）は、このサイトの**ものさしの中心**。天城から線を引いて、その方角にある神社・遺跡・言い伝え・地震を記録しているんだ。",
    lens:"岩戸ログでは「どこで起きたか」を、天城からの方角でそろえて並べるよ。そうすると、離れた場所どうしのつながりが見えてくることがあるんだ。",
    go:[["出発点の三角形","index.html#about"],["三種の神器 三角形計算器","sanshu.html"],["天城からの方位ツール","amagi16.html"]] },

  { keys:["三角形","三種の神器","摩周","普賢","能登","鏡","剣","勾玉"],
    say:"天城を中心に線を引いたら、**摩周湖＝鏡、普賢岳＝剣、天城＝勾玉**の三角形ができたんだ。その真ん中が**能登沖**。ここが岩戸ログの出発点だよ。",
    lens:"三種の神器は、天の岩戸開きで作られた鏡と勾玉、そしてスサノオの剣。神器の物語そのものが岩戸から始まっているんだ。",
    go:[["出発点の三角形","index.html#about"],["三角形計算器","sanshu.html"],["鏡と勾玉を作った神","iwato-biraki.html#ishikoridome"]] },

  /* ---------- 天の岩戸 ---------- */
  { keys:["岩戸","いわと","イワト","岩屋","天岩戸","天の岩戸","岩戸開き","岩戸隠れ","隠れ"],
    say:"天の岩戸開きは、**太陽がこもって世界が真っ暗になり、神々の知恵と踊りと力でもう一度外に出てくる**物語。岩戸ログの名前もここから来ているよ。",
    lens:"「閉じ込められたものを開く」――岩戸ログの6つの棚は、隠された神・消された歴史・封じられた魂を、岩戸を開くように一つずつ開いていく考え方なんだ。",
    go:[["天の岩戸開きとは何か","iwato-biraki.html"],["物語の流れ","iwato-biraki.html#story"],["登場人物","iwato-biraki.html#chara"]],
    genten:["古事記 上巻（文字で読む）","https://ja.wikibooks.org/wiki/古事記/上巻"] },

  { keys:["世界","海外","外国","ギリシャ","北欧","太陽が隠れ","日食","世界の岩戸"],
    say:"隠れた太陽が戻ってくる話は、**日本だけじゃなく世界中**にあるんだ。",
    lens:"同じ形の話が世界にあるなら、岩戸開きは「ある出来事の記憶」かもしれない――そんな目で比べていくよ。",
    go:[["世界中にある天の岩戸","iwato-biraki.html#world"],["上書きされた神々","uwagaki-kamigami.html"]] },

  { keys:["アマテラス","天照","あまてらす","太陽の女神","日の神"],
    say:"アマテラスは岩戸にこもった**太陽の神**。でも岩戸ログでは「伊勢の天照は本当は誰なのか」も検証しているよ。",
    lens:"【十湖の仮説】国譲りの時点でアマテラスは**副神**。火と水・陽と陰で見ると女神は水の側で、本当の天照は男神、妻の**瀬織津姫**がなりかわったのでは――という見方を検証中。",
    go:[["天照大御神（登場人物）","iwato-biraki.html#amaterasu"],["伊勢の天照大神は本当は誰か","ise-amaterasu.html"],["仮説の中身","ise-amaterasu.html#hypothesis"]],
    genten:["古語拾遺（岩戸の場面を別の家の目で）","https://dl.ndl.go.jp/pid/772066"] },

  { keys:["瀬織津","せおりつ","セオリツ","祓戸","大祓","はらえど"],
    say:"瀬織津姫は**記紀に名前が出てこない**のに、大祓詞には祓戸の神として登場する女神。だから岩戸ログではとても大事な神さまなんだ。",
    lens:"【十湖の仮説】伊勢の天照の正体に関わる女神。記紀に書けなかった理由を、国譲りの流れの中で考えているよ。",
    go:[["伊勢の天照大神は本当は誰か","ise-amaterasu.html"],["記紀に載らない神様一覧","kiki-ni-noranai-kami.html"]],
    genten:["延喜式 祝詞の本棚","genten.html"] },

  { keys:["スサノオ","須佐之男","素戔嗚","すさのお","八岐","ヤマタノオロチ","草薙"],
    say:"スサノオは**岩戸隠れのきっかけを作った弟神**。追放されて出雲に降り、オロチを退治する。そして出雲は、のちに**国譲り**の舞台になるんだ。",
    lens:"岩戸（高天原）と国譲り（出雲）をつなぐのがスサノオ。二つの神話は一本の線でつながっているよ。",
    go:[["須佐之男命（登場人物）","iwato-biraki.html#susanoo"],["国譲り神話とは何か","kuniyuzuri.html"]] },

  { keys:["ウズメ","宇受売","うずめ","踊り","舞"],
    say:"アメノウズメは、**桶の上で踊って神々を笑わせ**、アマテラスが「何ごと？」とのぞくきっかけを作った女神だよ。",
    go:[["天宇受売命","iwato-biraki.html#uzume"],["物語の流れ","iwato-biraki.html#story"]] },
  { keys:["タヂカラオ","手力","たぢからお","たじからお","戸隠"],
    say:"アメノタヂカラオは**岩戸を開けた力の神**。投げた岩戸が信濃の戸隠に落ちたという伝えもあるんだ。",
    go:[["天手力男神","iwato-biraki.html#tajikarao"]] },
  { keys:["オモイカネ","思金","思兼","おもいかね","作戦"],
    say:"オモイカネは**岩戸を開ける作戦を考えた知恵の神**。鶏を鳴かせ、鏡と勾玉を用意させたのも作戦のうちだよ。",
    go:[["思金神","iwato-biraki.html#omoikane"]] },
  { keys:["コヤネ","児屋","中臣","藤原","フトダマ","布刀玉","太玉","忌部","斎部","祝詞"],
    say:"岩戸の前で祝詞をとなえたアメノコヤネは**中臣（のちの藤原）氏の祖**、榊を捧げたフトダマは**忌部（斎部）氏の祖**。岩戸の場面には、のちの氏族の力関係が映っているんだ。",
    lens:"記紀を書いた側（藤原）と、書かれなかったことを訴えた側（斎部）。その違いが「記紀は誰が書き、何を消したのか」につながるよ。",
    go:[["天児屋命","iwato-biraki.html#koyane"],["布刀玉命","iwato-biraki.html#futodama"],["記紀は誰が書き、何を消したのか","kiki-hensan.html"]],
    genten:["古語拾遺（斎部広成）","https://dl.ndl.go.jp/pid/772066"] },

  /* ---------- 国譲り ---------- */
  { keys:["国譲り","くにゆずり","国ゆずり","出雲","いずも","大国主","おおくにぬし","オオクニヌシ","大己貴","大黒"],
    say:"国譲りは、出雲の**大国主**が、高天原から来た神々に国を「譲った」物語。でも本当に“譲った”のかな？ 岩戸ログではそこを掘っていくよ。",
    lens:"岩戸開きで光を取り戻した高天原が、次に地上の出雲を手に入れる。**岩戸開き → 国譲り**は一続きの物語として読むと見えてくるものがあるんだ。",
    go:[["国譲り神話とは何か","kuniyuzuri.html"],["千葉と国譲り","chiba.html#kuniyuzuri"]],
    genten:["出雲国風土記（記紀にない出雲の神々）","genten.html"] },

  { keys:["タケミカヅチ","建御雷","武甕槌","鹿島","かしま","フツヌシ","経津主","布都","香取","かとり"],
    say:"国譲りの交渉に来たのは、日本書紀では**タケミカヅチ（鹿島）とフツヌシ（香取）**（古事記ではタケミカヅチとアメノトリフネ）。その鹿島神宮（茨城）と香取神宮（千葉）は、**利根川の河口をはさんで向かい合っている**んだ。",
    lens:"出雲の話なのに、交渉役の神は東国にまつられている。国譲りの舞台は出雲だけじゃなかったのかも――千葉の棚で検証しているよ。",
    go:[["千葉と国譲り","chiba.html#kuniyuzuri"],["要石","chiba.html#kanameishi"],["国譲り神話とは何か","kuniyuzuri.html"]] },

  { keys:["タケミナカタ","建御名方","諏訪","すわ","事代主","コトシロヌシ","えびす","恵比寿"],
    say:"大国主の子どものうち、**コトシロヌシは国譲りを承知し、タケミナカタは力くらべに負けて諏訪へ逃げた**と古事記は書くよ。",
    lens:"従った神と、従わなかった神。「まつろわぬ」側の目で読み直すと、国譲りの別の顔が見えてくるんだ。",
    go:[["国譲り神話とは何か","kuniyuzuri.html"],["まつろわぬ民","matsurowanu-tami.html"]] },

  /* ---------- 隠された神 ---------- */
  { keys:["ツクヨミ","月読","月夜見","つくよみ","月の神","三貴子"],
    say:"ツクヨミは、アマテラス・スサノオと並ぶ**三貴子**なのに、ほとんど語られない。岩戸ログ最大の謎だよ。",
    lens:"太陽（天照）と海（スサノオ）の物語は岩戸と国譲りに続くのに、月だけが消えている。消えた理由を探しているんだ。",
    go:[["最大の謎、ツクヨミ","tsukuyomi.html"]] },
  { keys:["記紀に載らない","載らない","消された神","隠された神","まつろわぬ神","艮","うしとら","牛頭","スクナ"],
    say:"古事記にも日本書紀にも出てこない神さまの名前を、少しずつ集めているよ。",
    lens:"岩戸の外に出てこられなかった神々。国譲りのあと、名前を変えられたり消されたりした神がいるかもしれない。",
    go:[["記紀に載らない神様一覧","kiki-ni-noranai-kami.html"],["隠された神の棚","tana-kami.html"]] },
  { keys:["上書き","女神","マリア","イシス","世界の神"],
    say:"新しい信仰の下に隠された、世界の女神たちのページだよ。",
    go:[["世界中の上書きされた神々","uwagaki-kamigami.html"]] },

  /* ---------- 消された歴史 ---------- */
  { keys:["古事記","日本書紀","記紀","編纂","誰が書","稗田","太安万侶","舎人","不比等","消した"],
    say:"記紀は「**誰が書き、何を消したのか**」。書いた人の立場がわかると、岩戸や国譲りの書かれ方も違って見えてくるよ。",
    lens:"勝った側が書いた国譲り。書けなかった神（瀬織津姫やツクヨミ）。その空白をたどるのがこの棚なんだ。",
    go:[["記紀は誰が書き、何を消したのか","kiki-hensan.html"],["原典を読む","genten.html"]] },
  { keys:["欠史八代","欠史","綏靖","安寧","懿徳","孝昭","孝安","孝霊","孝元","開化"],
    say:"欠史八代は、**系譜だけが残って物語が消えた八人の天皇**。何が消されたのかを考えるページだよ。",
    go:[["欠史八代とは何か","kesshi-hachidai.html"]] },
  { keys:["蘇我","そが","馬子","蝦夷","入鹿","物部","聖徳太子","乙巳","大化"],
    say:"馬子・蝦夷・入鹿――その名前は**本当の名前だったのか**？ 名前を変えられた人たちのページだよ。",
    go:[["蘇我 ― 名前を変えられた人たち","soga.html"]],
    genten:["先代旧事本紀（物部の伝え）","genten.html"] },
  { keys:["大日本史","光圀","水戸","水戸学"],
    say:"水戸の光圀が始めた大日本史は、**国立国会図書館でネット公開**されているよ。原典の本棚に置いてある！",
    go:[["原典の本棚","genten.html"]] },

  /* ---------- まつろわぬ民 ---------- */
  { keys:["海の民","海民","海人","安曇","宗像","黒潮","海幸","山幸","豊玉"],
    say:"海を渡り、潮とともに生きた人々のページだよ。",
    lens:"国譲りのあと、海の民はどう扱われたのか。岩戸の外に置かれた人たちとして見ていくよ。",
    go:[["海の民","matsurowanu-tami.html#umi"],["まつろわぬ民の棚","tana-tami.html"]] },
  { keys:["隼人","はやと","熊襲","南九州","蝦夷征討","まつろわぬ民","土蜘蛛"],
    say:"南九州の隼人は、なぜ「**海幸彦の子孫**」とされたのか。従わされた民の物語を追っているよ。",
    go:[["隼人","matsurowanu-tami.html#hayato"],["まつろわぬ民","matsurowanu-tami.html"]] },

  /* ---------- 封じられた魂 ---------- */
  { keys:["怨霊","祟り","たたり","御霊","封じ"],
    say:"怨霊として恐れられ、やがて**神としてまつられた**人たちのページだよ。",
    lens:"封じられた魂も、岩戸に閉じ込められたもののひとつ。どう封じ、どう開いたのかを見ていくよ。",
    go:[["怨霊にされた人たち","onryo.html"]] },
  { keys:["崇徳","すとく","讃岐","白峯"], say:"讃岐に流され、**大魔縁となる**と誓ったと伝わる上皇だよ。", go:[["崇徳天皇","onryo.html#sutoku"]] },
  { keys:["道真","菅原","天神","天満宮","太宰府","大宰府","雷"], say:"大宰府に流され、**雷となって都を襲った**とされる学者。天神さまとしてまつられたよ。", go:[["菅原道真","onryo.html#michizane"]] },
  { keys:["将門","まさかど","首塚","新皇","神田明神"], say:"新皇を名乗り、**首が都から東へ飛んだ**と伝わる武者。関東にゆかりの場所がたくさんあるよ。", go:[["平将門","onryo.html#masakado"]] },

  /* ---------- 揺れる土地 ---------- */
  { keys:["地震","じしん","揺れ","震源","ふるべ","液状化","あの世","境目"],
    say:"地震ログは、**揺れた地から神話の神様を探る**記録。地が揺れると「ふるべ」が起動して、この世とあの世の境目がなくなるのでは――という見方から始まっているよ。",
    lens:"揺れた場所を天城からの方角で記録して、その方角の神社や伝説とくらべるんだ。",
    go:[["地震ログ","jishin-log.html"],["いまの地震（方位つき）","iwato-log.html"]] },
  { keys:["要石","かなめいし","鯰","なまず"], say:"鹿島と香取にある**要石**は、地震を起こす大鯰を押さえる石と伝わるよ。国譲りの神とも地震ともつながる場所なんだ。", go:[["要石","chiba.html#kanameishi"],["地震ログ","jishin-log.html"]] },
  { keys:["千葉","ちば","房総","上総","下総","安房"], say:"千葉は、**要石・国譲り・椿海・上総の麻・玉依姫・印旛沼・ヤマトタケル**がそろう場所。岩戸ログの地元の棚だよ。", go:[["千葉という場所","chiba.html"],["揺れる土地からの棚","tana-tochi.html"]] },
  { keys:["椿海","つばき","旭"], say:"江戸時代に干拓されて消えた湖、**椿海**の伝説だよ。", go:[["椿海","chiba.html#tsubakinoumi"]] },
  { keys:["麻","あさ","忌部","安房","大麻"], say:"上総・安房の**麻**は、阿波の忌部が伝えたとされる。岩戸開きで布を捧げた神々につながる話だよ。", go:[["上総の麻","chiba.html#asa"],["布刀玉命","iwato-biraki.html#futodama"]] },
  { keys:["玉依姫","たまより","玉前","一宮"], say:"**玉依姫**のページだよ。", go:[["玉依姫","chiba.html#tamayorihime"]] },
  { keys:["印旛沼","いんば","麻賀多"], say:"**印旛沼**のまわりには、麻賀多神社や日月神示ゆかりの地があるよ。", go:[["印旛沼","chiba.html#inbanuma"],["神示の岩戸（日月神示）","shinji-iwato.html#hitsuki"]] },
  { keys:["ヤマトタケル","日本武尊","倭建","弟橘","走水","木更津"], say:"東征のヤマトタケルと、海に身を投げた**弟橘媛**の伝えが千葉には残っているよ。", go:[["ヤマトタケル","chiba.html#yamatotakeru"]],
    genten:["常陸国風土記（倭武天皇の巡行）","genten.html"] },
  { keys:["加曽利","貝塚","イボキサゴ","縄文"], say:"千葉市の**加曽利貝塚**は、日本最大級の貝塚。イボキサゴの貝が何に使われたのか、現地で考えたことを記事にしていく予定だよ。", go:[["千葉という場所","chiba.html"]] },

  /* ---------- 神示の岩戸 ---------- */
  { keys:["艮の金神","うしとらのこんじん","艮","うしとら","金神","国常立","くにとこたち","大本","出口なお","王仁三郎","鬼門"],
    say:"艮の金神は、大本の出口なおに懸かった神。大本では、**国のいちばんもとの神・国常立尊が、鬼門（艮）に押し込められていた**姿だと説かれるよ。",
    lens:"押し込められた神は、岩戸に閉じ込められたもうひとつの神。記紀の岩戸とは反対の側から「誰が閉じ込められたのか」を問いかけているんだ。",
    go:[["艮の金神","shinji-iwato.html#ushitora"],["神示の岩戸","shinji-iwato.html"],["記紀に載らない神様一覧","kiki-ni-noranai-kami.html"]] },
  { keys:["日月神示","ひつく","ひふみ神示","岡本天明","天之日津久"],
    say:"日月神示は、岡本天明が**成田市台方の麻賀多神社**の末社・天之日津久神社で書いたとされる神示。入り口は千葉にあるんだ。",
    lens:"大本の艮の金神（国常立尊）と同じ神が語った、とされる。押し込められた神が語りはじめた流れとして読まれているよ。",
    go:[["日月神示","shinji-iwato.html#hitsuki"],["五度の岩戸閉め","shinji-iwato.html#godo"],["印旛沼と麻賀多神社","chiba.html#inbanuma"]],
    genten:["もうひとつの本棚","genten.html#another"] },
  { keys:["岩戸閉め","いわとじめ","五度","五回","何度","いくつ","騙した","大峠","立て替え"],
    say:"日月神示は、岩戸は**五度閉められた**と語るよ。ナギナミの時、天照の時、スサノオの時、神武天皇の時、仏教が来た時。そして今度の岩戸開きは、その五つを一度に開くんだって。",
    lens:"2つめの「騙した岩戸からは騙した神が出た」は伊勢の天照の仮説と、3つめの「スサノオに罪をきせた」は国譲りへの流れと重なるんだ。",
    go:[["五度の岩戸閉め","shinji-iwato.html#godo"],["記紀の岩戸とくらべる","shinji-iwato.html#compare"],["伊勢の天照は本当は誰か","ise-amaterasu.html"]] },

  /* ---------- 伝承キャラクター地図 ---------- */
  { keys:["伝承キャラクター地図","キャラクター地図","キャラ地図","伝承地図","神さま図鑑","図鑑","眠っている","目をさま","見つかった神"],
    say:"伝承キャラクター地図は、**地震ログの「関わる神」に名前が出てきた神さま**が、ゆかりの地に姿をあらわす地図だよ。まだ名前が出ていない神さまは、金色の「？」のまま眠っているんだ。新しい神さまが見つかると、ひなたが大よろこびするよ。",
    lens:"揺れた場所を天城からの方角でたどり、その先で目をさました神さまを集めていく。岩戸を一つずつ開けていくような地図なんだ。",
    go:[["伝承キャラクター地図","densho-map.html"],["神さま図鑑","densho-map.html#list"],["地震ログ","jishin-log.html"]] },
  { keys:["印","マーク","📍","🧭","📖","地名が一致","方角が一致","読みでつながった","つながり方","l1","l2","l3","当たり","外れ","偶然","検証ノート"],
    say:"神さまの印は、そのログで**どうつながったか**を表しているよ。**📍地名が一致**は、震源の地名に神さまの名前があるとき。**🧭方角が一致**は、天城から見た方角が、その神さまの方角や軸に入っているとき。この2つは、だれが調べても同じになる事実（L1）だよ。**📖読みでつながった**は、十湖の読み（L3）。事実と読みを分けておくと、話がぶれないんだ。",
    lens:"一致の話は、当たった回だけが目立ちやすい。外れた揺れもいつか検証ノートに記録して、当たりの重みを確かめていく――それが岩戸ログのやり方なんだ。",
    go:[["伝承キャラクター地図","densho-map.html#map"],["地震ログの探り方","jishin-log.html#how"]] },
  { keys:["鳴神","なるかみ","キスカ","アリューシャン","ラット諸島","11月30日","鳴神島"],
    say:"2026年11月30日、アリューシャン列島の**ラット諸島**の沖でM7.5の揺れがあったんだ。天城から見た方角は**46.6°、ほぼ艮（北東）**。震源の近くの**キスカ島**は、戦争中に日本が「**鳴神島**」と名づけた島なんだ。地名に雷の神の名があったから、鳴神は📍（地名が一致）だよ。",
    lens:"方角が艮だったから艮の金神（🧭）。約300km西のアッツ島は、当時「熱田島」と呼ばれていたから熱田大神（📍）。どこまでが事実で、どこからが読みかを、印で見分けてね。",
    go:[["このログを読む","jishin-log.html#logs"],["伝承キャラクター地図","densho-map.html"]] },
  { keys:["熱田","あつた","熱田大神","草薙","天叢雲","くさなぎ"],
    say:"熱田大神は、名古屋の**熱田神宮**の神さま。三種の神器のひとつ**草薙神剣**をご神体とする天照大神とされているんだ。その剣は、ヤマトタケルが東征のとき、草を薙ぎはらって火の難をのがれた剣だよ。",
    lens:"天照なのに、剣をからだにしている――伊勢の天照は本当は誰か、という問いの材料になるんだ。出発点の三角形の「普賢岳＝剣」とも同じ、三種の神器の剣だね。",
    go:[["伊勢の天照は誰か","ise-amaterasu.html"],["ヤマトタケル（千葉）","chiba.html#yamatotakeru"],["出発点の三角形","index.html#about"]] },

  { keys:["坤","ひつじさる","坤の金神","豊雲野","豊雲野尊","とよくもぬ","裏鬼門","雲仙","普賢岳","喜界島","神島","四面宮"],
    say:"**坤の金神**は、大本の教えで**艮の金神（国常立尊）の妻神・豊雲野尊**とされる神だよ。夫は北東（艮）へ、妻は南西（坤）へ押し込められた、と語られるんだ。王仁三郎は、高砂沖の**神島**と奄美の**喜界島**に隠れていたと言ったそうだよ。",
    lens:"「坤は雲仙普賢岳」という話もあるけれど、出どころはまだ見つかっていない。天城から測ると、雲仙は坤（225°）ではなく、熊本地震の並ぶWSW254°軸のそば（255.9°）なんじゃ。",
    go:[["坤の金神とは？","hitsujisaru.html"],["艮の金神","shinji-iwato.html#ushitora"]] },
  { keys:["天津甕星","甕星","みかぼし","ミカボシ","香香背男","香々背男","カガセオ","大甕","宿魂石","星の神","スカイツリー"],
    say:"天津甕星は、またの名を**天香香背男**という**星の神**だよ。日本書紀の一書では、国譲りの前に経津主神と武甕槌神が「**天に悪神あり。まずこの神を誅してから降りたい**」と申し出たと書かれているんだ。茨城の日立の**大甕神社**では、最後まで従わなかった香香背男の魂を、倭文神の武葉槌命が**宿魂石**に封じたと伝えられているよ。",
    lens:"国譲りの交渉役の鹿島・香取の神でも、すぐには従えられなかった神。2026年4月1日、スカイツリー全復旧の6分後に茨城県南部で揺れたとき、十湖はこの星の神を思った（📖読み）。",
    go:[["星の神、香香背男","kagaseo.html"],["まつろわぬ民","matsurowanu-tami.html"],["伝承キャラクター地図","densho-map.html"],["国譲り神話","kuniyuzuri.html"]],
    genten:["日本書紀（国史大系）","https://ndlsearch.ndl.go.jp/books/R100000039-I991091"] },

  { keys:["将門塚","首塚","胴塚","8月23日","8/23","坂東","岩井"],
    say:"2026年8月19日の夜、大手町の**将門塚**で不敬な配信があったんだ。その約3日後の**8月23日2時**、茨城県南部でM5.9の揺れ。天城から見た震源の方角は**38.8°**、天城から将門塚へは**38.2°**――ほとんど同じ線の上だよ。天城→首塚の線を46kmほど先へのばしたところが震源で、そこから将門の本拠地・坂東の岩井までは約16kmなんだ。",
    lens:"方角が重なったのは事実（🧭）。首を汚されたから胴の地が揺れた――というのは読み（L3）。因果の根拠はないから、重なりの記録として残しているんだ。",
    go:[["このログを読む","jishin-log.html#logs"],["平将門","onryo.html#masakado"],["伝承キャラクター地図","densho-map.html"]] },

  /* ---------- 原典・参考 ---------- */
  { keys:["原典","原文","読みたい","国会図書館","古語拾遺","風土記","旧事本紀","延喜式","写本"],
    say:"古事記・日本書紀・古語拾遺・風土記・延喜式の祝詞などを、**無料で読める図書館のページ**を本棚にしてあるよ。",
    go:[["原典を読む","genten.html"]] },
  { keys:["ホツマ","ホツマツタヱ","ホツマツタエ","古史古伝","竹内","カタカムナ"],
    say:"ホツマツタヱなどは「**もうひとつの本棚**」に置いてあるよ。成立に議論がある本なので、記紀と読み比べる「別の声」として見てね。",
    go:[["もうひとつの本棚","genten.html#another"]] },
  { keys:["昔話","昔ばなし","むかしばなし","民話","桃太郎","浦島","かぐや"],
    say:"昔話には、記紀に書かれなかった神さまの姿が残っていることがあるよ。",
    go:[["むかしばなし","index.html#mukashi"],["参考の本棚","genten.html#sankou"]] },
];

/* 最初に出す質問の例 */
const HINATA_CHIPS = ["はじめて来ました","天城ってなに？","天の岩戸開きって？","国譲りって本当に譲ったの？","アマテラスは誰？","ツクヨミの謎","地震と神話","岩戸閉めって？","艮の金神って？","神さまの印って？","千葉に何がある？","原典を読みたい"];


/* =========================================================
   ここから下は仕組み（ふだんは触らなくて大丈夫）
   ========================================================= */
(function(){
  if (window.Hinata) return;
  var BASE = (function(){ var s=document.currentScript&&document.currentScript.src||""; return s.replace(/assets\/js\/hinata\.js.*$/,""); })();
  var IMG = function(f){ return BASE+"assets/images/hinata-"+f+".webp"; };
  var FACES = ["normal","happy","surprise","excited","think","calm"];
  FACES.forEach(function(f){ var i=new Image(); i.src=IMG(f); });  // 先読み

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = (location.pathname.split("/").pop()||"index.html").replace(/\.html$/,"") || "index";
  var P = HINATA_PAGES[page] || HINATA_DEFAULT;
  var pick = function(k){ return P[k] || HINATA_DEFAULT[k]; };

  var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
  var md=function(s){return esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");};
  var kata=function(s){return s.replace(/[ぁ-ゖ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0x60);});};
  var norm=function(s){return kata(String(s||"").toLowerCase().replace(/\s+/g,""));};
  var ext=function(u){return /^https?:/.test(u)?' target="_blank" rel="noopener"':'';};
  var links=function(go){ return (go&&go.length)?'<div class="hn-go">'+go.map(function(g){return '<a href="'+esc(g[1])+'"'+ext(g[1])+'>'+esc(g[0])+'</a>';}).join("")+'</div>':""; };

  /* ---------- キーワードで答えを探す ---------- */
  /* スダジイの話し方（おじいさん口調）に整える */
  function oldVoice(t){ return String(t)
    .replace(/んだって([。！])/g,"そうじゃ。").replace(/だって([。！])/g,"そうじゃ。")
    .replace(/なんだ([。！])/g,"なのじゃ。").replace(/んだ([。！])/g,"のじゃ。")
    .replace(/だよ([。！])/g,"じゃよ。").replace(/だね([。！])/g,"じゃのう。")
    .replace(/るよ([。！])/g,"るのう。").replace(/たよ([。！])/g,"たのじゃ。").replace(/いよ([。！])/g,"いのう。")
    .replace(/てみよう([。！]?)/g,"てみるとよい。").replace(/てみて([。！]?)/g,"てみるとよい。")
    .replace(/かな？/g,"かのう？").replace(/ね！/g,"のう。").replace(/よ！/g,"よ。")
    .replace(/([^\s])！/g,"$1。"); }
  var OPEN=["ほう…","ふむ、","よいところに気づいたのう。","それはのう、",""];
  var REACT=[["surprise","えっ！ そんなつながりが！"],["joy","この伝承、おもしろい！"],["glow","あれ？ 何かつながってきたね！"],["book","もう少し調べてみようか？"],["jump","わぁ！ 行ってみたい！"],["acorn","スダジイ、ありがとう！"]];
  var ri=0;
  /* 会話の3コマ：ひなたが聞く → スダジイが答える → ひなたが反応する */
  function dialog(askLine,sayHtml,miss){
    var r=miss?["question","うーん…ほかの言葉で聞いてみるね！"]:REACT[(ri++)%REACT.length];
    return '<div class="hn-hq"><img src="'+IMG("normal")+'" alt=""><span>'+md(askLine)+'</span></div>'+
      '<div class="hn-sd"><img class="hn-sd-face" src="'+BASE+'assets/images/sudajii-face.webp" alt="スダジイ"><div class="hn-sd-say"><b class="hn-sd-name">スダジイ</b>'+sayHtml+'</div></div>'+
      '<div class="hn-react"><img src="'+BASE+'assets/images/hn-'+r[0]+'.webp" alt=""><span>'+esc(r[1])+'</span></div>';
  }
  function sayBlock(say,lens,linksHtml,sub){
    var op=OPEN[Math.floor(Math.random()*OPEN.length)];
    return md(op+oldVoice(say))+(lens?'<div class="hn-lens"><i>岩戸・国譲り・天城から見ると</i>'+md(oldVoice(lens))+'</div>':'')+(linksHtml||"")+(sub||"");
  }

  /* ---------- キーワードで答えを探す ---------- */
  function kbAnswer(q){
    var nq=norm(q), hits=[];
    HINATA_KB.forEach(function(e,i){ var sc=0; e.keys.forEach(function(k){var nk=norm(k); if(nk&&nq.indexOf(nk)>=0) sc+=nk.length;}); if(sc>0) hits.push({e:e,sc:sc,i:i}); });
    hits.sort(function(a,b){return b.sc-a.sc||a.i-b.i;});
    if(!hits.length) return null;
    var top=hits[0].e, seen={}, ls=[];
    var add=function(t,u,c){ if(seen[u]) return; seen[u]=1; ls.push('<a'+(c?' class="'+c+'"':'')+' href="'+esc(u)+'"'+ext(u)+'>'+esc(t)+'</a>'); };
    top.go.forEach(function(g){add(g[0],g[1]);});
    hits.slice(1,3).forEach(function(x){ var g=x.e.go[0]; if(g) add(g[0],g[1]); });
    if(top.genten) add("📜 "+top.genten[0],top.genten[1],"gt");
    if(typeof ARTICLES!=="undefined") ARTICLES.filter(function(a){ var t=norm(a.title+" "+(a.tags||[]).join(" ")); return top.keys.some(function(k){return t.indexOf(norm(k))>=0;}); }).slice(0,3).forEach(function(a){ add("📝 "+a.title,a.url,"ar"); });
    if(typeof SANKOU!=="undefined") SANKOU.filter(function(r){ var t=norm(r.title+" "+r.tana+" "+r.note); return top.keys.some(function(k){return t.indexOf(norm(k))>=0;}); }).slice(0,2).forEach(function(r){ add("📚 "+r.title,r.url,"sk"); });
    var sub=hits.length>1?'<div class="hn-sub">関連：'+hits.slice(1,4).map(function(x){return esc(x.e.keys[0]);}).join("・")+'</div>':"";
    return sayBlock(top.say,top.lens,'<div class="hn-go">'+ls.join("")+'</div>',sub);
  }
  var MISS='ふむ…その言葉は、わしもまだ聞いたことがないのう。じゃが、岩戸ログの道はみな<strong>天の岩戸開き</strong>と<strong>国譲り</strong>、そして<strong>天城</strong>から始まっておる。<div class="hn-go"><a href="iwato-biraki.html">天の岩戸開き</a><a href="kuniyuzuri.html">国譲り</a><a href="index.html#about">天城と三角形</a></div><div class="hn-sub">神さまの名前・地名・できごとでも聞いてみてね。</div>';
  var ASKLINE={about:"スダジイ、この場所のこと教えて！",gods:"ここの神さまたちは、どんな関係なの？",nearby:"この近くには、どんな伝承があるの？",hint:"謎を解くヒントがほしいな…",next:"スダジイ、次はどこへ行けばいい？"};

  /* ---------- うさぎの部品 ---------- */
  function rabbit(extra){ return '<span class="hn-body'+(extra||"")+'" data-state="float"><img class="hn-rabbit" src="'+IMG("normal")+'" alt="ひなた" width="420" height="420"><span class="hn-stars"></span></span>'; }
  var bodies=[];
  function setFace(body,face){ var img=body.querySelector(".hn-rabbit"); var src=IMG(face); if(img.getAttribute("src")===src) return; img.setAttribute("src",src); if(!reduce){img.classList.remove("swap"); void img.offsetWidth; img.classList.add("swap");} }
  function setState(body,state,face,ms){
    clearTimeout(body._t); body.dataset.state=state; if(face) setFace(body,face);
    if(ms) body._t=setTimeout(function(){ body.dataset.state="float"; setFace(body,"normal"); idleTimer(body); },ms);
  }
  function idleTimer(body){ clearTimeout(body._i); body._i=setTimeout(function(){ if(body.dataset.state==="float") body.dataset.state="idle"; },9000); }
  function stars(body,n){
    if(reduce) return; var box=body.querySelector(".hn-stars"); n=n||10;
    for(var i=0;i<n;i++){ var s=document.createElement("i"); s.className="hn-star"; var a=Math.PI*2*i/n+Math.random()*.5, r=38+Math.random()*30;
      s.style.setProperty("--dx",Math.cos(a)*r+"px"); s.style.setProperty("--dy",Math.sin(a)*r-10+"px"); s.style.animationDelay=(Math.random()*.15)+"s";
      box.appendChild(s); setTimeout(function(x){return function(){x.remove();};}(s),1300); }
  }
  function all(fn){ bodies.forEach(fn); }

  /* ---------- 会話 ---------- */
  function build(root,opt){
    root.innerHTML='<div class="hn-box">'+(opt.close?'<button class="hn-close" type="button" aria-label="とじる">×</button>':'')+
      (opt.scene?'<div class="hn-scene"><img src="'+BASE+'assets/images/hn-duo.webp" alt="ひなたとスダジイ"><p>ぼくは<strong>ひなた</strong>。むかし、因幡の海辺で泣いていたところを、<strong>大国主様</strong>に助けてもらった白うさぎだよ。大好きな大国主様の国の記憶をたどって旅をしているんだ。わからないことは、何千年も房総を見守ってきた大スダジイの精、<strong>スダジイ</strong>が教えてくれるよ！</p></div>'
        :'<div class="hn-top">'+rabbit()+'<img class="hn-top-sd" src="'+BASE+'assets/images/sudajii-face.webp" alt="スダジイ"><div class="hn-name"><b>ひなた と スダジイ</b><span>白うさぎと、何でも知っている大スダジイの精</span></div></div>')+
      '<div class="hn-log" aria-live="polite"><div class="hn-a">'+md(opt.scene?"今日はどこを探検する？ 気になることを聞いてね。スダジイに聞いてみるよ！":(P.greet||HINATA_DEFAULT.greet)[0]+" 気になることがあったら、スダジイに聞いてみるね！")+'</div></div>'+
      '<div class="hn-choices">'+HINATA_CHOICES.map(function(c){return '<button type="button" data-k="'+c[0]+'">'+esc(c[1])+'</button>';}).join("")+'</div>'+
      (opt.scene?'<div class="hn-chips">'+HINATA_CHIPS.map(function(c){return '<button type="button">'+esc(c)+'</button>';}).join("")+'</div>':'')+
      '<form class="hn-form"><input type="text" placeholder="例：アマテラスは誰？ 鹿島の神は？" aria-label="ひなたに質問する"><button type="submit">聞く</button></form>'+
      '<div class="hn-foot"><span>ひなたはサイトの中の地図をたよりに案内します。中身は各ページと原典で確かめてね。</span>'+(opt.close?'<button type="button" class="hn-hide">ひなたを隠す</button>':'')+'</div></div>';
    var log=root.querySelector(".hn-log"), input=root.querySelector("input"), body=root.querySelector(".hn-body");
    if(body){ bodies.push(body); body.addEventListener("click",function(){ tap(body); }); body.style.pointerEvents="auto"; }
    function push(q,html,face){
      log.insertAdjacentHTML("beforeend",'<div class="hn-a hn-dlg">'+html+'</div>');
      var last=log.lastElementChild, go=function(){ last.scrollIntoView({block:"start",behavior:reduce?"auto":"smooth"}); };
      setTimeout(go,30); last.querySelectorAll("img").forEach(function(im){ im.addEventListener("load",function(){ log.scrollTop=Math.min(log.scrollTop,log.scrollHeight); }); });
      var b=body||fabBody; if(face==="miss") setState(b,"think","think",1800); else { setState(b,"joy","excited",1400); stars(b,8); }
    }
    function think(){ var b=body||fabBody; setState(b,"think","think"); }
    function ask(q){ q=String(q||"").trim(); if(!q) return; input.value=""; think();
      var ctx={page:page,title:document.title};
      var run=window.HINATA_AI?Promise.resolve().then(function(){return window.HINATA_AI(q,ctx);}).catch(function(){return null;}):Promise.resolve(null);
      run.then(function(ai){ setTimeout(function(){ var h=ai||kbAnswer(q); push(q,dialog("スダジイ、「"+q+"」ってなあに？",h||MISS,!h),h?"ok":"miss"); },reduce?0:450); });
    }
    root.querySelector("form").addEventListener("submit",function(e){e.preventDefault();ask(input.value);});
    root.querySelectorAll(".hn-chips button").forEach(function(b){b.addEventListener("click",function(){ask(b.textContent);});});
    root.querySelectorAll(".hn-choices button").forEach(function(b){b.addEventListener("click",function(){
      var a=pick(b.dataset.k); think();
      setTimeout(function(){ push(b.textContent,dialog(ASKLINE[b.dataset.k]||b.textContent,sayBlock(a.say,null,links(a.go))),"ok"); },reduce?0:350);
    });});
    var hide=root.querySelector(".hn-hide"); if(hide) hide.addEventListener("click",function(){ setHidden(true); closeSheet(); });
    return {ask:ask,input:input,body:body};
  }

  /* ---------- 右下のひなた・吹き出し・パネル ---------- */
  var fab=document.createElement("button"); fab.type="button"; fab.className="hn-fab"; fab.setAttribute("aria-label","ひなたに聞く");
  fab.innerHTML=rabbit();
  var bubble=document.createElement("div"); bubble.className="hn-bubble"; bubble.setAttribute("role","status");
  var dim=document.createElement("div"); dim.className="hn-dim";
  var sheet=document.createElement("div"); sheet.className="hn-sheet"; sheet.setAttribute("role","dialog"); sheet.setAttribute("aria-label","ひなたとの会話");
  document.body.appendChild(dim); document.body.appendChild(sheet); document.body.appendChild(bubble); document.body.appendChild(fab);
  var fabBody=fab.querySelector(".hn-body"); bodies.push(fabBody); idleTimer(fabBody);
  var api=build(sheet,{close:true});

  function tap(body){ setState(body,"hop",null,700); }
  function openSheet(){ hideBubble(); sheet.classList.add("open"); dim.classList.add("open"); if(api.body) setState(api.body,"hop","happy",900); }
  function closeSheet(){ sheet.classList.remove("open"); dim.classList.remove("open"); }
  fab.addEventListener("click",function(){ tap(fabBody); setTimeout(openSheet,reduce?0:250); });
  dim.addEventListener("click",closeSheet);
  sheet.querySelector(".hn-close").addEventListener("click",closeSheet);
  sheet.addEventListener("click",function(e){ if(e.target.closest("a")) closeSheet(); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeSheet(); });
  bubble.addEventListener("click",openSheet);

  var bt;
  function say(text,face,ms){
    if(document.documentElement.classList.contains("hn-hidden")) return;
    bubble.innerHTML=md(text)+'<small>タップして話そう</small>'; bubble.classList.add("show");
    setState(fabBody,face==="think"?"think":"joy",face||"happy",1400); if(face==="excited") stars(fabBody,10);
    clearTimeout(bt); bt=setTimeout(hideBubble,ms||6500);
  }
  function hideBubble(){ bubble.classList.remove("show"); }

  /* ---------- 表示・非表示 ---------- */
  function setHidden(h){ document.documentElement.classList.toggle("hn-hidden",h); try{ localStorage.setItem("hinata-hidden",h?"1":""); }catch(e){} syncToggle(); }
  try{ if(localStorage.getItem("hinata-hidden")) document.documentElement.classList.add("hn-hidden"); }catch(e){}
  var tg=document.createElement("button"); tg.type="button"; tg.className="hn-toggle";
  function syncToggle(){ tg.textContent=document.documentElement.classList.contains("hn-hidden")?"🐇 ひなたを表示する":"🐇 ひなたを隠す"; }
  tg.addEventListener("click",function(){ setHidden(!document.documentElement.classList.contains("hn-hidden")); });
  syncToggle();
  function placeToggle(){ var f=document.getElementById("site-foot"); if(f&&f.children.length&&!tg.isConnected){ var w=document.createElement("p"); w.style.textAlign="center"; w.appendChild(tg); f.appendChild(w); } }
  placeToggle(); setTimeout(placeToggle,300);

  /* ---------- ページ内のひなた（<div id="hinata"></div>） ---------- */
  var inline=document.getElementById("hinata");
  if(inline){ inline.classList.add("hn-inline"); build(inline,{scene:true});
    if("IntersectionObserver" in window){ new IntersectionObserver(function(es){ fab.style.visibility=es[0].isIntersecting?"hidden":""; if(es[0].isIntersecting) hideBubble(); }).observe(inline); } }

  /* ---------- 最初のあいさつ（ページごとに1回／その後ときどき） ---------- */
  var greets=(P.greet||HINATA_DEFAULT.greet).slice(), gi=0, shown=0;
  var key="hn-greet-"+page, first=true; try{ first=!sessionStorage.getItem(key); sessionStorage.setItem(key,"1"); }catch(e){}
  if(!inline){
    setTimeout(function(){ if(first){ say(greets[gi++%greets.length],"happy"); shown++; } },1400);
    setInterval(function(){ if(document.hidden||shown>=3||sheet.classList.contains("open")) return; if(fabBody.dataset.state!=="idle") return; say(greets[gi++%greets.length],shown%2?"think":"surprise",5500); shown++; },50000);
  }

  /* ---------- 見えていないときは動きを止める ---------- */
  document.addEventListener("visibilitychange",function(){ document.documentElement.classList.toggle("hn-bg",document.hidden); });

  /* ---------- スクロールでふわっと現れる ---------- */
  if(!reduce && "IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("is-in"); io.unobserve(e.target); } }); },{rootMargin:"0px 0px -8% 0px"});
    var mark=function(){ document.querySelectorAll(".card,.topic,.fig,.tp-wide,.src-group,.closings li,.points li").forEach(function(el){
      if(el.classList.contains("reveal")) return; var r=el.getBoundingClientRect(); if(r.top<innerHeight*0.92) return; el.classList.add("reveal"); io.observe(el); }); };
    mark(); setTimeout(mark,600);
  }

  /* ---------- ほかのページから使える窓口 ---------- */
  window.Hinata={
    say:function(t,face){ say(t,face||"happy"); },
    celebrate:function(t){ all(function(b){ setState(b,"joy","excited",1500); stars(b,14); }); if(t) say(t,"excited"); },
    think:function(){ all(function(b){ setState(b,"think","think",2000); }); },
    open:openSheet, close:closeSheet, ask:function(q){ openSheet(); api.ask(q); },
    hide:function(){ setHidden(true); }, show:function(){ setHidden(false); }
  };
})();
