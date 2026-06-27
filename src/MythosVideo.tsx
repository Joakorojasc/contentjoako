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
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Word } from "./components/Word";
import { theme } from "./theme";

const { fontFamily: serif } = loadPlayfair();
const { fontFamily: sans } = loadInter();

// === Tiempos por escena (frames @60fps), derivados de la duración del voiceover ===
const LEAD = 18; // los visuales entran ~0.3s antes que la voz
export const SCENES = [
  { id: "scene1", from: 0, dur: 314 },
  { id: "scene2", from: 314, dur: 360 },
  { id: "scene3", from: 674, dur: 164 },
  { id: "scene4", from: 838, dur: 402 },
] as const;
export const TOTAL = 1240;

// Texto con gradiente de marca (naranja → morado).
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
      filter: "drop-shadow(0 6px 40px rgba(255,106,43,0.35))",
      ...style,
    }}
  >
    {children}
  </span>
);

// Fade de salida en los últimos `len` frames de la escena.
const useExit = (durationInFrames: number, len = 16) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [durationInFrames - len, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

// Fondo: negro + orbe naranja y orbe morado a la deriva + viñeta + grano.
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ox = 30 + Math.sin(t * 0.35) * 14;
  const oy = 26 + Math.cos(t * 0.28) * 10;
  const px = 70 + Math.cos(t * 0.3) * 14;
  const py = 74 + Math.sin(t * 0.24) * 10;
  const pulseO = 0.55 + 0.25 * Math.sin(t * 0.8);
  const pulseP = 0.5 + 0.25 * Math.cos(t * 0.6);
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bgDeep }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(38% 26% at ${ox}% ${oy}%, ${theme.orange} 0%, transparent 62%)`,
          opacity: pulseO * 0.6,
          filter: "blur(60px)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(40% 28% at ${px}% ${py}%, ${theme.purple} 0%, transparent 62%)`,
          opacity: pulseP * 0.55,
          filter: "blur(70px)",
        }}
      />
      {/* viñeta */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 45%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      {/* grano */}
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
    <Audio src={staticFile(`vo/${id}.wav`)} />
  </Sequence>
);

// Escena 1 — apertura
const SceneIntro: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useExit(durationInFrames);
  const s = spring({ frame: frame - 12, fps, config: { damping: 200, mass: 1 } });
  const scale = interpolate(s, [0, 1], [0.84, 1]);
  const lineW = interpolate(s, [0, 1], [0, 220]);
  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", opacity: exit }}
    >
      <div style={{ textAlign: "center", transform: `scale(${scale})` }}>
        <Word delay={2}>
          <span
            style={{
              fontFamily: sans,
              fontSize: 30,
              letterSpacing: 8,
              fontWeight: 600,
              textTransform: "uppercase",
              color: theme.orange,
            }}
          >
            contentjoako
          </span>
        </Word>
        <div
          style={{
            fontFamily: serif,
            fontSize: 230,
            fontWeight: 700,
            lineHeight: 1,
            marginTop: 18,
            letterSpacing: -4,
          }}
        >
          <Word delay={12}>
            <Grad>Mythos</Grad>
          </Word>
        </div>
        <div
          style={{
            height: 4,
            width: lineW,
            margin: "26px auto 0",
            background: theme.grad,
            borderRadius: 2,
          }}
        />
        <div style={{ marginTop: 26 }}>
          <Word delay={26}>
            <span style={{ fontFamily: sans, fontSize: 34, color: theme.inkSoft }}>
              lo que crees de la IA… y lo que es
            </span>
          </Word>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Escena 2 — tipografía cinética
const SceneHook: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const exit = useExit(durationInFrames);
  const lines = ["Dicen que la IA", "te va a reemplazar.", "Pero la verdad…"];
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        paddingLeft: 110,
        paddingRight: 110,
        opacity: exit,
      }}
    >
      <div
        style={{
          fontFamily: sans,
          fontSize: 90,
          fontWeight: 700,
          color: theme.ink,
          lineHeight: 1.08,
          letterSpacing: -2,
        }}
      >
        {lines.map((l, i) => (
          <div key={i} style={{ overflow: "hidden", paddingBottom: 8 }}>
            <Word delay={i * 26 + 6}>
              {i === 2 ? <Grad>{l}</Grad> : l}
            </Word>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Escena 3 — statement con zoom
const SceneStatement: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const exit = useExit(durationInFrames);
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.14]);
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
          fontFamily: serif,
          fontSize: 118,
          fontWeight: 700,
          color: theme.ink,
          lineHeight: 1.05,
        }}
      >
        <Word delay={4}>No reemplaza</Word>
        <br />
        <Word delay={20}>
          <Grad style={{ fontStyle: "italic" }}>al que la usa.</Grad>
        </Word>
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
            cada día un truco real de IA
          </span>
        </Word>
        <div style={{ marginTop: 44, transform: `scale(${pulse})` }}>
          <Word delay={18}>
            <span
              style={{
                fontFamily: sans,
                fontSize: 66,
                fontWeight: 800,
                color: theme.ink,
                padding: "22px 50px",
                borderRadius: 999,
                display: "inline-block",
                background: "rgba(255,255,255,0.03)",
                border: "3px solid transparent",
                backgroundImage: `linear-gradient(${theme.bg}, ${theme.bg}), ${theme.grad}`,
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                boxShadow: "0 10px 60px rgba(168,85,247,0.25)",
              }}
            >
              <Grad>@contentjoako</Grad>
            </span>
          </Word>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Barra de progreso con gradiente de marca.
const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const w = interpolate(frame, [0, durationInFrames], [0, 100]);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end" }}>
      <div style={{ height: 8, backgroundColor: theme.line, margin: "0 0 70px" }}>
        <div style={{ height: "100%", width: `${w}%`, background: theme.grad }} />
      </div>
    </AbsoluteFill>
  );
};

const SCENE_COMP = [SceneIntro, SceneHook, SceneStatement, SceneCTA];

export const MythosVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      <Background />
      {SCENES.map((sc, i) => {
        const Comp = SCENE_COMP[i];
        return (
          <Sequence key={sc.id} from={sc.from} durationInFrames={sc.dur}>
            <Comp durationInFrames={sc.dur} />
            <SceneAudio id={sc.id} />
          </Sequence>
        );
      })}
      <Progress />
    </AbsoluteFill>
  );
};
