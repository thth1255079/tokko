# 紙芝居「鷺沼のとげぬき源太さま」の台詞を VOICEVOX で音声にする（一時的な作業用）
import json, pathlib, urllib.parse, urllib.request
E_URL = "http://127.0.0.1:50021"
CAST = {"narr": ("冥鳴ひまり", "ノーマル", 1.0), "genta": ("白上虎太郎", "ふつう", 1.0),
        "girl": ("春日部つむぎ", "ノーマル", 1.0), "kids": ("春日部つむぎ", "ノーマル", 1.0)}
def call(path, params=None, body=None, get=False):
    url = E_URL + path + ("?" + urllib.parse.urlencode(params) if params else "")
    data = None if get else (json.dumps(body).encode() if body is not None else b"")
    req = urllib.request.Request(url, data=data, method="GET" if get else "POST", headers={"Content-Type": "application/json"})
    return urllib.request.urlopen(req, timeout=300).read()
table = {(sp["name"], st["name"]): st["id"] for sp in json.loads(call("/speakers", get=True)) for st in sp["styles"]}
here = pathlib.Path(__file__).parent
out = here / "out"; out.mkdir(exist_ok=True)
for x in json.loads((here / "kami_lines.json").read_text(encoding="utf-8")):
    if not x["text"]:
        continue
    name, style, speed = CAST[x["who"]]
    sid = table[(name, style)]
    q = json.loads(call("/audio_query", {"text": x["text"], "speaker": sid}))
    q["speedScale"] = speed; q["prePhonemeLength"] = 0.15; q["postPhonemeLength"] = 0.2
    (out / f"{x['k']:02d}.wav").write_bytes(call("/synthesis", {"speaker": sid}, body=q))
    print("作成", x["k"], name, x["text"][:20])
