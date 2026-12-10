#!/usr/bin/env python3
"""
validate.py — 台本を事実台帳と突き合わせる

    python3 scripts/validate.py 台本.md

  1. 形態素解析で固有名詞を抽出し、台帳に無いものを列挙  ← ハルシネーション検出
  2. 台帳の年表に無い西暦を列挙                          ← 年号の捏造検出
  3. 和暦を検出し、元号の存続年数を検算                  ← 「宝亀33年」事故の防止
  4. caution / confidence 付きの語を警告                 ← 言い切り事故の防止
  5. 仮説キーワードの出現を報告                          ← 断定していないかの確認

終了コード: 0=問題なし 1=要確認あり
"""

import argparse
import pathlib
import re
import sys
from collections import Counter

import yaml
import fugashi

SEIREKI = re.compile(r"(\d{3,4})\s*年")
KANSUJI = {"一": 1, "二": 2, "三": 3, "四": 4, "五": 5,
           "六": 6, "七": 7, "八": 8, "九": 9, "十": 10}

# 元号の存続年数(奈良〜平安初期。必要に応じて足す)
ERA_LEN = {
    "大化": 5, "白雉": 5, "朱鳥": 1, "大宝": 3, "慶雲": 4, "和銅": 7,
    "霊亀": 2, "養老": 7,
    "神亀": 6,   # 729年8月に天平へ改元。6年は存在する
    "天平": 21, "天平感宝": 1,   # 天平は749年4月に天平感宝へ。21年まで
    "天平勝宝": 8, "天平宝字": 8, "天平神護": 2, "神護景雲": 3,
    "宝亀": 11, "天応": 1, "延暦": 24, "大同": 4, "弘仁": 14,
    # 平安中期(将門編で追加)
    "昌泰": 4, "延喜": 23, "延長": 9, "承平": 8, "天慶": 10,
    "天暦": 11, "正暦": 6,
    # 中世以降(由緒・郡誌の年次用)
    "嘉元": 4, "延慶": 4, "元和": 10, "元禄": 17,
    "明治": 45, "大正": 15, "昭和": 64,
}

TAGGER = fugashi.Tagger()


def to_int(s):
    if s.isdigit():
        return int(s)
    if s == "十":
        return 10
    if len(s) == 2 and s[0] == "十":
        return 10 + KANSUJI.get(s[1], 0)
    if len(s) == 2 and s[1] == "十":
        return KANSUJI.get(s[0], 0) * 10
    if len(s) == 3 and s[1] == "十":
        return KANSUJI.get(s[0], 0) * 10 + KANSUJI.get(s[2], 0)
    return KANSUJI.get(s, 0)


def load_facts(path):
    data = yaml.safe_load(pathlib.Path(path).read_text(encoding="utf-8"))
    known = {}
    sections = [k for k in data
                if k.split("_")[0] in ("people", "deities", "places", "terms")]
    for section in sections:
        for e in data.get(section) or []:
            for n in [e["name"]] + list(e.get("variants") or []):
                known[n] = e
    tl = [e for k in data if k.split("_")[0] == "timeline"
          for e in (data.get(k) or [])]
    years = {str(e["year"]): e for e in tl}
    return known, years, (data.get("hypotheses") or [])


def load_stoplist(path):
    p = pathlib.Path(path)
    if not p.exists():
        return set()
    return {l.strip() for l in p.read_text(encoding="utf-8").splitlines()
            if l.strip() and not l.startswith("#")}


def body(text):
    """制作メモ以降は検証対象外。"""
    out = []
    for line in text.splitlines():
        if line.startswith("## 制作メモ"):
            break
        out.append(line)
    return "\n".join(out)


def proper_nouns(text):
    """連続する名詞をまとめ、固有名詞を含む塊だけを返す。"""
    terms, run, has_proper = Counter(), [], False
    for w in TAGGER(text):
        f = w.feature
        if f.pos1 == "名詞" and f.pos2 in ("固有名詞", "普通名詞", "数詞"):
            run.append(w.surface)
            if f.pos2 == "固有名詞":
                has_proper = True
        else:
            if run and has_proper:
                terms["".join(run)] += 1
            run, has_proper = [], False
    if run and has_proper:
        terms["".join(run)] += 1
    return terms


def wareki(text):
    """元号+年 を拾い、存続年数を超えていないか検算する。"""
    out = []
    toks = list(TAGGER(text))
    for i, w in enumerate(toks):
        if w.surface in ERA_LEN:
            num = ""
            for nxt in toks[i + 1:i + 4]:
                if nxt.feature.pos2 == "数詞":
                    num += nxt.surface
                else:
                    break
            if num:
                out.append((w.surface, num, to_int(num)))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--facts", default="facts/facts.yaml")
    ap.add_argument("--stoplist", default="facts/stoplist.txt")
    args = ap.parse_args()

    known, years, hyps = load_facts(args.facts)
    stop = load_stoplist(args.stoplist)
    text = body(pathlib.Path(args.script).read_text(encoding="utf-8"))

    era_re = re.compile("^(" + "|".join(ERA_LEN) + ")")
    hits, unknown = {}, Counter()
    for term, n in proper_nouns(text).items():
        if term in stop or era_re.match(term):
            continue
        # 長い語から照合する(「将門記」が「将門」に吸われないように)
        matched = next((k for k in sorted(known, key=len, reverse=True)
                        if k in term or term in k), None)
        if matched:
            hits[matched] = hits.get(matched, 0) + n
        else:
            unknown[term] += n

    unknown_years = Counter()
    for y in SEIREKI.findall(text):
        if y not in years:
            unknown_years[y] += 1

    print("=" * 62)
    print(f"検証: {pathlib.Path(args.script).name}")
    print("=" * 62)

    print(f"\n■ 台帳に照合できた語  {len(hits)}件")

    print(f"\n■ 台帳に無い固有名詞  {len(unknown)}件")
    if unknown:
        print("   台帳に追加するか、stoplist.txt に入れて除外")
        for t, n in unknown.most_common():
            print(f"     {n:>3}回  {t}")
    else:
        print("     なし")

    print(f"\n■ 年表に無い西暦  {len(unknown_years)}件")
    for y, n in unknown_years.most_common():
        print(f"     {n:>3}回  {y}年")
    if not unknown_years:
        print("     なし")

    wk = wareki(text)
    print(f"\n■ 和暦の検算  {len(wk)}件")
    bad = 0
    for era, num, val in wk:
        limit = ERA_LEN[era]
        if val > limit:
            print(f"     x {era}{num}年 — {era}は{limit}年まで。存在しない")
            bad += 1
        else:
            print(f"     o {era}{num}年")
    if not wk:
        print("     なし")

    # caution は形態素に頼らず本文の文字列で拾う(「将門記」は 将門+記 に割れるため)
    seen, cautions = set(), []
    for k, e in known.items():
        if e.get("caution") and id(e) not in seen and k in text:
            seen.add(id(e))
            cautions.append((e["name"], e))
    print(f"\n■ 要注意の語  {len(cautions)}件")
    for name, e in cautions:
        print(f"     [{name}] {e['caution']}")
    if not cautions:
        print("     なし")

    soft = [(k, known[k]) for k in hits
            if known[k].get("confidence") not in (None, "fact")]
    print(f"\n■ 断定を避けるべき語  {len(soft)}件")
    for name, e in soft:
        print(f"     [{name}] confidence={e['confidence']}")
    if not soft:
        print("     なし")

    print("\n■ 仮説の語り口")
    n_hyp = 0
    for h in hyps:
        keys = h.get("keywords") or []
        if any(k in text for k in keys):
            print(f"     {h['id']}  {h['claim']}")
            print(f"          → {h['phrasing']}")
            n_hyp += 1
    if not n_hyp:
        print("     該当なし")

    issues = len(unknown) + len(unknown_years) + bad
    print("\n" + "=" * 62)
    print("要確認なし" if issues == 0 else f"要確認 {issues}件")
    print("=" * 62)
    return 1 if issues else 0


if __name__ == "__main__":
    sys.exit(main())
