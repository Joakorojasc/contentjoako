import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Word } from "./components/Word";
import { ClaudeChat } from "./components/ClaudeChat";
import { theme } from "./theme";

const { fontFamily: sans } = loadInter();

// === CONFIG — editá esto para crear un nuevo "Demo de truco IA" ===
// (luego regenerá la voz con scripts/tts.py y ajustá SCENES según las duraciones)
const CFG = {
  vo: "vo-truco",
  hookA: "Le di UNA frase",
  hookB: "a Claude…",
  hookSub: "(y me ahorró una semana de trabajo)",
  prompt: "Hazme un plan para lanzar mi marca en 7 días",
  reply: [
    "Día 1 · Define tu nicho y oferta",
    "Día 2 · Identidad visual + logo",
    "Día 3 · Monta tu Instagram",
    "Día 4 · Crea 5 piezas de contenido",
    "Día 5–7 · Publica y ajusta",
  ],
  payoffA: "7 días. Paso a paso.",
  payoffB: "Y es gratis.",
  ctaTop: "más trucos de IA cada día",
  handle: "@contentjoako",
};

const LEAD = 18;
const SCENES = [
  { id: "scene1", from: 0, dur: 256 },
  { id: "scene2", from: 256, dur: 414 },
  { id: "scene3", from: 670, dur: 231 },
  { id: "scene4", from: 901, dur: 383 },
] as const;
export const TOTAL_TRUCO = 1284;

const Grad: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <span
    style={{
      backgroundImage: theme.grad,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      filter: "drop-shadow(0 6px 36px rgba(255,106,43,0.3))",
      ...style,
    }}
  >
    {children}
  </span>
);

const useExit = (durationInFrames: number, len = 16) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [durationInFrames - len, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bgDeep }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(50% 30% at ${48 + Math.sin(t * 0.3) * 8}% 16%, ${theme.orange} 0%, transparent 60%)`,
          opacity: 0.32,
          filter: "blur(70px)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(50% 30% at ${55 + Math.cos(t * 0.25) * 8}% 88%, ${theme.purple} 0%, transparent 60%)`,
          opacity: 0.3,
          filter: "blur(80px)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 40%, rgba(0,0,0,0.88) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.06,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </AbsoluteFill>
  );
};

const SceneAudio: React.FC<{ id: string }> = ({ id }) => (
  <Sequence from={LEAD}>
    <Audio src={staticFile(`${CFG.vo}/${id}.wav`)} />
  </Sequence>
);

// Escena 1 — hook
const SceneHook: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const exit = useExit(durationInFrames);
  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", padding: 90, opacity: exit }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: sans,
            fontSize: 118,
            fontWeight: 800,
            color: theme.ink,
            lineHeight: 1.05,
            letterSpacing: -3,
          }}
        >
          <div style={{ overflow: "hidden", paddingBottom: 6 }}>
            <Word delay={4}>{CFG.hookA}</Word>
          </div>
          <div style={{ overflow: "hidden", paddingBottom: 6 }}>
            <Word delay={16}>
              <Grad>{CFG.hookB}</Grad>
            </Word>
          </div>
        </div>
        <div style={{ marginTop: 34 }}>
          <Word delay={34}>
            <span style={{ fontFamily: sans, fontSize: 36, color: theme.inkSoft }}>
              {CFG.hookSub}
            </span>
          </Word>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Escena 2 — demo (chat de Claude)
const SceneDemo: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const exit = useExit(durationInFrames);
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.06]);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: exit,
        transform: `scale(${zoom})`,
      }}
    >
      <ClaudeChat userText={CFG.prompt} lines={CFG.reply} />
    </AbsoluteFill>
  );
};

// Escena 3 — payoff
const ScenePayoff: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const exit = useExit(durationInFrames);
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.1]);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 90,
        opacity: exit,
        transform: `scale(${zoom})`,
      }}
    >
      <div
        style={{
          textAlign: "center",
          fontFamily: sans,
          fontSize: 110,
          fontWeight: 800,
          color: theme.ink,
          lineHeight: 1.08,
          letterSpacing: -2,
        }}
      >
        <Word delay={4}>{CFG.payoffA}</Word>
        <div style={{ marginTop: 12 }}>
          <Word delay={18}>
            <Grad>{CFG.payoffB}</Grad>
          </Word>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Escena 4 — CTA
const SceneCTA: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExit(durationInFrames);
  const pulse = 1 + 0.03 * Math.sin((frame / fps) * 4);
  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", opacity: exit }}
    >
      <div style={{ textAlign: "center" }}>
        <Word delay={4}>
          <span style={{ fontFamily: sans, fontSize: 40, color: theme.inkSoft }}>
            {CFG.ctaTop}
          </span>
        </Word>
        <div style={{ marginTop: 44, transform: `scale(${pulse})` }}>
          <Word delay={18}>
            <span
              style={{
                fontFamily: sans,
                fontSize: 66,
                fontWeight: 800,
                padding: "22px 50px",
                borderRadius: 999,
                display: "inline-block",
                backgroundImage: `linear-gradient(${theme.bg}, ${theme.bg}), ${theme.grad}`,
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                border: "3px solid transparent",
                boxShadow: "0 10px 60px rgba(168,85,247,0.25)",
              }}
            >
              <Grad>{CFG.handle}</Grad>
            </span>
          </Word>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const COMP = [SceneHook, SceneDemo, ScenePayoff, SceneCTA];

export const TrucoIAVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      <Background />
      {SCENES.map((sc, i) => {
        const C = COMP[i];
        return (
          <Sequence key={sc.id} from={sc.from} durationInFrames={sc.dur}>
            <C durationInFrames={sc.dur} />
            <SceneAudio id={sc.id} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
