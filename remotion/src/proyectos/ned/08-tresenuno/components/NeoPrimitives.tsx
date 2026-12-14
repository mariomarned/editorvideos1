import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { NED_REEL_THEME } from "../theme";

type ShadowColor = "magenta" | "yellow";

const resolveShadow = (shadowColor: ShadowColor): string => {
  const hex =
    shadowColor === "yellow"
      ? NED_REEL_THEME.colors.yellow
      : NED_REEL_THEME.colors.magenta;
  return `${NED_REEL_THEME.shadowOffset} ${hex}`;
};

type NeoCardProps = {
  children: React.ReactNode;
  background?: string;
  shadowColor?: ShadowColor;
  style?: React.CSSProperties;
};

export const NeoCard: React.FC<NeoCardProps> = ({
  children,
  background = NED_REEL_THEME.colors.white,
  shadowColor = "magenta",
  style,
}) => {
  return (
    <div
      style={{
        backgroundColor: background,
        color: NED_REEL_THEME.colors.charcoal,
        border: NED_REEL_THEME.border,
        borderRadius: NED_REEL_THEME.radiusCard,
        boxShadow: resolveShadow(shadowColor),
        padding: "22px 30px",
        fontFamily: NED_REEL_THEME.fonts.heading,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type NeoPillProps = {
  children: React.ReactNode;
  background?: string;
  textColor?: string;
  shadowColor?: ShadowColor;
  style?: React.CSSProperties;
};

export const NeoPill: React.FC<NeoPillProps> = ({
  children,
  background = NED_REEL_THEME.colors.yellow,
  textColor = NED_REEL_THEME.colors.charcoal,
  shadowColor = "magenta",
  style,
}) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: background,
        color: textColor,
        border: NED_REEL_THEME.border,
        borderRadius: NED_REEL_THEME.radiusPill,
        boxShadow: resolveShadow(shadowColor),
        padding: "14px 32px",
        fontFamily: NED_REEL_THEME.fonts.heading,
        fontWeight: 900,
        letterSpacing: 0.4,
        textAlign: "center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type SceneHeaderProps = {
  pillText: string;
  subtitleText: string;
  pillBackground?: string;
  pillTextColor?: string;
  shadowColor?: ShadowColor;
  topOffset?: number;
  startFrame?: number;
};

/**
 * Bloque superior reutilizable con píldora Soft Neubrutalism y subtítulo limpio.
 */
export const SceneHeader: React.FC<SceneHeaderProps> = ({
  pillText,
  subtitleText,
  pillBackground = NED_REEL_THEME.colors.yellow,
  pillTextColor = NED_REEL_THEME.colors.charcoal,
  shadowColor = "magenta",
  topOffset = 20,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const progress = spring({
    fps,
    frame: localFrame,
    config: { damping: 12, stiffness: 150 },
  });

  const translateY = interpolate(progress, [0, 1], [-28, 0]);
  const scale = interpolate(progress, [0, 1], [0.88, 1]);
  const opacity = interpolate(progress, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        marginTop: topOffset,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 18,
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
        zIndex: 10,
      }}
    >
      <NeoPill
        background={pillBackground}
        textColor={pillTextColor}
        shadowColor={shadowColor}
        style={{ fontSize: 38, lineHeight: 1.15 }}
      >
        {pillText}
      </NeoPill>
      <div
        style={{
          fontFamily: NED_REEL_THEME.fonts.body,
          fontWeight: 800,
          fontSize: 34,
          lineHeight: 1.25,
          color: NED_REEL_THEME.colors.charcoal,
          maxWidth: 780,
          padding: "8px 18px",
          borderRadius: 14,
          backgroundColor: "rgba(250, 247, 242, 0.88)",
        }}
      >
        {subtitleText}
      </div>
    </div>
  );
};

type FloatingBadgeProps = {
  children: React.ReactNode;
  triggerFrame: number;
  background?: string;
  shadowColor?: ShadowColor;
  rotateDeg?: number;
  style?: React.CSSProperties;
};

export const FloatingBadge: React.FC<FloatingBadgeProps> = ({
  children,
  triggerFrame,
  background = NED_REEL_THEME.colors.white,
  shadowColor = "yellow",
  rotateDeg = 3,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < triggerFrame) {
    return null;
  }

  const pop = spring({
    fps,
    frame: frame - triggerFrame,
    config: { damping: 10, stiffness: 190 },
  });

  const scale = interpolate(pop, [0, 1], [0.25, 1]);
  const opacity = interpolate(pop, [0, 0.35], [0, 1], {
    extrapolateRight: "clamp",
  });
  const hover = Math.sin((frame - triggerFrame) / 12) * 4;

  return (
    <div
      style={{
        position: "absolute",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        backgroundColor: background,
        color: NED_REEL_THEME.colors.charcoal,
        border: NED_REEL_THEME.border,
        borderRadius: NED_REEL_THEME.radiusCard,
        boxShadow: resolveShadow(shadowColor),
        padding: "14px 22px",
        fontFamily: NED_REEL_THEME.fonts.heading,
        fontWeight: 900,
        fontSize: 28,
        lineHeight: 1,
        whiteSpace: "nowrap",
        transform: `translateY(${hover}px) scale(${scale}) rotate(${rotateDeg}deg)`,
        opacity,
        zIndex: 20,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type ProgressBarProps = {
  totalFrames: number;
};

export const ProgressBar: React.FC<ProgressBarProps> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [0, totalFrames - 1], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 120,
        right: 120,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 840,
          height: 6,
          borderRadius: 999,
          backgroundColor: NED_REEL_THEME.colors.railBg,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            backgroundColor: NED_REEL_THEME.colors.magenta,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
};

type FooterNedProps = {
  src: string;
};

export const FooterNed: React.FC<FooterNedProps> = ({ src }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideUp = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 220,
        backgroundColor: NED_REEL_THEME.colors.white,
        borderTop: NED_REEL_THEME.border,
        boxShadow: `0 -6px 0 ${NED_REEL_THEME.colors.yellow}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 36px 14px",
        zIndex: 48,
        pointerEvents: "none",
        transform: `translateY(${interpolate(slideUp, [0, 1], [44, 0])}px)`,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          maxWidth: 980,
          maxHeight: 186,
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
};
