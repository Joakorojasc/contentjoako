#!/usr/bin/env python3
"""Genera imágenes con la API de Gemini (Nano Banana / Imagen) y las recorta a 4:5.

Lee la key de .env.local (GEMINI_API_KEY=...) o de la variable de entorno.
Uso:
    .venv-cut/bin/python scripts/gen_images.py < prompts.json
prompts.json: {"slide1": "prompt...", "slide2": "prompt..."}
Salida: public/img/<name>.jpg (1080x1350)
"""
import base64
import json
import os
import sys
import urllib.request
from pathlib import Path

from PIL import Image
import io

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/img"
TARGET = (1080, 1350)
MODEL = "gemini-2.5-flash-image"  # "Nano Banana"


def load_key() -> str:
    env = ROOT / ".env.local"
    if env.exists():
        for line in env.read_text().splitlines():
            if line.strip().startswith("GEMINI_API_KEY"):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    k = os.environ.get("GEMINI_API_KEY", "")
    if not k:
        sys.exit("Falta GEMINI_API_KEY (ponela en .env.local).")
    return k


def generate(prompt: str, key: str) -> bytes:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={key}"
    body = json.dumps(
        {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["IMAGE"]},
        }
    ).encode()
    req = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        data = json.load(r)
    for part in data["candidates"][0]["content"]["parts"]:
        inline = part.get("inlineData") or part.get("inline_data")
        if inline:
            return base64.b64decode(inline["data"])
    raise RuntimeError(f"sin imagen en respuesta: {json.dumps(data)[:400]}")


def crop_45(raw: bytes, path: Path) -> None:
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    tw, th = TARGET
    scale = max(tw / im.width, th / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    left = (im.width - tw) // 2
    top = (im.height - th) // 2
    im.crop((left, top, left + tw, top + th)).save(path, quality=92)


def main() -> None:
    key = load_key()
    OUT.mkdir(parents=True, exist_ok=True)
    prompts = json.load(sys.stdin)
    for name, prompt in prompts.items():
        try:
            raw = generate(prompt, key)
            crop_45(raw, OUT / f"{name}.jpg")
            print(f"  {name} ✓")
        except Exception as e:
            print(f"  {name} ✗ {e}")


if __name__ == "__main__":
    main()
