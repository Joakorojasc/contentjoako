# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# contentjoako — Guía para Claude

Blog de Instagram sobre **IA / Claude**: videos verticales + carruseles. Motor = **Remotion** (código → MP4). Joaquín = creador.

## Stack

- **Motor de video:** Remotion (React → MP4, 1080×1920, 60fps). Compositions en `src/`.
- **Voz (voiceover):** TTS local **Piper**, voz `es_MX-claude-high`, vía `.venv`. Script: `scripts/gen_voice.sh` (genera `public/vo/sceneN.wav` e imprime duraciones). Cero API keys, offline.
- **Subtítulos:** Whisper sobre la voz (captions karaoke). *(pendiente de integrar)*
- **Render/pegamento:** ffmpeg.
- **Render:** usa Chromium del sistema (`/usr/bin/chromium`), ya fijado en `remotion.config.ts`.

## Comandos

```bash
npm run studio          # editor visual en vivo (preview)
npm run render          # renderiza Mythos → out/mythos.mp4

# Carrusel (formato principal) — todo va por slug:
scripts/new_post.sh <slug>      # crea public/posts/<slug>/ + stub de caption
scripts/render_post.sh <slug>   # recorta personaje (rembg) + render → out/posts/<slug>/slideN.mp4
scripts/batch.sh [slug...]      # render de varios posts (sin args = todos los de POSTS)
```

Render manual de cualquier composición:
```bash
npx remotion render <ComposiciónId> out/<nombre>.mp4
# Un slide suelto del carrusel (index 0-based + slug del post):
npx remotion render Slide out/x.mp4 --props='{"index":0,"post":"<slug>"}'
```

## Convenciones de diseño

- Paleta y constantes en `src/theme.ts` (naranja `#FF6A2B`, morado `#A855F7`, fondo negro, blanco; gradiente de marca `theme.grad`). **Reutilizar siempre**, no hardcodear colores.
- Serif display (Playfair) para titulares/impacto; sans (Inter) para cuerpo/UI.
- Estructura de un video: **Gancho → Desarrollo → Payoff → CTA (@contentjoako)**.
- Animaciones con `spring()` (físicas, no lineales). El componente base es `src/components/Word.tsx`.
- Cada escena hace fade de salida (`useExit`) para transiciones limpias.

## Plantillas (compositions)

- **`Slide` (Carrusel)** — *formato principal.* Fondo cinematográfico (Ken Burns) + titular grande (Anton) con palabras clave resaltadas + capas con profundidad (personaje recortado flotando con sombra) + marca de agua thin con logo Claude + dots. **Sin voz, con música** (se agrega al publicar en IG). 1080×1350 (4:5). La composition recibe props `{ index, post }`; `render_post.sh` la invoca una vez por slide.
  - **Modelo de datos = post por slug.** Cada post es una entrada en `POSTS` (`src/carousel/slides.ts`) con `slug` + `slides[]`. Un post = tres cosas con el mismo slug:
    - Contenido → bloque en `POSTS` (`src/carousel/slides.ts`). Tokens: `W()` blanco, `P()` morado, `O()` naranja. Flags por slide: `character`, `narrow`, `fontSize`, `kicker`, `align`, `cta`. La cantidad de slides la define cuántos `headline:` tiene el bloque.
    - Imágenes → `public/posts/<slug>/slide1.png … slideN.png` (+ `personaje.png` donde haga falta). Helpers de ruta: `bgPath`, `characterPath` en `slides.ts`.
    - Caption → `src/carousel/captions/<slug>.txt` (versión IG + Threads); `render_post.sh` lo copia a `out/posts/<slug>/texto.txt`.
  - **Imágenes**: se generan en la app de Gemini (Nano Banana, usa la suscripción Pro — NO la API, que requiere billing). Estilo: film still cinematográfico, vertical (4:5), oscuro/moody con acentos naranja y morado, sin texto.
  - **Personaje** (capa frontal): generar con fondo blanco como `personaje.png` en la carpeta del post. `render_post.sh` lo recorta automáticamente con rembg (`.venv-cut`) → `personaje_cut.png` y `personaje_trim.png` (bbox). No hace falta correrlo a mano.
  - API de imágenes (opcional, requiere billing): `scripts/gen_images.py` lee `.env.local` (`GEMINI_API_KEY`).
- **`TrucoIA`** — Reel "demo de truco IA" con chat de Claude animado + voz. Editá `CFG` en `src/TrucoIAVideo.tsx`.
- **`Mythos`** — reel de branding/intro. Trailer fijado del perfil, no contenido diario.

### Estrategia (basada en data jun-2026)

Reels = crecimiento (alcance, 55% no-seguidores). Carruseles = guardados (secundario). El **hook (0-3s) pesa más que el pulido**. Cadencia: ~1 reel/día. El formato `TrucoIA` (demo de capacidad real) es el de mayor potencial viral en niche IA.

## Voz reutilizable

`scripts/tts.py` genera la voz de cualquier video: `echo '{"scene1":"..."}' | .venv/bin/python scripts/tts.py public/<carpeta-vo>` → wavs + duraciones. Esas duraciones definen los frames de cada escena.

## Cómo crear un video nuevo

1. Escribe la narración por escena en `scripts/gen_voice.sh` (array `LINES`) y córrelo → audios + duraciones.
2. Duplica `src/MythosVideo.tsx` → `src/<Tema>Video.tsx`; ajusta textos y las duraciones de `SCENES`/`TOTAL` según las duraciones que imprimió el script (regla: `LEAD + ceil(voz*fps) + ~30` frames de cola).
3. Regístralo como `<Composition>` nueva en `src/Root.tsx` con su `id`.
4. `npm run studio` para iterar visualmente; `npx remotion render <id>` para exportar.

## Estilo de trabajo

- Directo y económico, sin rabbit-holes en cosas menores.
- Commits sin trailer de co-autoría.
