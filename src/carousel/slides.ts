// Registro de posts del carrusel. Cada post = una entrada acá + su carpeta de
// imágenes en public/posts/<slug>/ + su caption en src/carousel/captions/<slug>.txt.
//
// Para agregar un post nuevo: copiá un bloque, cambiá el slug y el contenido.
// Las imágenes se llaman por convención: slide1.png … slideN.png (+ personaje.png).

export type Token = { t: string; c?: "p" | "o" }; // p = morado, o = naranja
export type SlideSpec = {
  character?: boolean; // personaje recortado flotando (hook)
  narrow?: boolean; // titular angosto (deja espacio al personaje)
  fontSize?: number;
  kicker?: string; // etiqueta pequeña arriba del titular (ej: "ERROR 1", "PROMPT 2")
  align?: "center"; // titular centrado (variedad para slides sin personaje)
  cta?: string; // handle al pie (última slide)
  headline: Token[][]; // líneas → tokens
};
export type PostData = { slug: string; slides: SlideSpec[] };

const W = (t: string): Token => ({ t });
const P = (t: string): Token => ({ t, c: "p" });
const O = (t: string): Token => ({ t, c: "o" });

export const POSTS: PostData[] = [
  {
    slug: "2026-06-14-hablas-peor-que-ex",
    slides: [
      {
        character: true,
        narrow: true,
        fontSize: 82,
        headline: [[W("LE HABLAS")], [W("A LA IA PEOR")], [W("QUE A TU "), P("EX.")]],
      },
      {
        headline: [[W("EL PROBLEMA")], [W("NO ES CLAUDE.")], [W("ES CÓMO LE "), P("HABLAS.")]],
      },
      {
        fontSize: 80,
        headline: [
          [W("NO ES UN BUSCADOR.")],
          [W("ES UN "), P("ASISTENTE GENIO.")],
          [W("DALE "), O("ROL, CONTEXTO Y META.")],
        ],
      },
      {
        cta: "@contentjoako",
        headline: [[W("GUARDA ESTO")], [W("PARA TU PRÓXIMA")], [W("CHARLA CON "), P("CLAUDE.")]],
      },
    ],
  },

  // ── 2 ── Los 3 errores que arruinan tus prompts (valor + humor)
  {
    slug: "2026-06-15-3-errores-prompts",
    slides: [
      {
        fontSize: 80,
        headline: [
          [W("LA IA NO TE")],
          [W("RESPONDE MAL.")],
          [P("LE PREGUNTAS MAL.")],
          [W("Y LO HACES SIEMPRE.")],
        ],
      },
      {
        kicker: "ERROR 1",
        align: "center",
        headline: [[W("EMPIEZAS SIN")], [W("DECIRLE PARA ")], [P("QUÉ ES.")]],
      },
      {
        kicker: "ERROR 2",
        align: "center",
        fontSize: 86,
        headline: [[W("NO PIDES")], [P("FORMATO,")], [W("Y RESPONDE")], [W("COMO SE LE ANTOJA.")]],
      },
      {
        kicker: "ERROR 3",
        cta: "@contentjoako",
        fontSize: 90,
        headline: [[W("TE QUEDAS CON LA")], [P("PRIMERA QUE SALE.")], [W("DILE: ")], [O("“HAZLO MEJOR.”")]],
      },
    ],
  },

  // ── 3 ── El truco del "hazme preguntas primero" (un solo tip potente)
  {
    slug: "2026-06-16-hazme-preguntas",
    slides: [
      {
        fontSize: 84,
        headline: [[W("LE PIDES")], [W("TODO A LA IA")], [W("Y LE EXPLICAS")], [P("CASI NADA.")]],
      },
      { align: "center", headline: [[W("ANTES DE PEDIRLE")], [W("ALGO, ESCRIBE")], [W("ESTA "), P("LÍNEA:")]] },
      {
        align: "center",
        fontSize: 78,
        headline: [
          [W("“HAZME LAS")],
          [P("PREGUNTAS")],
          [W("QUE NECESITES")],
          [W("ANTES DE RESPONDER.”")],
        ],
      },
      {
        cta: "@contentjoako",
        align: "center",
        headline: [[W("PRIMERO TE")], [W("ENTIENDE, ")], [W("LUEGO ")], [O("ACIERTA.")]],
      },
    ],
  },

  // ── 4 ── Súbele un documente gigante (capacidad + chiste de procrastinación)
  {
    slug: "2026-06-17-leer-documentos",
    slides: [
      {
        character: true,
        narrow: true,
        fontSize: 78,
        headline: [[W("CLAUDE LEE 300")], [W("PÁGINAS EN")], [P("10 SEGUNDOS.")], [W("TÚ: “MAÑANA.”")]],
      },
      { align: "center", headline: [[W("SÚBELE EL PDF")], [W("Y PÍDELE")], [W("EXACTAMENTE "), P("ESTO:")]] },
      {
        align: "center",
        fontSize: 76,
        headline: [
          [W("“RESÚMELO EN")],
          [P("5 IDEAS")],
          [W("Y DAME LAS 3")],
          [O("CITAS CLAVE.”")],
        ],
      },
      {
        cta: "@contentjoako",
        align: "center",
        headline: [[W("ADIÓS A LEER")], [W("CIEN PÁGINAS")], [O("PARA NADA.")]],
      },
    ],
  },

  // ── 5 ── 3 prompts para copiar y pegar (alto guardado)
  {
    slug: "2026-06-18-prompts-para-copiar",
    slides: [
      { fontSize: 86, headline: [[W("3 PROMPTS QUE")], [W("USO CADA DÍA.")], [P("RÓBATELOS.")]] },
      {
        kicker: "PROMPT 1 · APRENDER",
        align: "center",
        fontSize: 74,
        headline: [[W("“EXPLÍCAME [X]")], [W("COMO SI TUVIERA")], [P("12 AÑOS.”")]],
      },
      {
        kicker: "PROMPT 2 · DECIDIR",
        align: "center",
        fontSize: 74,
        headline: [[W("“DAME 3 OPCIONES")], [W("Y EL "), P("PRO Y CONTRA")], [W("DE CADA UNA.”")]],
      },
      {
        kicker: "PROMPT 3 · ESCRIBIR",
        cta: "@contentjoako",
        align: "center",
        fontSize: 74,
        headline: [[W("“REESCRÍBELO")], [W("MÁS "), P("CLARO Y CORTO,")], [W("SIN PERDER LA IDEA.”")]],
      },
    ],
  },

  // ── 6 ── ChatGPT vs Claude: cuándo usar cada uno (comparación, alto guardado)
  {
    slug: "2026-06-19-chatgpt-vs-claude",
    slides: [
      {
        fontSize: 84,
        headline: [[W("¿CHATGPT O")], [P("CLAUDE?")], [W("LA RESPUESTA")], [W("CORRECTA: LOS DOS.")]],
      },
      {
        kicker: "USA CLAUDE PARA",
        align: "center",
        headline: [[W("ESCRIBIR, "), P("CÓDIGO")], [W("Y TEXTOS LARGOS.")]],
      },
      {
        kicker: "USA CHATGPT PARA",
        align: "center",
        headline: [[W("IMÁGENES, VOZ")], [W("Y "), O("BÚSQUEDA WEB.")]],
      },
      {
        cta: "@contentjoako",
        align: "center",
        headline: [[W("NO ES CUÁL ES")], [W("MEJOR.")], [W("ES CUÁL PARA "), P("QUÉ.")]],
      },
    ],
  },

  // ── 7 ── POV: le pides algo simple y te escribe una tesis (humor + tip)
  {
    slug: "2026-06-20-pov-tesis",
    slides: [
      {
        character: true,
        narrow: true,
        fontSize: 80,
        headline: [[W("LE PIDES ALGO")], [W("SIMPLE Y TE")], [W("ESCRIBE UNA "), P("TESIS.")]],
      },
      { align: "center", headline: [[W("CONTROLA EL LARGO.")], [W("SOLO "), P("DÍSELO:")]] },
      {
        align: "center",
        fontSize: 80,
        headline: [[W("“RESPONDE EN")], [P("3 BULLETS,")], [W("SIN INTRODUCCIÓN.”")]],
      },
      {
        cta: "@contentjoako",
        align: "center",
        headline: [[W("CORTO, CLARO")], [W("Y AL GRANO.")], [O("ASÍ SE PIDE.")]],
      },
    ],
  },
];

// El post "activo" por defecto = el último del registro.
export const LATEST = POSTS[POSTS.length - 1].slug;
export const getPost = (slug?: string): PostData =>
  POSTS.find((p) => p.slug === slug) ?? POSTS[POSTS.length - 1];

// Rutas por convención dentro de public/.
export const bgPath = (slug: string, i: number) => `posts/${slug}/slide${i + 1}.png`;
export const characterPath = (slug: string) => `posts/${slug}/personaje_trim.png`;
