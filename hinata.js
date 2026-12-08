/* =========================================================
   ひなた ― 岩戸ログの道案内
   ---------------------------------------------------------
   質問を入れると、サイトのどこを見ればいいかを答えます。
   考え方の土台は「天の岩戸開き」「国譲り」「天城を中心に見る」の3つ。

   ■ 答えを足したいとき
     下の HINATA_KB に { } をひとつ足します。
       keys  … この言葉が質問に入っていたら反応する（ひらがな・カタカナ・漢字いろいろ書いておく）
       say   … ひなたのひとこと
       lens  … 「岩戸・国譲り・天城から見ると」の一文（なくてもOK）
       go    … 見てほしいページ [ "ボタンの文字", "リンク先" ] をいくつでも
       genten… 原典で確かめる場所（なくてもOK）
     **太字** が使えます。
   ※ articles.js の記事と sankou.js の参考棚も自動で探します。
   ========================================================= */

const HINATA_KB = [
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
const HINATA_CHIPS = ["はじめて来ました","天城ってなに？","天の岩戸開きって？","国譲りって本当に譲ったの？","アマテラスは誰？","ツクヨミの謎","地震と神話","岩戸閉めって？","艮の金神って？","千葉に何がある？","原典を読みたい"];

/* =========================================================
   ここから下は仕組み（ふだんは触らなくて大丈夫）
   ========================================================= */
(function(){
  var FACE = '<svg viewBox="0 0 200 200" aria-hidden="true">'+
    '<g class="h-rays" fill="#FFC24A">'+Array.from({length:12},function(_,i){var a=i*Math.PI/6,x=100+Math.cos(a)*82,y=104+Math.sin(a)*82;return '<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="9" ry="16" transform="rotate('+(i*30+90)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';}).join("")+'</g>'+
    '<circle cx="100" cy="104" r="68" fill="#FFD98A" stroke="#F0A03A" stroke-width="4"/>'+
    '<path d="M60 58 q40 -30 80 0 q-40 16 -80 0z" fill="#C8402B"/>'+
    '<circle cx="100" cy="52" r="7" fill="#FFF3C4"/>'+
    '<g class="h-eyes"><circle cx="78" cy="102" r="9" fill="#3A2A4A"/><circle cx="81" cy="99" r="3" fill="#fff"/>'+
    '<circle cx="122" cy="102" r="9" fill="#3A2A4A"/><circle cx="125" cy="99" r="3" fill="#fff"/></g>'+
    '<path d="M86 126 q14 14 28 0" stroke="#8A2B3A" stroke-width="6" fill="none" stroke-linecap="round"/>'+
    '<ellipse cx="62" cy="122" rx="11" ry="7" fill="#FF9F8A" opacity=".6"/><ellipse cx="138" cy="122" rx="11" ry="7" fill="#FF9F8A" opacity=".6"/>'+
    '<g transform="translate(150 150) rotate(-12)"><circle r="20" fill="#fff" stroke="#5B3FD0" stroke-width="4"/>'+
    '<path d="M0 -13 L4.5 0 L0 13 L-4.5 0z" fill="#F0703A"/><path d="M0 0 L4.5 0 L0 13 L-4.5 0z" fill="#5B3FD0"/></g></svg>';

  var css = ''+
  '.hn-box{background:linear-gradient(160deg,#fff7e3,#ffeccc);border-radius:20px;padding:18px 16px;box-shadow:0 8px 24px rgba(160,100,30,.15)}'+
  '.hn-top{display:flex;gap:12px;align-items:center}'+
  '.hn-face{flex:0 0 74px;width:74px;height:74px}.hn-face svg{width:100%;height:100%}'+
  '.hn-face .h-rays{transform-origin:100px 104px;animation:hnSpin 40s linear infinite}'+
  '@keyframes hnSpin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.hn-face .h-rays{animation:none}}'+
  '.hn-name b{font-size:1.1rem;color:#c8402b}.hn-name span{display:block;font-size:.78rem;color:#8a6a3a}'+
  '.hn-log{margin:14px 0 10px;display:flex;flex-direction:column;gap:10px;max-height:56vh;overflow-y:auto;padding:2px}'+
  '.hn-q{align-self:flex-end;background:#5b3fd0;color:#fff;border-radius:16px 16px 4px 16px;padding:8px 12px;font-size:.92rem;max-width:85%}'+
  '.hn-a{align-self:flex-start;background:#fff;border-radius:4px 16px 16px 16px;padding:12px 14px;font-size:.93rem;line-height:1.8;color:#3a2f26;box-shadow:0 2px 8px rgba(0,0,0,.06);max-width:96%}'+
  '.hn-a strong{color:#c8402b}'+
  '.hn-lens{margin:.6rem 0 0;padding:.5rem .7rem;background:#fff6dd;border-left:4px solid #f0a03a;border-radius:6px;font-size:.86rem}'+
  '.hn-lens i{font-style:normal;font-weight:bold;color:#b06a1a;display:block;font-size:.76rem}'+
  '.hn-go{display:flex;flex-wrap:wrap;gap:6px;margin-top:.7rem}'+
  '.hn-go a{display:inline-block;padding:.35rem .75rem;border-radius:99px;background:#f0703a;color:#fff;text-decoration:none;font-size:.85rem;font-weight:bold}'+
  '.hn-go a.gt{background:#7a5a2a}.hn-go a.ar{background:#3a8fb5}.hn-go a.sk{background:#2f9a7e}'+
  '.hn-sub{font-size:.76rem;color:#8a7a66;margin-top:.6rem}'+
  '.hn-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}'+
  '.hn-chips button{border:1px solid #f0c07a;background:#fffaf0;color:#7a4a1a;border-radius:99px;padding:.3rem .7rem;font-size:.82rem;cursor:pointer}'+
  '.hn-form{display:flex;gap:6px}.hn-form input{flex:1;min-width:0;border:2px solid #f0c07a;border-radius:12px;padding:.6rem .8rem;font-size:16px;background:#fff}'+
  '.hn-form button{border:0;border-radius:12px;background:#c8402b;color:#fff;font-weight:bold;padding:0 1rem;font-size:.95rem}'+
  '.hn-note{font-size:.72rem;color:#a08a6a;margin-top:8px}'+
  '.hn-fab{position:fixed;right:14px;bottom:14px;z-index:900;width:64px;height:64px;border-radius:50%;border:0;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.25);padding:4px;cursor:pointer}'+
  '.hn-fab svg{width:100%;height:100%}.hn-fab span{position:absolute;right:70px;bottom:18px;white-space:nowrap;background:#3a2a4a;color:#fff;font-size:.75rem;padding:.25rem .6rem;border-radius:99px}'+
  '.hn-sheet{position:fixed;inset:auto 0 0 0;z-index:950;max-height:92vh;overflow:auto;padding:10px 10px calc(10px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .3s,visibility .3s;visibility:hidden}'+
  '.hn-sheet.open{transform:none;visibility:visible}.hn-sheet .hn-box{max-width:640px;margin:0 auto;position:relative}'+
  '.hn-close{position:absolute;right:10px;top:10px;border:0;background:#fff;border-radius:50%;width:32px;height:32px;font-size:1.1rem;box-shadow:0 2px 6px rgba(0,0,0,.15)}'+
  '.hn-dim{position:fixed;inset:0;background:rgba(30,20,40,.35);z-index:940;display:none}.hn-dim.open{display:block}';
  var st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);

  var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
  var md=function(s){return esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");};
  var kata=function(s){return s.replace(/[ぁ-ゖ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0x60);});};
  var norm=function(s){return kata(String(s||"").toLowerCase().replace(/\s+/g,""));};

  function answer(q){
    var nq=norm(q), hits=[];
    HINATA_KB.forEach(function(e,i){
      var sc=0; e.keys.forEach(function(k){ var nk=norm(k); if(nk && nq.indexOf(nk)>=0) sc+=nk.length; });
      if(sc>0) hits.push({e:e,sc:sc,i:i});
    });
    hits.sort(function(a,b){return b.sc-a.sc||a.i-b.i;});
    // 記事・参考棚
    var arts=[], refs=[];
    if(typeof ARTICLES!=="undefined") ARTICLES.forEach(function(a){
      var t=norm(a.title+" "+(a.tags||[]).join(" "));
      var m=hits.slice(0,2).some(function(h){return h.e.keys.some(function(k){return t.indexOf(norm(k))>=0;});}) || (nq.length>=2 && t.indexOf(nq)>=0);
      if(m) arts.push(a);
    });
    if(typeof SANKOU!=="undefined") SANKOU.forEach(function(r){
      var t=norm(r.title+" "+r.tana+" "+r.note);
      if(hits.slice(0,1).some(function(h){return h.e.keys.some(function(k){return t.indexOf(norm(k))>=0;});})) refs.push(r);
    });
    var h="";
    if(!hits.length){
      h+="うーん、その言葉はまだ地図に載っていないみたい。でも、岩戸ログの道はぜんぶ<strong>天の岩戸開き</strong>と<strong>国譲り</strong>、そして<strong>天城</strong>から始まっているよ。ここから一緒にたどってみよう！";
      h+='<div class="hn-go"><a href="iwato-biraki.html">天の岩戸開きとは何か</a><a href="kuniyuzuri.html">国譲り神話とは何か</a><a href="index.html#about">天城と三角形</a><a class="gt" href="genten.html">原典を読む</a></div>';
      h+='<div class="hn-sub">ほかの言葉（神さまの名前・地名・できごと）でも聞いてみてね。</div>';
      return h;
    }
    var top=hits[0].e, seen={};
    h+=md(top.say);
    if(top.lens) h+='<div class="hn-lens"><i>岩戸・国譲り・天城から見ると</i>'+md(top.lens)+'</div>';
    var links=[];
    top.go.forEach(function(g){ if(!seen[g[1]]){seen[g[1]]=1; links.push('<a href="'+esc(g[1])+'">'+esc(g[0])+'</a>');} });
    hits.slice(1,3).forEach(function(x){ var g=x.e.go[0]; if(g && !seen[g[1]]){seen[g[1]]=1; links.push('<a href="'+esc(g[1])+'">'+esc(g[0])+'</a>');} });
    if(top.genten) links.push('<a class="gt" href="'+esc(top.genten[1])+'"'+(/^https?:/.test(top.genten[1])?' target="_blank" rel="noopener"':'')+'>📜 '+esc(top.genten[0])+'</a>');
    arts.slice(0,3).forEach(function(a){ links.push('<a class="ar" href="'+esc(a.url)+'" target="_blank" rel="noopener">📝 '+esc(a.title)+'</a>'); });
    refs.slice(0,2).forEach(function(r){ links.push('<a class="sk" href="'+esc(r.url)+'" target="_blank" rel="noopener">📚 '+esc(r.title)+'</a>'); });
    h+='<div class="hn-go">'+links.join("")+'</div>';
    if(hits.length>1) h+='<div class="hn-sub">関連：'+hits.slice(1,4).map(function(x){return esc(x.e.keys[0]);}).join("・")+'</div>';
    return h;
  }

  function build(root, opts){
    root.innerHTML = '<div class="hn-box">'+(opts.close?'<button class="hn-close" aria-label="とじる">×</button>':'')+
      '<div class="hn-top"><div class="hn-face">'+FACE+'</div><div class="hn-name"><b>ひなた</b><span>天城から見る、岩戸ログの道案内</span></div></div>'+
      '<div class="hn-log" aria-live="polite"><div class="hn-a">こんにちは、ひなただよ！気になる<strong>神さま・地名・できごと</strong>を聞いてね。どこを見ればいいか案内するよ。</div></div>'+
      '<div class="hn-chips">'+HINATA_CHIPS.map(function(c){return '<button type="button">'+esc(c)+'</button>';}).join("")+'</div>'+
      '<form class="hn-form"><input type="text" placeholder="例：アマテラスは誰？ 鹿島の神は？" aria-label="ひなたに質問する"><button type="submit">聞く</button></form>'+
      '<p class="hn-note">ひなたはサイトの中の地図をたよりに道案内します。くわしい中身は各ページと原典で確かめてね。</p></div>';
    var log=root.querySelector(".hn-log"), input=root.querySelector("input");
    function ask(q){ q=q.trim(); if(!q) return;
      log.insertAdjacentHTML("beforeend",'<div class="hn-q">'+esc(q)+'</div><div class="hn-a">'+answer(q)+'</div>');
      log.scrollTop=log.scrollHeight; input.value=""; }
    root.querySelector("form").addEventListener("submit",function(e){e.preventDefault();ask(input.value);});
    root.querySelectorAll(".hn-chips button").forEach(function(b){b.addEventListener("click",function(){ask(b.textContent);});});
    return {ask:ask, input:input};
  }

  // ページ内に置く場合（<div id="hinata"></div>）
  var inline=document.getElementById("hinata");
  if(inline) build(inline,{});

  // どのページにも出る、右下のひなた
  var fab=document.createElement("button"); fab.className="hn-fab"; fab.setAttribute("aria-label","ひなたに聞く");
  fab.innerHTML=FACE+'<span>ひなたに聞く</span>';
  var dim=document.createElement("div"); dim.className="hn-dim";
  var sheet=document.createElement("div"); sheet.className="hn-sheet"; sheet.setAttribute("role","dialog");
  document.body.appendChild(dim); document.body.appendChild(sheet); document.body.appendChild(fab);
  var api=build(sheet,{close:true});
  function open(){sheet.classList.add("open");dim.classList.add("open");setTimeout(function(){api.input.focus();},300);}
  function close(){sheet.classList.remove("open");dim.classList.remove("open");}
  fab.addEventListener("click",open); dim.addEventListener("click",close);
  sheet.querySelector(".hn-close").addEventListener("click",close);
  sheet.addEventListener("click",function(e){ if(e.target.tagName==="A") close(); });
  if(inline){ // トップでは、ページ内のひなたが見えている間は右下を隠す
    var io=new IntersectionObserver(function(es){fab.style.display=es[0].isIntersecting?"none":"";});
    io.observe(inline);
  }
  setTimeout(function(){var s=fab.querySelector("span"); if(s) s.style.display="none";},6000);
})();
