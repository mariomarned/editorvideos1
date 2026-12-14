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

type SparkleConfig = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  size: number;
  fill: string;
  phase: number;
  speed: number;
};

const SPARKLES: SparkleConfig[] = [
  {
    top: 40,
    left: 18,
    size: 40,
    fill: NED_REEL_THEME.colors.yellow,
    phase: 0,
    speed: 10,
  },
  {
    top: 120,
    right: 22,
    size: 32,
    fill: NED_REEL_THEME.colors.magenta,
    phase: 1.8,
    speed: 13,
  },
  {
    bottom: 95,
    left: 28,
    size: 30,
    fill: NED_REEL_THEME.colors.magenta,
    phase: 3.1,
    speed: 11,
  },
  {
    bottom: 50,
    right: 16,
    size: 42,
    fill: NED_REEL_THEME.colors.yellow,
    phase: 4.5,
    speed: 14,
  },
];

type AnimatedSceneImageProps = {
  src: string;
  durationInFrames: number;
  initialScale?: number;
  imageOffsetY?: number;
  imageScaleMultiplier?: number;
  children?: React.ReactNode;
};

/**
 * Motor de animación para capturas estáticas:
 * - Entrada elástica desde abajo con spring
 * - Flotación y micro-rotación continua (sin congelarse)
 * - 4 destellos SVG minimalistas desfasados
 * - Transición rápida de salida en los últimos 6 frames
 * - Fusión invisible con el fondo crema #FAF7F2 usando multiply + maskImage
 */
export const AnimatedSceneImage: React.FC<AnimatedSceneImageProps> = ({
  src,
  durationInFrames,
  initialScale = 0.92,
  imageOffsetY = 0,
  imageScaleMultiplier = 1,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    fps,
    frame,
    config: { damping: 13, stiffness: 120 },
  });

  const entranceY = interpolate(entrance, [0, 1], [120, 0]);
  const entranceScale = interpolate(entrance, [0, 1], [initialScale, 1]);

  // Vida continua
  const floatY = Math.sin(frame / 14) * 8;
  const microRotate = Math.sin(frame / 20) * 0.8;

  // Transición de salida en los últimos 6 frames
  const exitStart = Math.max(0, durationInFrames - 6);
  const exitScale = interpolate(frame, [exitStart, durationInFrames], [1, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(
    frame,
    [exitStart, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const combinedScale = entranceScale * exitScale * imageScaleMultiplier;

  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 12,
        opacity: exitOpacity,
      }}
    >
      {/* Destellos vectoriales minimalistas */}
      {SPARKLES.map((sp, idx) => {
        const pulse = (Math.sin(frame / sp.speed + sp.phase) + 1) / 2;
        const sparkleScale = 0.65 + pulse * 0.55;
        const sparkleOpacity = 0.45 + pulse * 0.55;
        const sparkleRot = Math.sin(frame / (sp.speed * 1.4) + sp.phase) * 14;

        return (
          <svg
            key={idx}
            width={sp.size}
            height={sp.size}
            viewBox="0 0 40 40"
            style={{
              position: "absolute",
              top: sp.top,
              bottom: sp.bottom,
              left: sp.left,
              right: sp.right,
              transform: `scale(${sparkleScale}) rotate(${sparkleRot}deg)`,
              opacity: sparkleOpacity,
              zIndex: 5,
            }}
          >
            <path
              d="M20 2 L24.8 15.2 L38 20 L24.8 24.8 L20 38 L15.2 24.8 L2 20 L15.2 15.2 Z"
              fill={sp.fill}
              stroke={NED_REEL_THEME.colors.charcoal}
              strokeWidth={3}
              strokeLinejoin="round"
            />
          </svg>
        );
      })}

      {/* Celular animado con fusión crema */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${entranceY + floatY + imageOffsetY}px) scale(${combinedScale}) rotate(${microRotate}deg)`,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            width: "auto",
            height: "100%",
            objectFit: "contain",
            mixBlendMode: "multiply",
            WebkitMaskImage:
              "radial-gradient(ellipse 92% 92% at 50% 50%, #000 76%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 92% 92% at 50% 50%, #000 76%, transparent 100%)",
          }}
        />
      </div>

      {/* Badges flotantes pasados como children */}
      {children}
    </div>
  );
};
