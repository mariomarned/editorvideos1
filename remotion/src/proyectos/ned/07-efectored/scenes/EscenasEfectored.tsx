import React from "react";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EFECTORED_ASSETS, EFECTORED_CLIPS, EFECTORED_THEME } from "../theme";

/**
 * Contenedor 1080×1700 ubicado exactamente encima del footer oficial NED (220 px).
 * Aplica crossfade suave de entrada/salida y permite desplazar verticalmente el clip
 * cuando el material original tiene texto cerca del borde inferior.
 */
const ClipEscenarioEfectored: React.FC<{
  src: string;
  durationInFrames: number;
  videoOffsetY?: number;
  playbackRate?: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
  children?: React.ReactNode;
}> = ({
  src,
  durationInFrames,
  videoOffsetY = 0,
  playbackRate = 1,
  fadeIn = true,
  fadeOut = true,
  children,
}) => {
  const frame = useCurrentFrame();

  const opIn = fadeIn
    ? interpolate(frame, [0, 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const opOut = fadeOut
    ? interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const scaleIn = fadeIn
    ? interpolate(frame, [0, 10], [1.02, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const scaleOut = fadeOut
    ? interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0.99], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const scale = fadeOut && frame >= durationInFrames - 6 ? scaleOut : scaleIn;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 220,
        overflow: "hidden",
        backgroundColor: EFECTORED_THEME.colors.darkBg,
        opacity: Math.min(opIn, opOut),
        scale: `${scale}`,
      }}
    >
      <Video
        src={staticFile(src)}
        muted
        playbackRate={playbackRate}
        objectFit="cover"
        style={{
          position: "absolute",
          left: 0,
          top: videoOffsetY,
          width: 1080,
          height: 1920,
        }}
      />
      {children}
    </div>
  );
};

/**
 * Barrido diagonal sutil con los colores de NED para acompañar los cortes.
 */
export const BarridoMarcaNed: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 4, 12], [0, 0.22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateX = interpolate(progress, [0, 1], [-1200, 1200]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 45 }}>
      <div
        style={{
          position: "absolute",
          top: "-25%",
          left: 0,
          width: 420,
          height: "150%",
          background: `linear-gradient(90deg, transparent 0%, ${EFECTORED_THEME.colors.yellow} 45%, ${EFECTORED_THEME.colors.magenta} 65%, transparent 100%)`,
          opacity,
          transform: `translateX(${translateX}px) rotate(18deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Barra superior de progreso global.
 */
export const BarraProgresoSuperior: React.FC<{
  totalFrames: number;
}> = ({ totalFrames }) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / totalFrames));

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 10,
        backgroundColor: "rgba(30, 30, 36, 0.16)",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: `linear-gradient(90deg, ${EFECTORED_THEME.colors.magenta}, ${EFECTORED_THEME.colors.yellow})`,
          transformOrigin: "left center",
          transform: `scaleX(${progress})`,
        }}
      />
    </div>
  );
};

/**
 * Cabecera discreta NED para Escenas 2 a 5 donde el margen superior está despejado.
 */
export const CabeceraNed: React.FC<{
  etiqueta: string;
  desdeFrame?: number;
}> = ({ etiqueta, desdeFrame = 218 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < desdeFrame) return null;

  const intro = spring({
    frame: frame - desdeFrame,
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 44,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 50,
        pointerEvents: "none",
        opacity: intro,
        translate: `0px ${interpolate(intro, [0, 1], [-20, 0])}px`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "8px 20px",
          borderRadius: 999,
          backgroundColor: EFECTORED_THEME.colors.cream,
          border: `3.5px solid ${EFECTORED_THEME.colors.dark}`,
          boxShadow: `5px 5px 0px ${EFECTORED_THEME.colors.magenta}`,
        }}
      >
        <Img
          src={staticFile(EFECTORED_ASSETS.logoPrincipal)}
          style={{ height: 34, width: "auto", display: "block" }}
        />
        <span
          style={{
            display: "inline-block",
            padding: "3px 14px",
            borderRadius: 999,
            backgroundColor: EFECTORED_THEME.colors.yellow,
            border: `2.5px solid ${EFECTORED_THEME.colors.dark}`,
            fontFamily: EFECTORED_THEME.fonts.heading,
            fontSize: 22,
            fontWeight: 800,
            color: EFECTORED_THEME.colors.dark,
            letterSpacing: "0.02em",
          }}
        >
          {etiqueta}
        </span>
      </div>
    </div>
  );
};

/**
 * Footer oficial NED fijo en la parte inferior con estilo Soft Neubrutalism.
 */
export const FooterNedEfectored: React.FC = () => {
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
        backgroundColor: EFECTORED_THEME.colors.white,
        borderTop: `4px solid ${EFECTORED_THEME.colors.dark}`,
        boxShadow: `0 -6px 0 ${EFECTORED_THEME.colors.yellow}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 36px 14px",
        zIndex: 48,
        pointerEvents: "none",
        translate: `0px ${interpolate(slideUp, [0, 1], [44, 0])}px`,
      }}
    >
      <Img
        src={staticFile(EFECTORED_ASSETS.footer)}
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

/**
 * Escena 1: El Origen (1.mp4, 224 frames @ 0.78x, incluye 2.00 s de intro visual).
 * Desplaza verticalmente el clip (-135 px) para mostrar completos "COMERCIO LOCAL" arriba
 * y "El comercio digital que creamos entre todos" encima del footer NED.
 */
export const Escena1Origen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.65 },
  });

  const pulseProgress = interpolate(frame, [124, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ClipEscenarioEfectored
      src={EFECTORED_CLIPS.s1}
      durationInFrames={224}
      videoOffsetY={-135}
      playbackRate={0.78}
      fadeIn={false}
      fadeOut
    >
      {/* Badge circular oficial NED discreto en esquina superior derecha */}
      <div
        style={{
          position: "absolute",
          top: 28,
          right: 32,
          width: 78,
          height: 78,
          borderRadius: 999,
          border: `3.5px solid ${EFECTORED_THEME.colors.dark}`,
          boxShadow: `4px 4px 0px ${EFECTORED_THEME.colors.yellow}`,
          backgroundColor: EFECTORED_THEME.colors.magenta,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: logoIn,
          scale: `${interpolate(logoIn, [0, 1], [0.7, 1])}`,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile(EFECTORED_ASSETS.logoPrincipal)}
          style={{ width: 82, height: "auto", display: "block" }}
        />
      </div>

      {/* Onda luminosa sutil amarilla/magenta al momento del escaneo del QR ("nace aquí") */}
      {frame >= 124 && frame <= 180 && (
        <div
          style={{
            position: "absolute",
            left: "64%",
            top: "56%",
            width: 240,
            height: 240,
            marginLeft: -120,
            marginTop: -120,
            borderRadius: 999,
            border: `6px solid ${EFECTORED_THEME.colors.yellow}`,
            boxShadow: `0 0 28px ${EFECTORED_THEME.colors.magenta}`,
            opacity: interpolate(pulseProgress, [0, 0.25, 1], [0, 0.85, 0]),
            scale: `${interpolate(pulseProgress, [0, 1], [0.4, 2.3])}`,
            pointerEvents: "none",
          }}
        />
      )}
    </ClipEscenarioEfectored>
  );
};

/**
 * Escena 2: Contagio B2C y B2B (2.mp4, 161 frames).
 * Añade pulso discreto de acento sobre los nodos conectados en pantalla.
 */
export const Escena2Contagio: React.FC = () => {
  const frame = useCurrentFrame();

  const pulseIzq = interpolate(frame, [30, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseDer = interpolate(frame, [85, 123], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ClipEscenarioEfectored
      src={EFECTORED_CLIPS.s2}
      durationInFrames={161}
      videoOffsetY={0}
      playbackRate={1}
      fadeIn
      fadeOut
    >
      {frame >= 30 && frame <= 70 && (
        <div
          style={{
            position: "absolute",
            left: 332,
            top: 486,
            width: 340,
            height: 112,
            marginLeft: -170,
            marginTop: -56,
            borderRadius: 999,
            border: `4px solid ${EFECTORED_THEME.colors.magenta}`,
            opacity: interpolate(pulseIzq, [0, 0.3, 1], [0, 0.85, 0]),
            scale: `${interpolate(pulseIzq, [0, 1], [0.9, 1.15])}`,
            pointerEvents: "none",
          }}
        />
      )}

      {frame >= 85 && frame <= 125 && (
        <div
          style={{
            position: "absolute",
            left: 780,
            top: 500,
            width: 340,
            height: 112,
            marginLeft: -170,
            marginTop: -56,
            borderRadius: 999,
            border: `4px solid ${EFECTORED_THEME.colors.yellow}`,
            opacity: interpolate(pulseDer, [0, 0.3, 1], [0, 0.85, 0]),
            scale: `${interpolate(pulseDer, [0, 1], [0.9, 1.15])}`,
            pointerEvents: "none",
          }}
        />
      )}
    </ClipEscenarioEfectored>
  );
};

/**
 * Escena 3: Explosión Efecto de Red (3.mp4, 178 frames).
 * Añade destellos geométricos sutiles en las esquinas superiores sobre la toma aérea.
 */
export const Escena3RedViva: React.FC = () => {
  const frame = useCurrentFrame();
  const driftA = Math.sin(frame / 18) * 8;
  const pulse = interpolate(frame, [118, 162], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ClipEscenarioEfectored
      src={EFECTORED_CLIPS.s3}
      durationInFrames={178}
      videoOffsetY={0}
      playbackRate={1}
      fadeIn
      fadeOut
    >
      {/* Destello geométrico en esquina superior izquierda */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          top: 56 + driftA,
          left: 48,
          opacity: 0.85,
          rotate: `${frame * 1.1}deg`,
          pointerEvents: "none",
        }}
      >
        <path
          d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4-6.4-2.1 6.4-2.1L12 2z"
          fill={EFECTORED_THEME.colors.yellow}
          stroke={EFECTORED_THEME.colors.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </svg>

      {/* Aro de acento en esquina superior derecha */}
      <div
        style={{
          position: "absolute",
          top: 62 - driftA,
          right: 52,
          width: 26,
          height: 26,
          borderRadius: 999,
          border: `4px solid ${EFECTORED_THEME.colors.magenta}`,
          backgroundColor: EFECTORED_THEME.colors.yellow,
          opacity: 0.8,
          pointerEvents: "none",
        }}
      />

      {/* Onda sutil alrededor de la tarjeta central EFECTO DE RED ("Así crece una red viva") */}
      {frame >= 118 && frame <= 165 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 1146,
            width: 680,
            height: 220,
            marginLeft: -340,
            marginTop: -110,
            borderRadius: 28,
            border: `5px solid ${EFECTORED_THEME.colors.yellow}`,
            opacity: interpolate(pulse, [0, 0.3, 1], [0, 0.85, 0]),
            scale: `${interpolate(pulse, [0, 1], [0.96, 1.07])}`,
            pointerEvents: "none",
          }}
        />
      )}
    </ClipEscenarioEfectored>
  );
};

/**
 * Escena 4: El Ecosistema y Beneficios (4.mp4, 257 frames @ 0.68x).
 * Añade acentos rítmicos en los márgenes sin cubrir las tarjetas ni el rostro.
 */
export const Escena4Beneficios: React.FC = () => {
  const frame = useCurrentFrame();
  const twinkle1 = Math.sin(frame / 10) * 0.25 + 0.75;
  const twinkle2 = Math.cos(frame / 11) * 0.25 + 0.75;

  return (
    <ClipEscenarioEfectored
      src={EFECTORED_CLIPS.s4}
      durationInFrames={257}
      videoOffsetY={0}
      playbackRate={0.68}
      fadeIn
      fadeOut
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          top: 64,
          left: 44,
          opacity: twinkle1,
          rotate: `${frame * 1.4}deg`,
          pointerEvents: "none",
        }}
      >
        <path
          d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4-6.4-2.1 6.4-2.1L12 2z"
          fill={EFECTORED_THEME.colors.yellow}
          stroke={EFECTORED_THEME.colors.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </svg>

      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          top: 66,
          right: 44,
          opacity: twinkle2,
          rotate: `${-frame * 1.2}deg`,
          pointerEvents: "none",
        }}
      >
        <path
          d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4-6.4-2.1 6.4-2.1L12 2z"
          fill={EFECTORED_THEME.colors.magenta}
          stroke={EFECTORED_THEME.colors.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </svg>
    </ClipEscenarioEfectored>
  );
};

/**
 * Escena 5: Cierre de Marca (5.mp4, 248 frames @ 0.71x).
 * Muestra la tarjeta amarilla "SIN COSTO PARA EL COMERCIO LOCAL" con un barrido de brillo
 * diagonal, mientras el footer oficial NED inferior cubre limpiamente la barra generada por IA.
 */
export const Escena5Cierre: React.FC = () => {
  const frame = useCurrentFrame();

  const sheenProgress = interpolate(frame, [75, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowPulse = interpolate(frame, [125, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ClipEscenarioEfectored
      src={EFECTORED_CLIPS.s5}
      durationInFrames={248}
      videoOffsetY={0}
      playbackRate={0.71}
      fadeIn
      fadeOut={false}
    >
      {/* Barrido de brillo diagonal sobre la tarjeta central amarilla ("sin costo") */}
      {frame >= 75 && frame <= 124 && (
        <div
          style={{
            position: "absolute",
            left: "18%",
            top: 840,
            width: "64%",
            height: 440,
            borderRadius: 34,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: "42%",
              background:
                "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)",
              transform: `translateX(${interpolate(sheenProgress, [0, 1], [-140, 320])}%)`,
            }}
          />
        </div>
      )}

      {/* Pulso de marca alrededor de la tarjeta central en el cierre ("NED, disfruta el poder de la Lealtad.") */}
      {frame >= 125 && frame <= 184 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 1060,
            width: 680,
            height: 450,
            marginLeft: -340,
            marginTop: -225,
            borderRadius: 36,
            border: `5px solid ${EFECTORED_THEME.colors.magenta}`,
            opacity: interpolate(glowPulse, [0, 0.3, 1], [0, 0.85, 0]),
            scale: `${interpolate(glowPulse, [0, 1], [0.96, 1.06])}`,
            pointerEvents: "none",
          }}
        />
      )}
    </ClipEscenarioEfectored>
  );
};
