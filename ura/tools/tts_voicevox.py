#!/usr/bin/env python3
"""
tts_voicevox.py — VOICEVOX ENGINE で台詞ごとの MP3 を作る（GitHub Actions から動かす。0円）

    python3 ura/tools/tts_voicevox.py --mode sample                 # 声の聞き比べ用
    python3 ura/tools/tts_voicevox.py --mode lines --episode bukkyo --speaker kato

- 読み上げる文は episodes.js の読み上げ用（読み辞書を通した文）。
- 配役は ura/voice/voicevox.yaml。声の名前とスタイル名から VOICEVOX の番号を探す。
- MP3 は ura/voice/<回>/<話者>/<番号>-<印>.mp3。同じ声・同じ設定・同じ文なら作り直さない。
- 記録は ura/voice/manifest.js（ElevenLabs の音声と同じ帳面。新しく作った方が使われる）。
"""
import argparse
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / "voice"
MANIFEST = VOICE_DIR / "manifest.js"
ENGINE = os.environ.get("VOICEVOX_URL", "http://127.0.0.1:50021")
NAMES = {"kato": "カトウ", "kitsune": "九尾の狐", "bikuni": "八百比丘尼", "biwa": "琵琶法師", "gozu": "牛頭天王"}


def call(path, params=None, body=None, raw=False):
    url = ENGINE + path + ("?" + urllib.parse.urlencode(params) if params else "")
    data = json.dumps(body).encode() if body is not None else (b"" if path != "/speakers" else None)
    req = urllib.request.Request(url, data=data, method="GET" if data is None else "POST",
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        out = r.read()
    return out if raw else json.loads(out)


def style_table():
    t = {}
    for sp in call("/speakers"):
        for st in sp["styles"]:
            t[(sp["name"], st["name"])] = st["id"]
    return t


def find(table, speaker, style):
    sid = table.get((speaker, style))
    if sid is None:
        cands = [f"{n}（{s}）" for (n, s) in table if n == speaker]
        hint = "、".join(cands) if cands else "その名前の声がありません"
        sys.exit(f"VOICEVOX に「{speaker}（{style}）」が見つかりません。候補: {hint}")
    return sid


def synth(text, sid, conf):
    q = call("/audio_query", {"text": text, "speaker": sid})
    q["speedScale"] = conf.get("speed", 1.0)
    q["pitchScale"] = conf.get("pitch", 0.0)
    q["intonationScale"] = conf.get("intonation", 1.0)
    q["prePhonemeLength"] = conf.get("pause", 0.1)
    q["postPhonemeLength"] = conf.get("pause", 0.1)
    return call("/synthesis", {"speaker": sid}, body=q, raw=True)


def to_mp3(wav, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        f.write(wav)
        f.flush()
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f.name, "-ac", "1", "-ar", "24000",
                        "-b:a", "48k", str(path)], check=True)


def load_episodes():
    js = (ROOT / "episodes.js").read_text(encoding="utf-8")
    return json.loads(js.split("= ", 1)[1].rstrip(";\n"))


def load_manifest():
    if MANIFEST.exists():
        return json.loads(MANIFEST.read_text(encoding="utf-8").split("= ", 1)[1].rstrip(";\n"))
    return {}


def speak_text(line):
    t = (line.get("y") or line["t"]).replace("**", "")
    return re.sub(r"［L1[^］]*］", "ここは方位計算の数値が入ります。", t)


def safe(s):
    return re.sub(r"[^\w]", "_", s)


def samples(cfg, table):
    out = VOICE_DIR / "samples"
    rows = []
    for who, s in cfg["samples"].items():
        for c in s["candidates"]:
            sid = table.get((c["speaker"], c["style"]))
            if sid is None:
                print(f"  とばす: {c['speaker']}（{c['style']}）はこの VOICEVOX にありません")
                continue
            name = f"{who}-{safe(c['speaker'])}-{safe(c['style'])}.mp3"
            to_mp3(synth(s["text"], sid, cfg["cast"].get(who, {})), out / name)
            rows.append({"who": who, "name": NAMES[who], "speaker": c["speaker"], "style": c["style"], "f": "samples/" + name})
            print(f"  作成 {name}")
    (VOICE_DIR / "samples.js").write_text("window.URA_SAMPLES = " + json.dumps(rows, ensure_ascii=False) + ";\n", encoding="utf-8")


def lines(cfg, table, episode, speaker, limit):
    man = load_manifest()
    credits = man.setdefault("_credit", {})
    eps = [e for e in load_episodes() if episode in ("all", e["id"])]
    whos = list(cfg["cast"]) if speaker == "all" else [speaker]
    made = 0
    for ep in eps:
        ls = [l for c in ep["chapters"] for l in c["lines"] if l["k"] == "line"]
        epm = man.setdefault(ep["id"], {})
        for i, l in enumerate(ls):
            if l["who"] not in whos:
                continue
            conf = cfg["cast"][l["who"]]
            sid = find(table, conf["speaker"], conf["style"])
            text = speak_text(l)
            mark = hashlib.sha1(json.dumps([conf, text], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:10]
            rel = f"{ep['id']}/{l['who']}/{i:04d}-vv{mark}.mp3"
            if not (VOICE_DIR / rel).exists():
                if limit and made >= limit:
                    continue
                to_mp3(synth(text, sid, conf), VOICE_DIR / rel)
                made += 1
                print(f"  作成 {rel}  {text[:20]}…")
            epm[str(i)] = {"f": rel, "h": l["t"][:16], "c": f"VOICEVOX:{conf['speaker']}"}
            credits[l["who"]] = f"VOICEVOX:{conf['speaker']}"
    MANIFEST.write_text("window.URA_VOICE = " + json.dumps(man, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
    print(f"今回作った MP3 {made} 本")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["sample", "lines"], default="sample")
    ap.add_argument("--episode", default="bukkyo")
    ap.add_argument("--speaker", default="kato")
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()
    cfg = yaml.safe_load((VOICE_DIR / "voicevox.yaml").read_text(encoding="utf-8"))
    table = style_table()
    print(f"VOICEVOX の声 {len(table)} 種を確認")
    if a.mode == "sample":
        samples(cfg, table)
    else:
        lines(cfg, table, a.episode, a.speaker, a.limit)


if __name__ == "__main__":
    main()
