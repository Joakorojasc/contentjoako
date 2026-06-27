import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Palabra que entra con spring (sube + aparece). La base de la tipografía cinética.
export const Word: React.FC<{
  children: React.ReactNode;
  delay?: number;
  damping?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, damping = 200, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping, mass: 0.6, stiffness: 120 },
  });

  const y = interpolate(s, [0, 1], [60, 0]);
  const opacity = interpolate(s, [0, 1], [0, 1]);

  return (
    <span
      style={{
        display: "inline-block",
        transform: `translateY(${y}px)`,
        opacity,
        willChange: "transform, opacity",
        ...style,
      }}
    >
      {children}
    </span>
  );
};
