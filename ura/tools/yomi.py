#!/usr/bin/env python3
"""
yomi.py — 読み上げ用の「読み」を作り、読み間違えそうな語を洗い出す

    python3 ura/tools/yomi.py            # 全台本を調べて ura/facts/yomi_check.md を書く

読みの優先順位（上が勝つ）
  1. ura/facts/yomi.yaml      人が決めた読み（ここを直せば必ずその読みになる）
  2. facts.yaml の reading     台帳に書いてある読み
  どちらにも無い固有名詞は「未登録」として点検表に出す。
  機械の推測読み(UniDic)は表に添えるだけで、読み上げには使わない
  （「日本書紀＝ニッポンショキ」「経津主＝キョウツヌシ」のように外れるため）。

読み上げ用の文では、固有名詞をカタカナにしてから音声にする。
「対馬」が「タイウマ」になるような、読み上げ側の読み間違いをここで防ぐ。
表示する文（字幕）は漢字のまま変えない。
"""
import pathlib
import re
import sys
from collections import defaultdict

import yaml
import fugashi

ROOT = pathlib.Path(__file__).resolve().parent.parent
TAGGER = fugashi.Tagger()


def to_kata(s):
    return "".join(chr(ord(c) + 0x60) if "ぁ" <= c <= "ゖ" else c for c in s)


def load_dict():
    """人の決めた読み(yomi.yaml) と 台帳の reading をまとめる。"""
    d = {}
    facts = yaml.safe_load((ROOT / "facts" / "facts.yaml").read_text(encoding="utf-8"))
    for key, items in facts.items():
        if key.split("_")[0] not in ("people", "deities", "places", "terms") or not items:
            continue
        for e in items:
            if isinstance(e, dict) and e.get("reading"):
                d[e["name"]] = (to_kata(e["reading"]), "台帳")
    p = ROOT / "facts" / "yomi.yaml"
    if p.exists():
        for k, v in (yaml.safe_load(p.read_text(encoding="utf-8")) or {}).items():
            d[str(k)] = (to_kata(str(v)), "読み辞書")
    return d


KANJI = re.compile(r"[\u3400-\u9fff々〆]")


def tok_kana(w):
    """1語の読み。漢字を含まない語(数字・カタカナ・英字)はそのまま。漢字で読めなければ None。"""
    k = w.feature.kana
    if k not in (None, "*"):
        return k
    return None if KANJI.search(w.surface) else w.surface


def plain(t):
    t = t.replace("**", "")
    t = re.sub(r"［L1[^］]*］", "ここは方位計算の数値が入ります。", t)
    return t


class Reader:
    def __init__(self):
        self.d = load_dict()
        self.words = sorted(self.d, key=len, reverse=True)
        self.log = defaultdict(lambda: {"n": 0, "eps": set()})

    def note(self, surface, reading, src, ep):
        k = (surface, reading, src)
        self.log[k]["n"] += 1
        self.log[k]["eps"].add(ep)

    def read(self, text, ep=""):
        """読み上げ用の文を返す。"""
        t = plain(text)
        # 1) 辞書・台帳の語を先に置き換える（長い語から）
        marks = []
        for w in self.words:
            if w in t:
                r, src = self.d[w]
                self.note(w, r, src, ep)
                t = t.replace(w, f"{len(marks)}")
                marks.append(r)
        # 2) 残りは形態素解析。固有名詞か、読めない語を含む名詞のつながりをカタカナに
        out, run, flag = [], [], False

        def flush():
            nonlocal run, flag
            if not run:
                return
            surf = "".join(w.surface for w in run)
            if flag and KANJI.search(surf):
                # 辞書に無い固有名詞は漢字のまま読ませ、点検表に「未登録」で出す。
                # 自動の読みは参考として表に載せるだけで、読み上げには使わない。
                kana = [tok_kana(w) for w in run]
                hint = "" if any(k is None for k in kana) else "".join(kana)
                self.note(surf, hint, "未登録", ep)
                out.append(surf)
            else:
                out.append(surf)
            run, flag = [], False

        for part in re.split(r"(\d+)", t):
            m = re.fullmatch(r"(\d+)", part)
            if m:
                flush()
                out.append(marks[int(m.group(1))])
                continue
            for w in TAGGER(part):
                f = w.feature
                if f.pos1 == "名詞" and f.pos2 in ("固有名詞", "普通名詞", "数詞"):
                    run.append(w)
                    if f.pos2 == "固有名詞" or tok_kana(w) is None:
                        flag = True
                else:
                    flush()
                    out.append(w.surface)
            flush()
        return "".join(out)

    def report(self):
        by = defaultdict(list)
        for (s, r, src), v in self.log.items():
            by[src].append((s, r, v["n"], sorted(v["eps"])))
        L = ["# 読みの点検表", "",
             "読み上げの前に、固有名詞の読みを確かめるための表です。",
             "間違いを見つけたら `ura/facts/yomi.yaml` に `語: よみ` の1行を足してください。次の変換からその読みになります。", ""]
        sections = [("未登録", "読みが未登録の語（右の読みは機械の推測。正しければそのまま、違えば直して yomi.yaml へ）"),
                    ("読み辞書", "yomi.yaml で読んだ語"),
                    ("台帳", "台帳の reading で読んだ語")]
        for key, title in sections:
            rows = sorted(by.get(key, []), key=lambda x: -x[2])
            L += [f"## {title}  {len(rows)}語", ""]
            if not rows:
                L += ["なし", ""]
                continue
            L += ["| 語 | 読み | 回数 | 回 |", "|---|---|---:|---|"] if key != "未登録" else ["| 語 | 機械の推測 | 回数 | 回 |", "|---|---|---:|---|"]
            for s, r, n, eps in rows:
                L.append(f"| {s} | {r or '？'} | {n} | {' '.join(eps)} |")
            L.append("")
        return "\n".join(L)


if __name__ == "__main__":
    sys.path.insert(0, str(ROOT / "tools"))
    import convert
    rd = Reader()
    for key, narrator in convert.EPISODES:
        ep = convert.convert(ROOT / "daihon" / f"{key}.md", narrator)
        for c in ep["chapters"]:
            for l in c["lines"]:
                if l["k"] == "line":
                    rd.read(l["t"], key)
    (ROOT / "facts" / "yomi_check.md").write_text(rd.report(), encoding="utf-8")
    print("ura/facts/yomi_check.md を書きました")
