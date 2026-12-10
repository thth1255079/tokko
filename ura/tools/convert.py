"""台本(.md)を再生ページ用のデータ(episodes.js)に変換する。

台詞の言葉は変えない。変えるのは
  - 話し手(A=語り手キャラ / B=九尾の狐)
  - 一人称「僕」をキャラの一人称に
  - 表情(台詞の形から自動で推定。手で直すこともできる)
だけ。
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

# 回の並びと、語り手(A)の配役。Bはいつも九尾の狐。
EPISODES = [
    ("bukkyo",    "gozu"),
    ("tsukuyomi", "bikuni"),
    ("sado",      "biwa"),
    ("tenki",     "gozu"),
    ("fuin",      "gozu"),
    ("shinno",    "biwa"),
    ("hoshi",     "gozu"),
    ("tsurugi",   "biwa"),
    ("ise",       "bikuni"),
    ("inoue",     "biwa"),
    ("ane",       "bikuni"),
    ("magata",    "gozu"),
]

PRONOUN = {"gozu": "俺", "bikuni": "わたし", "biwa": "私", "kitsune": "わらわ"}


def emotion(text, role):
    t = text.replace("**", "")
    if re.search(r"[!！][?？]|^(えっ|え、|え!|うわ|出た|待って)", t) or t.endswith(("!", "！")):
        return "surprise"
    if t.startswith("……") or t == "……。":
        return "think"
    if re.search(r"(そこです|そこなんです|盛らない|いいですね|うまいこと|名言)", t):
        return "smile"
    if t.endswith(("?", "？")):
        return "think" if role == "B" else "explain"
    if "**" in text:
        return "explain"
    return "normal"


def convert(path, narrator):
    lines = path.read_text(encoding="utf-8").splitlines()
    title = lines[0].lstrip("# ").strip()
    m = re.match(r"【(.+?)】\s*(.+)", title)
    genre, title = (m.group(1), m.group(2)) if m else ("", title)
    main, _, sub = title.partition(" — ")
    ep = {"genre": genre, "title": main.strip(), "sub": sub.strip(), "narrator": narrator,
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
        who = narrator if role == "A" else "kitsune"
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
    for key, narrator in EPISODES:
        ep = convert(ROOT / "daihon" / f"{key}.md", narrator)
        ep["id"] = key
        for c in ep["chapters"]:
            for l in c["lines"]:
                if l["k"] == "line":
                    y = rd.read(l["t"], key)
                    if y != l["t"]:
                        l["y"] = y   # 読み上げ用（固有名詞をカタカナに）
        n = sum(1 for c in ep["chapters"] for l in c["lines"] if l["k"] == "line")
        print(f"{key:10s} {narrator:7s} 章{len(ep['chapters']):2d} 台詞{n:4d}  {ep['title']}")
        data.append(ep)
    js = "window.URA_EPISODES = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (ROOT / "episodes.js").write_text(js, encoding="utf-8")
    (ROOT / "facts" / "yomi_check.md").write_text(rd.report(), encoding="utf-8")
    print("episodes.js と facts/yomi_check.md を書きました")


if __name__ == "__main__":
    main()
