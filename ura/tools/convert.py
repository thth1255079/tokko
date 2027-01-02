"""台本(.md)を再生ページ用のデータ(episodes.js)に変換する。

台詞の言葉は変えない。変えるのは
  - 話し手(A=語り手キャラ / B=九尾の狐)
  - 一人称「僕」をキャラの一人称に
  - 表情(台詞の形から自動で推定。手で直すこともできる)
だけ。
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

# 回の並びと、聞き手(B)の配役。語り手(A)はいつもカトウさん。
EPISODES = [
    ("bukkyo",    "gozu"),
    ("tsukuyomi", "bikuni"),
    ("sado",      "biwa"),
    ("tenki",     "gozu"),
    ("fuin",      "kitsune"),
    ("shinno",    "kitsune"),
    ("hoshi",     "gozu"),
    ("tsurugi",   "biwa"),
    ("ise",       "bikuni"),
    ("inoue",     "biwa"),
    ("ane",       "bikuni"),
    ("magata",    "gozu"),
    ("seoritsu",  "bikuni"),
]

# 各回の冒頭に足すカトウさんの決まり文句（台本には無い演出。add=True で印を付ける）
OPENING = "どうも、藤原の一味、カトウです。今日も歴史の裏側をのぞいていきましょう。"

# あいさつの二言目（熊楠派の口癖）。回の中身に合うものを選ぶ。これも台本に無い演出。
KUMAGUSU = {
    "fujiwara": "僕、藤原の一味なんですけど、思想的には熊楠派なんですよね。",
    "jinja": "神社って、建物だけじゃないんですよ。森も地形も、そこに暮らしてきた人たちの記憶も含めて神社なんです。",
    "sensei": "熊楠先生だったら、これをどう考えただろう。そんなことを思いながら、今日も調べてきました。",
}
SECOND = {
    "bukkyo": "sensei", "tsukuyomi": "sensei", "tenki": "sensei", "fuin": "sensei", "ise": "sensei",
    "sado": "fujiwara", "inoue": "fujiwara", "shinno": "fujiwara",
    "ane": "jinja", "hoshi": "jinja", "magata": "jinja", "tsurugi": "jinja", "seoritsu": "sensei",
}

PRONOUN = {"kato": "僕", "gozu": "俺", "bikuni": "わたし", "biwa": "私", "kitsune": "わらわ"}


def kato_emotion(t):
    """カトウさんだけが持つ表情（地図・疑う・調べる・笑う）。当てはまらなければ None。"""
    if re.search(r"[!！][?？]|^(えっ|うわ)", t):
        return None
    if re.search(r"地図|方位|方角|線の上|線に乗|座標|位置関係|［L1", t):
        return "map"
    if re.search(r"断定|言い切れ|言えません|言いません|星なし|確かめ|確定できない|盛らない|書いてない|書いてありません|書かれてない", t):
        return "doubt"
    if re.search(r"原文|史料|記録|調べ|記事|写本", t):
        return "research"
    if re.search(r"(そこです|そこなんです|いいですね|うまいこと|でしょう[。．]?$)", t):
        return "laugh"
    return None


def emotion(text, role):
    t = text.replace("**", "")
    if role == "A":
        e = kato_emotion(t)
        if e:
            return e
    if re.search(r"[!！][?？]|^(えっ|え、|え!|うわ|出た|待って)", t) or t.endswith(("!", "！")):
        return "surprise"
    if t.startswith("……") or t == "……。":
        return "think"
    if re.search(r"(そこです|そこなんです|盛らない|いいですね|うまいこと|名言)", t):
        return "smile"
    if t.endswith(("?", "？")):
        return "think" if role == "B" else "doubt"
    if "**" in text:
        return "explain"
    return "normal"


def convert(path, guest):
    lines = path.read_text(encoding="utf-8").splitlines()
    title = lines[0].lstrip("# ").strip()
    m = re.match(r"【(.+?)】\s*(.+)", title)
    genre, title = (m.group(1), m.group(2)) if m else ("", title)
    main, _, sub = title.partition(" — ")
    ep = {"genre": genre, "title": main.strip(), "sub": sub.strip(), "guest": guest,
          "length": "", "notes": [], "chapters": []}
    chap = None
    last = None
    for raw in lines[1:]:
        s = raw.strip()
        if s.startswith("## 制作メモ"):
            break
        if not s or s == "---":
            continue
        if s.startswith("**尺の目安"):
            ep["length"] = re.sub(r"\*\*|尺の目安[:：]", "", s).split("／")[0]
            continue
        if s.startswith("※"):
            if "名前は差し替え" not in s:
                ep["notes"].append(s.lstrip("※ ").strip())
            continue
        h = re.match(r"##\s*【([\d:]+)】\s*(.+)", s)
        if h:
            chap = {"time": h.group(1), "title": h.group(2).strip(), "lines": []}
            if not ep["chapters"]:
                chap["lines"].append({"k": "line", "who": "kato", "t": OPENING, "e": "joy", "add": True})
                if SECOND.get(path.stem):
                    chap["lines"].append({"k": "line", "who": "kato", "t": KUMAGUSU[SECOND[path.stem]], "e": "explain", "add": True})
            ep["chapters"].append(chap)
            last = None
            continue
        if chap is None:
            continue
        if re.fullmatch(r"[（(](タイトル|エンド)[）)]", s):
            chap["lines"].append({"k": "title" if "タイトル" in s else "end"})
            continue
        sp = re.match(r"\*\*(A|B)\*\*[:：]\s*(.*)", s)
        if sp:
            role, text = sp.group(1), sp.group(2)
        elif last:
            role, text = last, s  # 前の話し手の続きの行
        else:
            continue
        who = "kato" if role == "A" else guest
        text = text.replace("僕", PRONOUN[who])
        item = {"k": "line", "who": who, "t": text, "e": emotion(text, role)}
        if "［L1" in text:
            item["l1"] = True
        chap["lines"].append(item)
        last = role
    return ep


def main():
    from yomi import Reader
    rd = Reader()
    data = []
    for key, guest in EPISODES:
        ep = convert(ROOT / "daihon" / f"{key}.md", guest)
        ep["id"] = key
        for c in ep["chapters"]:
            for l in c["lines"]:
                if l["k"] == "line":
                    y = rd.read(l["t"], key)
                    if y != l["t"]:
                        l["y"] = y   # 読み上げ用（固有名詞をカタカナに）
        n = sum(1 for c in ep["chapters"] for l in c["lines"] if l["k"] == "line")
        print(f"{key:10s} {guest:7s} 章{len(ep['chapters']):2d} 台詞{n:4d}  {ep['title']}")
        data.append(ep)
    js = "window.URA_EPISODES = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (ROOT / "episodes.js").write_text(js, encoding="utf-8")
    (ROOT / "facts" / "yomi_check.md").write_text(rd.report(), encoding="utf-8")
    print("episodes.js と facts/yomi_check.md を書きました")


if __name__ == "__main__":
    main()
