import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { getPost, bgPath, characterPath, LATEST, type Token } from "./slides";

const { fontFamily: anton } = loadAnton();
const { fontFamily: inter } = loadInter();

const HL = { p: "#B98BFF", o: "#FF8A3D" } as const;

export const CAROUSEL_W = 1080;
export const CAROUSEL_H = 1350;
export const SLIDE_DUR = 180; // 3s por slide (loop)

export const Slide: React.FC<{ index?: number; post?: string }> = ({
  index = 0,
  post = LATEST,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const data = getPost(post);
  const slide = data.slides[index] ?? data.slides[0];
  const isHook = index === 0;

  // Ken Burns: zoom lento del fondo (slides de desarrollo).
  const drift = interpolate(frame, [0, durationInFrames], [1.05, 1.14]);
  // Hook: punch-in dramático — arranca muy cerca y se asienta con un spring,
  // luego sigue un drift más amplio. Más energía en los primeros 0-3s.
  const punch = spring({ frame, fps, config: { damping: 18, mass: 0.9 } });
  const hookDrift = interpolate(frame, [0, durationInFrames], [1.16, 1.32]);
  const zoom = isHook ? interpolate(punch, [0, 1], [1.34, 1]) * hookDrift : drift;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0a09" }}>
      {/* fondo */}
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Img
          src={staticFile(bgPath(data.slug, index))}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.82) contrast(1.05) saturate(1.06)",
          }}
        />
      </AbsoluteFill>

      {/* grade de marca */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(255,106,43,0.08) 0%, transparent 35%, rgba(124,58,237,0.12) 100%)",
          mixBlendMode: "overlay",
        }}
      />
      {/* scrim para legibilidad */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.40) 0%, transparent 26%, transparent 38%, rgba(0,0,0,0.92) 90%)",
        }}
      />

      {/* personaje recortado flotando (capa frontal con sombra) */}
      {slide.character && <Character src={characterPath(data.slug)} />}

      {/* marca de agua con crédito a Claude */}
      <Watermark />

      {/* titular */}
      <Headline
        lines={slide.headline}
        narrow={slide.narrow}
        fontSize={slide.fontSize ?? 96}
        kicker={slide.kicker}
        align={slide.align}
      />

      {/* dots + handle */}
      <Footer index={index} total={data.slides.length} cta={slide.cta} />
    </AbsoluteFill>
  );
};

const Character: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 4, fps, config: { damping: 16, mass: 0.8 } });
  const bob = Math.sin((frame / fps) * 1.6) * 10; // flotar sutil
  const tilt = Math.sin((frame / fps) * 1.2) * 1.2;
  return (
    <div
      style={{
        position: "absolute",
        right: 24,
        bottom: 0,
        height: 1080,
        transform: `translateY(${bob + interpolate(enter, [0, 1], [60, 0])}px) rotate(${tilt}deg)`,
        opacity: enter,
        transformOrigin: "bottom center",
        filter: "drop-shadow(-18px 26px 30px rgba(0,0,0,0.55))",
      }}
    >
      <Img src={staticFile(src)} style={{ height: "100%" }} />
    </div>
  );
};

const Watermark: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 70,
      bottom: 520,
      display: "flex",
      alignItems: "center",
      gap: 16,
      opacity: 0.95,
    }}
  >
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: 13,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.16)",
      }}
    >
      <Img
        src={staticFile("brand/claudecode.webp")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
    <span
      style={{
        fontFamily: inter,
        fontWeight: 300,
        fontSize: 33,
        color: "#fff",
        letterSpacing: 1,
      }}
    >
      contentjoako
    </span>
  </div>
);

const Headline: React.FC<{
  lines: Token[][];
  narrow?: boolean;
  fontSize: number;
  kicker?: string;
  align?: "center";
}> = ({ lines, narrow, fontSize, kicker, align }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = spring({ frame: frame - 2, fps, config: { damping: 200, mass: 0.5 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: align === "center" ? 70 : narrow ? 440 : 70,
        bottom: 200,
        fontFamily: anton,
        fontSize,
        lineHeight: 0.98,
        textTransform: "uppercase",
        letterSpacing: 0.5,
        textAlign: align === "center" ? "center" : "left",
      }}
    >
      {kicker && (
        <div
          style={{
            fontFamily: inter,
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: 6,
            color: "#FF8A3D",
            marginBottom: 22,
            opacity: k,
            transform: `translateY(${interpolate(k, [0, 1], [16, 0])}px)`,
          }}
        >
          {kicker}
        </div>
      )}
      {lines.map((line, i) => {
        const s = spring({
          frame: frame - (8 + i * 6),
          fps,
          config: { damping: 200, mass: 0.5 },
        });
        return (
          <div
            key={i}
            style={{
              opacity: s,
              transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
              textShadow: "0 4px 26px rgba(0,0,0,0.7)",
            }}
          >
            {line.map((tok, j) => (
              <span key={j} style={{ color: tok.c ? HL[tok.c] : "#FFFFFF" }}>
                {tok.t}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
};

const Footer: React.FC<{ index: number; total: number; cta?: string }> = ({
  index,
  total,
  cta,
}) => (
  <div
    style={{
      position: "absolute",
      left: 70,
      right: 70,
      bottom: 90,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <div style={{ display: "flex", gap: 12 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: i === index ? 40 : 14,
            height: 14,
            borderRadius: 99,
            background: i === index ? "#FF8A3D" : "rgba(255,255,255,0.4)",
          }}
        />
      ))}
    </div>
    {cta ? (
      <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 38, color: "#fff" }}>
        {cta}
      </span>
    ) : (
      <span style={{ fontFamily: inter, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,0.7)" }}>
        desliza →
      </span>
    )}
  </div>
);
