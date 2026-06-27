import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { theme } from "../theme";

const { fontFamily: sans } = loadInter();

// Logo asterisco estilo Claude.
const Mark: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 4,
      background: theme.orange,
      color: "#1a1310",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.7,
      fontWeight: 900,
      flexShrink: 0,
    }}
  >
    ✳
  </div>
);

const Dots: React.FC = () => {
  const frame = useCurrentFrame();
  const dot = (i: number) => {
    const o = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin((frame - i * 6) * 0.35));
    return (
      <span
        key={i}
        style={{
          width: 14,
          height: 14,
          borderRadius: 99,
          background: theme.inkSoft,
          opacity: o,
          display: "inline-block",
        }}
      />
    );
  };
  return <div style={{ display: "flex", gap: 10 }}>{[0, 1, 2].map(dot)}</div>;
};

// Ventana de chat de Claude: el prompt entra y la respuesta aparece en streaming.
export const ClaudeChat: React.FC<{
  userText: string;
  lines: string[];
  startUser?: number;
  startResp?: number;
  lineGap?: number;
}> = ({ userText, lines, startUser = 6, startResp = 70, lineGap = 16 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const userS = spring({
    frame: frame - startUser,
    fps,
    config: { damping: 200, mass: 0.6 },
  });
  const cardS = spring({ frame, fps, config: { damping: 200 } });
  const cardScale = interpolate(cardS, [0, 1], [0.92, 1]);

  const thinking = frame > startUser + 18 && frame < startResp;

  return (
    <div
      style={{
        width: 880,
        background: "#211E1B",
        border: `1px solid ${theme.line}`,
        borderRadius: 40,
        padding: 48,
        boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
        transform: `scale(${cardScale})`,
        fontFamily: sans,
      }}
    >
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
        <Mark size={40} />
        <span style={{ color: theme.ink, fontSize: 34, fontWeight: 700 }}>Claude</span>
        <span
          style={{
            marginLeft: "auto",
            color: theme.inkSoft,
            fontSize: 24,
            border: `1px solid ${theme.line}`,
            borderRadius: 99,
            padding: "6px 18px",
          }}
        >
          Opus 4.8
        </span>
      </div>

      {/* mensaje del usuario */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 34 }}>
        <div
          style={{
            maxWidth: "85%",
            background: "rgba(255,255,255,0.07)",
            color: theme.ink,
            fontSize: 38,
            lineHeight: 1.3,
            padding: "24px 30px",
            borderRadius: 28,
            borderBottomRightRadius: 8,
            opacity: userS,
            transform: `translateY(${interpolate(userS, [0, 1], [24, 0])}px)`,
          }}
        >
          {userText}
        </div>
      </div>

      {/* respuesta de Claude */}
      <div style={{ display: "flex", gap: 18 }}>
        <Mark size={46} />
        <div style={{ flex: 1, minHeight: 60 }}>
          {thinking && <Dots />}
          {lines.map((l, i) => {
            const s = spring({
              frame: frame - (startResp + i * lineGap),
              fps,
              config: { damping: 200, mass: 0.5 },
            });
            return (
              <div
                key={i}
                style={{
                  color: theme.ink,
                  fontSize: 40,
                  lineHeight: 1.45,
                  fontWeight: 500,
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [16, 0])}px)`,
                }}
              >
                {l}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
