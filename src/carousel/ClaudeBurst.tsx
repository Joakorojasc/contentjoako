import React from "react";

// Logo "burst" de Claude (asterisco de muchos rayos) + sticker circular con flecha.
export const ClaudeBurst: React.FC<{ size?: number; color?: string }> = ({
  size = 120,
  color = "#D97757",
}) => {
  const rays = 14;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {Array.from({ length: rays }).map((_, i) => {
        const a = (i / rays) * Math.PI * 2;
        const x = 50 + Math.cos(a) * 42;
        const y = 50 + Math.sin(a) * 42;
        return (
          <line
            key={i}
            x1={50}
            y1={50}
            x2={x}
            y2={y}
            stroke={color}
            strokeWidth={6.5}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

// Sticker: círculo claro con el burst dentro y una flecha curva señalándolo.
export const ClaudeSticker: React.FC<{ size?: number }> = ({ size = 190 }) => (
  <div style={{ position: "relative", width: size * 1.7, height: size * 1.3 }}>
    {/* flecha curva dibujada a mano */}
    <svg
      width={size * 1.7}
      height={size * 1.3}
      viewBox="0 0 170 130"
      style={{ position: "absolute", inset: 0 }}
    >
      <path
        d="M14 96 C 30 118, 70 120, 96 86"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d="M96 86 L 84 92 M96 86 L 92 99"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={6}
        strokeLinecap="round"
      />
    </svg>
    {/* círculo con el logo */}
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#F7F4EE",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
      }}
    >
      <ClaudeBurst size={size * 0.62} />
    </div>
  </div>
);
