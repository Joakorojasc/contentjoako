#!/usr/bin/env bash
# Crea el esqueleto de un post nuevo: carpeta de imágenes + stub de caption.
# Uso: scripts/new_post.sh <slug>     (ej: 2026-06-15-prompts-que-nadie-usa)
set -euo pipefail
cd "$(dirname "$0")/.."

SLUG="${1:?Falta el slug. Uso: scripts/new_post.sh <fecha-tema>}"
mkdir -p "public/posts/$SLUG"
CAP="src/carousel/captions/$SLUG.txt"
[ -f "$CAP" ] || cat > "$CAP" <<EOF
[CAPTION DE INSTAGRAM]

(gancho + valor + CTA + hashtags)

────────────────────────────────────────────
[VERSIÓN THREADS]

(mismo gancho en texto puro)
EOF

echo "✓ Post '$SLUG' listo."
echo "  • Imágenes  → public/posts/$SLUG/  (slide1..N.png + personaje.png)"
echo "  • Caption   → $CAP"
echo "  • Contenido → agregá el bloque en src/carousel/slides.ts (POSTS)"
