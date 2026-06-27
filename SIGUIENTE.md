# ▶ SIGUIENTE — retomar acá mañana

> Para volver: abre la terminal y escribe `cd ~/contentjoako && claude`.
> Luego dile a Claude: **"lee SIGUIENTE.md y seguimos"**.

---

## 📌 Estado actual (16 jun 2026)

**Posts 1 a 4 — LISTOS para publicar.** mp4 en `out/posts/<slug>/` + `texto.txt`.
- 1 `2026-06-14-hablas-peor-que-ex` — publicado.
- 2 `2026-06-15-3-errores-prompts` — copy pulido + ✦ Gemini limpiado + QA. ✅
- 3 `2026-06-16-hazme-preguntas` — copy pulido + hook con punch-zoom + ✦ limpiado + QA. ✅
- 4 `2026-06-17-leer-documentos` — personaje recortado + ✦ limpiado + QA. ✅
  → Estos 3 solo falta que los **subas a Drive** y publiques.

**Falta GENERAR IMÁGENES (paso manual en Gemini):**
```
public/posts/2026-06-18-prompts-para-copiar    → faltan slide2..4  (ya está slide1)
public/posts/2026-06-19-chatgpt-vs-claude      → faltan slide1..4  (carpeta vacía)
public/posts/2026-06-20-pov-tesis              → faltan slide1..4 + personaje
```
Post 5 quedó **a medias** (solo `slide1.png`). Posts 6 y 7 sin empezar.
Los **prompts de cada uno están en su `public/posts/<slug>/PROMPTS.txt`** — pegalos
en Gemini (Nano Banana, Pro), verticales 4:5, sin texto, y guardalos con su nombre.

---

## ✅ Pasos exactos para retomar

### 1) Generar las imágenes que faltan (Gemini — manual)
Abrí el `PROMPTS.txt` de cada carpeta de arriba, pegá en Gemini, guardá como
`slide1.png … slide4.png` (+ `personaje.png` en pov-tesis). Verticales 4:5.

### 2) Producir (lo hace Claude) — flujo nuevo, ver `estilo_carrusel.md`
Cuando tengas imágenes, decime **"listo, producí el post 5"** (o el que sea). Claude:
1. `scripts/clean_watermark.sh <slug>` → borra el ✦ de Gemini (¡NUEVO, no olvidar!).
2. content-strategist pule headlines (`slides.ts`) + caption (`captions/<slug>.txt`)
   — hook real, sin tono IA.
3. `scripts/render_post.sh <slug>` → recorta personaje + render → `out/posts/<slug>/`.
4. QA visual (output-reviewer): desbordes, contraste, CTA, ✦ fuera.

> 📖 Todo el detalle del proceso de edición está en **`estilo_carrusel.md`**.

### 3) Publicar
- **Drive:** arrastra los mp4 desde `out/posts/<post>/` a tu carpeta de Drive
  ("content joako"). *(o configuramos rclone para que suba solo — ver pendientes)*
- **Instagram:** desde el **celular**, sube los mp4 como carrusel + audio en
  tendencia. Caption = el archivo de caption (ver abajo).
- **Threads:** pega la sección THREADS del caption (texto puro).

---

## 📂 Dónde está cada cosa

| Qué | Dónde |
|-----|-------|
| Imágenes que TÚ generas | `public/posts/<post>/` (con su `PROMPTS.txt`) |
| Videos finales (mp4) | `out/posts/<post>/` |
| Captions (Instagram + Threads) | `src/carousel/captions/<post>.txt` |
| Contenido/diseño de los slides | `src/carousel/slides.ts` (registro `POSTS`) |
| Diseño visual del carrusel | `src/carousel/Slide.tsx` |
| Logo de marca | `public/brand/claudecode.webp` |
| Scripts | `scripts/` (`batch.sh`, `render_post.sh`, `new_post.sh`) |
| Agentes (estratega, editor, revisor) | `.claude/agents/` |
| Guía general del proyecto | `CLAUDE.md` |

---

## 🛠 Comandos útiles

```bash
./scripts/batch.sh                 # renderiza TODOS los posts con imágenes
./scripts/render_post.sh <slug>    # renderiza solo un post
./scripts/new_post.sh <slug>       # crea carpeta + caption para un post nuevo
```

---

## ⏳ Pendientes (opcionales, para automatizar más)

- **TikTok / multiplataforma (HACER MAÑANA con el render):** montar un script que
  **una los 4 slides en UN video vertical** (≈12s) → sirve para TikTok + Reels +
  YouTube Shorts con el mismo archivo. Y reactivar el export **PNG** para el
  "Modo Fotos" (carrusel deslizable) de TikTok. Idea: para TikTok conviene 9:16
  (pantalla completa) en vez del 4:5 del carrusel. → "un render, 3 plataformas".
- **rclone** → para que Claude suba los videos a Drive solo (hoy los subes tú).
  Se instala 1 vez: `sudo pacman -S rclone && rclone config`.
- **Billing en la API de Gemini** → para que Claude genere las imágenes solo
  (hoy las generas tú en la app). La suscripción Pro NO sirve para la API.
- **Automatización diaria** → un agente programado que arme un post por día.

---

## 🎵 Música recomendada (IG)
Lineal y atmosférica: *Six Forty Seven (Instupendo)*, *Snowfall (Øneheart)*,
phonk lento, o ambient tipo Interstellar. Busca en IG audios con la flechita ↑
"en tendencia". Volumen medio-bajo.
