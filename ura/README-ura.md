# 裏岩戸（封印された記憶）の制作フォルダ

```
ura/daihon/        台本（.md）。ここに置いた台本がページの演目になる
ura/facts/         事実台帳 facts.yaml・stoplist.txt・読み辞書 yomi.yaml
ura/tools/         変換と点検の道具
ura/episodes.js    ページが読むデータ（convert.py が作る）
ura/img/           立ち絵・背景
```

## 台本を足す・直したとき

```bash
pip install pyyaml fugashi unidic-lite
python3 ura/tools/validate.py ura/daihon/台本.md --facts ura/facts/facts.yaml --stoplist ura/facts/stoplist.txt
python3 ura/tools/convert.py      # episodes.js と facts/yomi_check.md を作り直す
```

1. **validate.py**：台帳に無い固有名詞・年号・和暦の誤りを止める（事実の点検）
2. **convert.py**：台詞を語り部に割り当て、読み上げ用の読みを付ける
3. **facts/yomi_check.md**：読みの点検表。「読みが未登録の語」が0件になるまで `facts/yomi.yaml` に読みを足す

## 読み（yomi.yaml）

読み上げのときだけ、固有名詞をカタカナに置き換えてから声にする。字幕は漢字のまま。
「対馬」を「タイウマ」と読むような、読み上げ側の読み間違いをここで防ぐ。

- 優先順位は yomi.yaml ＞ 台帳の reading
- どちらにも無い固有名詞は読みを付けず、点検表の「未登録」に出る
- 機械（UniDic）の推測読みは参考として表に載せるだけで、読み上げには使わない
  （試したところ「日本書紀＝ニッポンショキ」「経津主＝キョウツヌシ」「天之御中主神＝…ノシン」と外れた）
- 同じ字で読みが変わる所は文ごと登録する（例：`上野の寛永寺: うえののかんえいじ` と `上野: こうずけ`）
- `# 要確認` の読みは、現地の表記や由緒で確かめてから印を外す

## AIの声（ElevenLabs）

1. ElevenLabs のサイトで声を作り（Voice Design）、気に入った声を保存して「Voice ID」を控える
2. GitHub の Settings → Secrets and variables → Actions に `ELEVENLABS_API_KEY` を登録する（キーはここだけに置く）
3. Actions → 「裏岩戸の声を作る」→ Run workflow。Voice ID・回（bukkyo＝第1話）・話者（kato）・上限（試しは10）を入れて実行
4. できた MP3 は `ura/voice/` に保存され、ページの「声：AI」で流れる。同じ文は二度作らない
5. 読み上げる文は読み辞書を通した「読み上げ用」の文。台詞を直すと、その台詞だけ古い音声は使われなくなる

ページの「声」ボタンは「切 → AI → 端末」の順に切り替わる。AIの声が無い台詞は端末の声で読む（比べられるように端末の声も残してある）。

## VOICEVOX の声（無料）

- GitHub の Actions →「裏岩戸の声を作る（VOICEVOX）」→ Run workflow
  - mode=sample：候補の声を作る。`ura-voice-samples.html` で聞き比べる
  - mode=lines：台詞の音声を作る（回・話者・上限を指定。all で全部）
- 配役は `ura/voice/voicevox.yaml`。声の名前・スタイル・速さ・高さを変えたら、その声の台詞は作り直しになる
- ページでは台詞の下に「VOICEVOX:声の名前」のクレジットが出る。声ごとの利用規約は公式サイトで確かめる
