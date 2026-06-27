# 🎨 estilo_carrusel.md — cómo se edita un carrusel (skill lista)

Playbook para producir un carrusel de @contentjoako de punta a punta. Si retomás
en frío: leé esto y seguí los pasos. El motor es Remotion (composición `Slide`,
1080×1350, 4:5). Cada post = 4 slides.

> **Flujo en una línea:**
> imágenes en la carpeta → `clean_watermark.sh` → (copy con estratega) → `render_post.sh` → QA visual.

---

## 1. Estructura de un post (todo cuelga del slug)

Un post tiene **un slug** (ej. `2026-06-17-leer-documentos`) y tres lugares:

| Qué | Dónde |
|-----|-------|
| Contenido/diseño de slides | bloque en `POSTS` → `src/carousel/slides.ts` |
| Imágenes (las generás en Gemini) | `public/posts/<slug>/slide1..4.png` (+ `personaje.png`) |
| Caption IG + Threads | `src/carousel/captions/<slug>.txt` |
| Salida (lo que publicás) | `out/posts/<slug>/slide1..4.mp4` + `texto.txt` |

Crear el esqueleto de uno nuevo: `scripts/new_post.sh <slug>`.

---

## 2. Las imágenes (paso manual en Gemini)

- App de **Gemini (Nano Banana)**, suscripción Pro — NO la API.
- Estilo fijo (pegar al inicio del chat): *film still cinematográfico, vertical
  4:5, oscuro y moody, acentos naranja y morado, fotorealista, **sin texto ni logos**.*
- Los prompts exactos de cada post ya están en `public/posts/<slug>/PROMPTS.txt`.
- Guardar como `slide1.png … slide4.png` en la carpeta del post.
- **Personaje** (solo algunos posts, los que tienen `character: true`): generar con
  **fondo blanco** como `personaje.png`. El recorte (rembg + bbox) lo hace
  `render_post.sh` solo → `personaje_trim.png`.

⚠️ **Gemini a veces ignora el "sin texto"** y mete texto en pantallas/carteles dentro
de la escena, o un ✦ de marca de agua. Lo del watermark se limpia (paso 3). Si una
imagen trae texto legible muy distractor, mejor regenerarla.

---

## 3. Limpiar la marca de agua ✦ de Gemini  ← NO te lo saltes

Gemini estampa un ✦ en la esquina inferior derecha. Quitarlo **antes** de renderizar:

```bash
scripts/clean_watermark.sh <slug>      # delogo + backup en /tmp/gemini-bak/<slug>/
```

Verificá que quedó limpio (la caja está calibrada para 928×1152; si el ✦ sigue,
ajustá los factores en el script):

```bash
ffmpeg -i public/posts/<slug>/slide1.png -vf "crop=320:220:in_w-320:in_h-220" /tmp/corner.png
# y abrí /tmp/corner.png
```

Aprendido en la práctica: una caja **grande** muerde el borde brillante (mesa, etc.)
y deja un smear; conviene una **caja ajustada al ✦** dentro de la zona oscura.

---

## 4. El copy (usar el content-strategist)

Joaquín quiere **hook real, nada de tono IA**. Antes de renderizar, pulir:

1. **Headlines** → bloque del slug en `src/carousel/slides.ts`. Tokens:
   `W()` blanco · `P()` morado · `O()` naranja. Flags por slide: `character`,
   `narrow`, `fontSize`, `kicker`, `align: "center"`, `cta`.
2. **Caption** → `src/carousel/captions/<slug>.txt` (bloque INSTAGRAM con
   gancho+valor+CTA+hashtags, separador, bloque THREADS en texto puro).

Reglas de oro del copy (lo que funcionó en posts 2-4):
- Slide 1 = **hook que para el scroll**. Afirmación que acusa al lector > pregunta tibia.
- Matar frases-IA: *"respuestas genéricas", "cambia todo", "se vuelve otra cosa"*.
- Concreto, con consecuencia visible y voz hablada. CTA `@contentjoako` al pie del último.
- El slide del "truco" (la frase a copiar) tiene que sonar a algo que de verdad escribirías.

Para esto se usa el agente **content-strategist** (subagente del repo). Si trabajás
inline, aplicá tú estas reglas.

---

## 5. Render + QA

```bash
scripts/render_post.sh <slug>     # recorta personaje + render → out/posts/<slug>/
# o varios:  scripts/batch.sh [slug ...]
```

**QA visual** (lo hace el agente `output-reviewer`, o vos inline). Extraé un frame
y miralo:

```bash
ffmpeg -i out/posts/<slug>/slideN.mp4 -vf "select=eq(n\,150)" -frames:v 1 /tmp/qaN.png
```

Checklist:
- [ ] Ningún titular se desborda/corta. Si roza el borde → bajar `fontSize` de ese
      slide en `slides.ts` y re-renderizar solo ese:
      `npx remotion render Slide "out/posts/<slug>/slideN.mp4" --props='{"index":<N-1>,"post":"<slug>"}'`
- [ ] ✦ de Gemini fuera (paso 3 hecho).
- [ ] Contraste OK; resaltados morado/naranja legibles sobre el fondo.
- [ ] CTA `@contentjoako` completo en el último slide.
- [ ] Personaje (si lo hay) bien integrado, sin recorte feo.

---

## 6. Diseño / animación (referencia de `src/carousel/Slide.tsx`)

- **Ken Burns:** slides de desarrollo zoom suave `1.05 → 1.14`.
- **Hook (slide 0):** *punch-in* dramático — arranca cerca (~1.55) y se asienta con
  `spring` a ~1.16, luego drift a 1.32. Da energía a los primeros segundos. El valor
  inicial vive en `Slide.tsx`: `interpolate(punch, [0, 1], [1.34, 1])` (bajalo a
  1.22-1.26 si querés menos crop).
- **Personaje:** capa frontal, flota (bob seno) con sombra, entra con spring.
- **Watermark de marca:** logo Claude + "contentjoako" (≠ el ✦ de Gemini que se borra).
- **Footer:** dots de progreso + handle / "desliza →".
- Colores y tipografía: Anton (titulares) + Inter (UI). Resaltados `#B98BFF` / `#FF8A3D`.

---

## 7. Publicar

- Arrastrar los `out/posts/<slug>/slide1..4.mp4` a Drive (carpeta "content joako"),
  **en orden**.
- IG (desde el celular): subir como carrusel + audio en tendencia. Caption = `texto.txt`.
- Threads: pegar la sección THREADS del caption (texto puro).
