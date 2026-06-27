#!/usr/bin/env bash
# Renderiza VARIOS posts de una. Sin argumentos = todos los del registro.
# Uso:
#   scripts/batch.sh                      # todos los posts de slides.ts
#   scripts/batch.sh slug-a slug-b ...    # solo esos
set -euo pipefail
cd "$(dirname "$0")/.."

if [ "$#" -gt 0 ]; then
  SLUGS=("$@")
else
  # extrae todos los slugs del registro
  mapfile -t SLUGS < <(grep -oP 'slug:\s*"\K[^"]+' src/carousel/slides.ts)
fi

echo "Lote: ${#SLUGS[@]} post(s)"
for s in "${SLUGS[@]}"; do
  echo "──────────────────────────────"
  scripts/render_post.sh "$s"
done
echo "──────────────────────────────"
echo "✓ Lote completo. Revisá out/posts/"
