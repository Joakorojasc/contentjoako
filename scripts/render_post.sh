#!/usr/bin/env bash
# Renderiza UN post del carrusel. Recorta el personaje si hace falta.
# Uso: scripts/render_post.sh <slug>
set -euo pipefail
cd "$(dirname "$0")/.."

SLUG="${1:?Falta el slug. Uso: scripts/render_post.sh <slug>}"
IMGDIR="public/posts/$SLUG"
OUT="out/posts/$SLUG"
CAPTION="src/carousel/captions/$SLUG.txt"

[ -d "$IMGDIR" ] || { echo "✗ No existe $IMGDIR (poné ahí slide1..N.png)"; exit 1; }

# Recorte automático del personaje (rembg) si hay personaje.png pero no el trim.
if [ -f "$IMGDIR/personaje.png" ] && [ ! -f "$IMGDIR/personaje_trim.png" ]; then
  echo "Recortando personaje…"
  .venv-cut/bin/python -c "
from rembg import remove
from PIL import Image
d='$IMGDIR'
cut = remove(Image.open(f'{d}/personaje.png')); cut.save(f'{d}/personaje_cut.png')
trim = cut.crop(cut.getbbox()); trim.save(f'{d}/personaje_trim.png')
print('  trim', trim.size)
"
fi

# Cantidad de slides de este post (cuenta 'headline:' dentro de su bloque).
N=$(awk -v slug="$SLUG" '
  $0 ~ "slug: \"" slug "\"" {inblk=1; next}
  inblk && /slug: "/ {inblk=0}
  inblk && /headline:/ {c++}
  END{print (c>0?c:4)}
' src/carousel/slides.ts)

mkdir -p "$OUT"
echo "Post: $SLUG  ($N slides)"
for i in $(seq 0 $((N-1))); do
  idx=$((i+1))
  npx remotion render Slide "$OUT/slide$idx.mp4" --props="{\"index\":$i,\"post\":\"$SLUG\"}" >/dev/null 2>&1
  echo "  slide$idx ✓"
done
[ -f "$CAPTION" ] && cp -f "$CAPTION" "$OUT/texto.txt"
echo "Listo → $OUT/"
