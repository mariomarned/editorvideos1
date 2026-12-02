import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { NED_THEME } from "../theme";

interface IconProps {
  size?: number;
  color?: string;
}

const strokeProps = (color: string) => ({
  stroke: color,
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconCalculator: React.FC<IconProps> = ({
  size = 34,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="4" y="2" width="16" height="20" rx="3" {...strokeProps(color)} />
    <rect x="7.5" y="5.5" width="9" height="4" rx="1" fill={color} />
    <circle cx="8.5" cy="13" r="1.2" fill={color} />
    <circle cx="12" cy="13" r="1.2" fill={color} />
    <circle cx="15.5" cy="13" r="1.2" fill={color} />
    <circle cx="8.5" cy="17" r="1.2" fill={color} />
    <circle cx="12" cy="17" r="1.2" fill={color} />
    <circle cx="15.5" cy="17" r="1.2" fill={color} />
  </svg>
);

export const IconStar: React.FC<IconProps> = ({
  size = 32,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"
      {...strokeProps(color)}
      fill={NED_THEME.colors.yellow}
    />
  </svg>
);

export const IconUsers: React.FC<IconProps> = ({
  size = 32,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="7.5" r="3.5" {...strokeProps(color)} />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" {...strokeProps(color)} />
    <circle cx="17.5" cy="8.5" r="2.5" {...strokeProps(color)} />
    <path d="M17.5 14a5 5 0 0 1 4 5.5" {...strokeProps(color)} />
  </svg>
);

export const IconGift: React.FC<IconProps> = ({
  size = 32,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="8" width="18" height="4" rx="1" {...strokeProps(color)} />
    <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" {...strokeProps(color)} />
    <path d="M12 8v13" {...strokeProps(color)} />
    <path d="M12 8H8.5a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8z" {...strokeProps(color)} />
    <path d="M12 8h3.5a2.5 2.5 0 1 0 0-5C13 3 12 8 12 8z" {...strokeProps(color)} />
  </svg>
);

export const IconSliders: React.FC<IconProps> = ({
  size = 32,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 6h16M4 12h16M4 18h16" {...strokeProps(color)} />
    <circle cx="9" cy="6" r="2.3" fill={NED_THEME.colors.yellow} {...strokeProps(color)} />
    <circle cx="15" cy="12" r="2.3" fill={NED_THEME.colors.magenta} {...strokeProps(color)} />
    <circle cx="10" cy="18" r="2.3" fill={NED_THEME.colors.mint} {...strokeProps(color)} />
  </svg>
);

export const IconHeart: React.FC<IconProps> = ({
  size = 32,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.6 4.5 7 4.5c2 0 3.7 1.1 5 2.8 1.3-1.7 3-2.8 5-2.8 3.4 0 5.4 3.5 4.2 6.8-1.7 4.5-9.2 9.2-9.2 9.2z"
      fill={NED_THEME.colors.magenta}
      {...strokeProps(color)}
    />
  </svg>
);

export const IconStore: React.FC<IconProps> = ({
  size = 34,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M3 9l1.5-5h15L21 9" {...strokeProps(color)} />
    <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" {...strokeProps(color)} />
    <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" {...strokeProps(color)} />
    <rect x="9.5" y="14.5" width="5" height="6.5" rx="0.8" {...strokeProps(color)} />
  </svg>
);

export const IconTarget: React.FC<IconProps> = ({
  size = 34,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" {...strokeProps(color)} />
    <circle cx="12" cy="12" r="5" {...strokeProps(color)} />
    <circle cx="12" cy="12" r="1.8" fill={NED_THEME.colors.magenta} />
  </svg>
);

export const IconCrown: React.FC<IconProps> = ({
  size = 34,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z"
      fill={NED_THEME.colors.yellow}
      {...strokeProps(color)}
    />
    <path d="M4 21h16" {...strokeProps(color)} />
  </svg>
);

export const IconSearch: React.FC<IconProps> = ({
  size = 36,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="7" {...strokeProps(color)} />
    <path d="M20 20l-3.8-3.8" {...strokeProps(color)} />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({
  size = 28,
  color = NED_THEME.colors.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M5 12.5l4.5 4.5L19 7.5" {...strokeProps(color)} />
  </svg>
);

export const IconSpark: React.FC<IconProps> = ({
  size = 28,
  color = NED_THEME.colors.yellow,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4-6.4-2.1 6.4-2.1L12 2z"
      fill={color}
      stroke={NED_THEME.colors.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Fondo arquitectónico con grilla de puntos y acentos geométricos flotantes.
 */
export const DotGridBackdrop: React.FC<{
  variant: "magenta" | "cream";
}> = ({ variant }) => {
  const frame = useCurrentFrame();
  const floatA = Math.sin(frame / 28) * 12;
  const floatB = Math.cos(frame / 22) * 14;
  const isMagenta = variant === "magenta";

  const dotColor = isMagenta
    ? "rgba(255, 255, 255, 0.14)"
    : "rgba(30, 30, 36, 0.08)";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        backgroundImage: `radial-gradient(${dotColor} 2.2px, transparent 2.2px)`,
        backgroundSize: "34px 34px",
      }}
    >
      {/* Círculo decorativo superior derecho */}
      <div
        style={{
          position: "absolute",
          top: -70 + floatA,
          right: -60,
          width: 240,
          height: 240,
          borderRadius: 999,
          border: `6px solid ${
            isMagenta ? "rgba(255, 231, 0, 0.35)" : "rgba(196, 34, 125, 0.16)"
          }`,
        }}
      />

      {/* Estrella / Sparkle lateral izquierdo */}
      <div
        style={{
          position: "absolute",
          top: 320 + floatB,
          left: 34,
          opacity: isMagenta ? 0.85 : 0.7,
          transform: `rotate(${frame * 0.4}deg)`,
        }}
      >
        <IconSpark
          size={42}
          color={isMagenta ? NED_THEME.colors.yellow : NED_THEME.colors.magenta}
        />
      </div>

      {/* Estrella / Sparkle derecho medio */}
      <div
        style={{
          position: "absolute",
          bottom: 420 - floatA,
          right: 42,
          opacity: isMagenta ? 0.75 : 0.65,
          transform: `rotate(${-frame * 0.35}deg)`,
        }}
      >
        <IconSpark
          size={36}
          color={isMagenta ? NED_THEME.colors.mint : NED_THEME.colors.yellow}
        />
      </div>
    </div>
  );
};

/**
 * Banda curva inferior oficial NED con `remotion/public/ned/material/footerNED.png`.
 */
export const FooterNedBand: React.FC<{
  variant: "magenta" | "cream";
}> = ({ variant }) => {
  const isMagentaBg = variant === "magenta";
  const strokeColor = isMagentaBg
    ? NED_THEME.colors.yellow
    : NED_THEME.colors.dark;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 300,
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      <svg
        width="1080"
        height="300"
        viewBox="0 0 1080 300"
        style={{ position: "absolute", bottom: 0, left: 0 }}
      >
        <path
          d="M0,64 Q540,-18 1080,56 L1080,300 L0,300 Z"
          fill={NED_THEME.colors.magenta}
        />
        <path
          d="M0,64 Q540,-18 1080,56"
          fill="none"
          stroke={strokeColor}
          strokeWidth="6"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 28px",
        }}
      >
        <Img
          src={staticFile("ned/material/footerNED.png")}
          style={{
            width: "100%",
            maxHeight: 225,
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
};
