#!/usr/bin/env bash
# Borra la marca de agua ✦ de Gemini (esquina inferior derecha) de las imágenes
# de un post, con ffmpeg `delogo`. Hace backup en /tmp/gemini-bak/<slug>/.
# Uso:  scripts/clean_watermark.sh <slug>
# Corré ESTO *antes* de render_post.sh, una vez que pusiste las imágenes.
#
# Nota: la caja está calibrada para el ✦ de Gemini (Nano Banana) — centro ~ a
# (0.936·W, 0.957·H) de la imagen. Si Gemini cambia el watermark, reajustá los
# factores o verificá una esquina:
#   ffmpeg -i public/posts/<slug>/slide1.png -vf "crop=320:220:in_w-320:in_h-220" /tmp/corner.png
set -euo pipefail
cd "$(dirname "$0")/.."

SLUG="${1:?Falta el slug. Uso: scripts/clean_watermark.sh <slug>}"
DIR="public/posts/$SLUG"
BAK="/tmp/gemini-bak/$SLUG"
[ -d "$DIR" ] || { echo "✗ No existe $DIR"; exit 1; }
mkdir -p "$BAK"

shopt -s nullglob
for f in "$DIR"/slide*.png "$DIR"/personaje.png; do
  [ -f "$f" ] || continue
  base=$(basename "$f")
  # backup solo la primera vez (no piso el original con una versión ya limpia)
  [ -f "$BAK/$base" ] || cp "$f" "$BAK/$base"
  read W H < <(identify -format "%w %h" "$f")
  # caja relativa sobre el ✦, ajustada para no morder bordes brillantes cercanos.
  read X Y BW BH < <(awk -v W="$W" -v H="$H" 'BEGIN{
    bw=int(0.105*W); bh=int(0.082*H);
    x=int(0.936*W - bw/2); y=int(0.957*H - bh/2);
    if (x+bw > W-2) bw=W-2-x; if (y+bh > H-2) bh=H-2-y;
    print x, y, bw, bh;
  }')
  ffmpeg -y -i "$f" -vf "delogo=x=$X:y=$Y:w=$BW:h=$BH" "$f.t.png" 2>/dev/null \
    && mv "$f.t.png" "$f"
  echo "  ✓ $base  (${W}x${H}  box ${BW}x${BH}@${X},${Y})"
done
echo "Listo. Backup de originales en $BAK/"
echo "Verificá una esquina antes de renderizar (ver comentario del script)."
