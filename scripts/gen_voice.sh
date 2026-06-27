#!/usr/bin/env bash
# Genera la narración (voiceover) por escena con Piper y reporta duraciones.
# Uso: scripts/gen_voice.sh
set -euo pipefail
cd "$(dirname "$0")/.."

VOICE="scripts/voices/es_MX-claude-high.onnx"
PIPER=".venv/bin/piper"
OUT="public/vo"
mkdir -p "$OUT"

# Una línea por escena (índice = nombre de archivo).
declare -a LINES=(
  "Mythos. Lo que crees de la inteligencia artificial... y lo que realmente es."
  "Dicen que la inteligencia artificial te va a reemplazar. Pero la verdad es otra."
  "No reemplaza... al que la usa."
  "Cada día, un truco real de inteligencia artificial. Sígueme: content joako."
)

echo "{"
for i in "${!LINES[@]}"; do
  f="$OUT/scene$((i+1)).wav"
  echo "${LINES[$i]}" | "$PIPER" -m "$VOICE" -f "$f" --length_scale 1.05 2>/dev/null
  dur=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$f")
  echo "  \"scene$((i+1))\": $dur,"
done
echo "  \"_\": 0"
echo "}"
