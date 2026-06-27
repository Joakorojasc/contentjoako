#!/usr/bin/env python3
"""Genera voiceover por escena con Piper y reporta duraciones.

Uso:
    .venv/bin/python scripts/tts.py <out_dir> < lines.json

lines.json: {"scene1": "texto...", "scene2": "texto..."}
Imprime JSON {"scene1": <segundos>, ...} en stdout.
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOICE = ROOT / "scripts/voices/es_MX-claude-high.onnx"
PIPER = ROOT / ".venv/bin/piper"


def wav_seconds(path: Path) -> float:
    with wave.open(str(path), "rb") as w:
        return round(w.getnframes() / w.getframerate(), 3)


def main() -> None:
    out_dir = Path(sys.argv[1])
    out_dir.mkdir(parents=True, exist_ok=True)
    lines = json.load(sys.stdin)

    durations = {}
    for scene, text in lines.items():
        f = out_dir / f"{scene}.wav"
        subprocess.run(
            [str(PIPER), "-m", str(VOICE), "-f", str(f), "--length_scale", "1.05"],
            input=text.encode(),
            check=True,
            stderr=subprocess.DEVNULL,
        )
        durations[scene] = wav_seconds(f)

    json.dump(durations, sys.stdout, indent=2, ensure_ascii=False)
    print()


if __name__ == "__main__":
    main()
