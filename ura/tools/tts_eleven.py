#!/usr/bin/env python3
"""
tts_eleven.py — ElevenLabs で台詞ごとの MP3 を作る（GitHub Actions から動かす）

    ELEVENLABS_API_KEY=... python3 ura/tools/tts_eleven.py --episode bukkyo --speaker kato --voice <voice_id>

- 読み上げる文は episodes.js の読み上げ用（固有名詞をカタカナにした文）。読み辞書がそのまま効く。
- できた MP3 は ura/voice/<回>/<話者>/<番号>-<印>.mp3 に置き、ura/voice/manifest.js に記録する。
- 同じ声・同じモデル・同じ文の MP3 がすでにあれば作り直さない（料金は一度だけ）。
- API キーは環境変数からだけ読む。ファイルにもログにも書かない。
"""
import argparse
import hashlib
import json
import os
import pathlib
import re
import sys
import time
import urllib.request
import urllib.error

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / "voice"
MANIFEST = VOICE_DIR / "manifest.js"
API = os.environ.get("ELEVENLABS_API", "https://api.elevenlabs.io")


def load_episodes():
    js = (ROOT / "episodes.js").read_text(encoding="utf-8")
    return json.loads(js.split("= ", 1)[1].rstrip(";\n"))


def load_manifest():
    if MANIFEST.exists():
        return json.loads(MANIFEST.read_text(encoding="utf-8").split("= ", 1)[1].rstrip(";\n"))
    return {}


def save_manifest(m):
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text("window.URA_VOICE = " + json.dumps(m, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")


def speak_text(line):
    t = line.get("y") or line["t"]
    t = t.replace("**", "")
    return re.sub(r"［L1[^］]*］", "ここは方位計算の数値が入ります。", t)


def tts(text, voice, model, key, settings):
    body = json.dumps({"text": text, "model_id": model, "language_code": "ja",
                       "voice_settings": settings}).encode()
    req = urllib.request.Request(
        f"{API}/v1/text-to-speech/{voice}?output_format=mp3_44100_128",
        data=body, method="POST",
        headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read()[:300].decode("utf-8", "replace")
            if e.code in (429, 500, 502, 503) and attempt < 3:
                time.sleep(5 * (attempt + 1))
                continue
            sys.exit(f"ElevenLabs がエラーを返しました ({e.code}): {msg}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--episode", required=True, help="回のID（例: bukkyo）。all で全回")
    ap.add_argument("--speaker", default="kato", help="話者（kato / kitsune / bikuni / biwa / gozu）")
    ap.add_argument("--voice", default=os.environ.get("ELEVEN_VOICE_ID", ""))
    ap.add_argument("--model", default=os.environ.get("ELEVEN_MODEL") or "eleven_multilingual_v2")
    ap.add_argument("--limit", type=int, default=0, help="作る台詞の数の上限（試しに少しだけ作るとき）")
    ap.add_argument("--dry-run", action="store_true", help="文字数を数えるだけ")
    a = ap.parse_args()

    key = os.environ.get("ELEVENLABS_API_KEY", "")
    if not a.dry_run and (not key or not a.voice):
        sys.exit("ELEVENLABS_API_KEY と声のID（--voice か ELEVEN_VOICE_ID）が必要です。")

    settings = {"stability": 0.5, "similarity_boost": 0.8, "style": 0.15, "use_speaker_boost": True}
    eps = load_episodes()
    targets = [e for e in eps if a.episode in ("all", e["id"])]
    if not targets:
        sys.exit(f"回 {a.episode} が見つかりません。")
    man = load_manifest()
    made = chars = 0
    for ep in targets:
        lines = [l for c in ep["chapters"] for l in c["lines"] if l["k"] == "line"]
        epm = man.setdefault(ep["id"], {})
        for i, l in enumerate(lines):
            if l["who"] != a.speaker:
                continue
            text = speak_text(l)
            mark = hashlib.sha1(f"{a.voice}|{a.model}|{text}".encode()).hexdigest()[:10]
            rel = f"{ep['id']}/{a.speaker}/{i:04d}-{mark}.mp3"
            path = VOICE_DIR / rel
            chars += len(text)
            if not path.exists():
                if a.dry_run:
                    continue
                if a.limit and made >= a.limit:
                    continue
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(tts(text, a.voice, a.model, key, settings))
                made += 1
                print(f"  作成 {rel}  {text[:24]}…")
            # 台詞の頭の文字も記録して、台本が変わったら古い音声を使わないようにする
            epm[str(i)] = {"f": rel, "h": l["t"][:16], "c": "AI音声（ElevenLabs）"}
    if not a.dry_run:
        save_manifest(man)
    print(f"対象の文字数 {chars} 字／今回作った MP3 {made} 本")


if __name__ == "__main__":
    main()
