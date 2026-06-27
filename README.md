# contentjoako

Blog de Instagram sobre **IA / Claude** — videos verticales y carruseles, generados con código.

Motor: **Remotion** (React → MP4, 1080×1920 a 60fps). Look premium con tipografía cinética, springs y branding coral tipo Claude.

## Requisitos (ya instalados en esta máquina)

- Node + npm · ffmpeg · Chromium (`/usr/bin/chromium`)

## Uso

```bash
npm install              # solo la primera vez
npm run studio           # editor visual en vivo
npm run render           # Mythos → out/mythos.mp4
```

## Estructura

```
contentjoako/
├── src/                       CÓDIGO (motor de los videos)
│   ├── theme.ts               # paleta de marca
│   ├── Root.tsx               # registro de composiciones
│   ├── components/            # piezas reutilizables (Word, ClaudeChat…)
│   ├── carousel/             # plantilla de CARRUSEL (formato principal)
│   │   ├── slides.ts          #   contenido (texto + qué imágenes)
│   │   ├── Slide.tsx          #   diseño/animación de cada slide
│   │   └── texto.txt          #   caption IG + versión Threads
│   └── MythosVideo / TrucoIA  # plantillas de reels
│
├── public/                    INSUMOS (lo que entra a los videos)
│   ├── brand/claudecode.webp  # logo
│   └── posts/<fecha-tema>/    # imágenes de cada post (slide1..4.png, personaje)
│
├── out/posts/<fecha-tema>/    SALIDA → slide1..4.mp4 + texto.txt (lo que publicas)
│
├── scripts/                   render, voz (Piper) e imágenes (Gemini)
└── .claude/agents/            estratega · editor · revisor
```

**Regla de oro:** un post = una carpeta `public/posts/<fecha-tema>/` (entra) ↔ `out/posts/<fecha-tema>/` (sale).

## Ejemplo incluido

`Mythos` — pieza de ~21s con **voz incluida**: gancho ("Mythos: lo que crees de la IA… y lo que es") → kinetic typography → statement con zoom → CTA `@contentjoako`. Paleta naranja/negro/morado/blanco. Render en `out/mythos.mp4`.

## Voz (voiceover)

TTS local con **Piper** (voz `es_MX-claude-high`), sin API keys ni internet:

```bash
./scripts/gen_voice.sh   # genera public/vo/sceneN.wav + duraciones
```

Las duraciones que imprime se usan para fijar los tiempos de cada escena en `src/MythosVideo.tsx`.

## Pipeline completo (objetivo)

guion → voz (Piper) → Remotion arma el video con audio → MP4. *(captions karaoke con Whisper por integrar)*
