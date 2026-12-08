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
import { MARCA_NED } from "../../../../marcas/ned";
import { MARKETPLACE_IMG, MARKETPLACE_THEME } from "../theme";

const FULL_ART_STYLE: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "center",
  mixBlendMode: "multiply",
  pointerEvents: "none",
};

/**
 * Contenedor 9:16 proporcional ubicado cómodamente entre la cabecera superior
 * y la zona de subtítulos + footer inferior.
 */
const EscenarioVertical: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: 124,
      top: 136,
      width: 832,
      height: 1480,
      overflow: "hidden",
      pointerEvents: "none",
    }}
  >
    {children}
  </div>
);

/**
 * Fondo sutil con acentos geométricos flotantes en los márgenes seguros.
 */
export const FondoDecorativoNed: React.FC = () => {
  const frame = useCurrentFrame();
  const driftA = Math.sin(frame / 24) * 10;
  const driftB = Math.cos(frame / 20) * 12;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 1 }}>
      {/* Destello geométrico superior izquierdo */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          top: 96 + driftA,
          left: 56,
          opacity: 0.72,
          transform: `rotate(${frame * 0.6}deg)`,
        }}
      >
        <path
          d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4-6.4-2.1 6.4-2.1L12 2z"
          fill={MARKETPLACE_THEME.colors.yellow}
          stroke={MARKETPLACE_THEME.colors.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </svg>

      {/* Aro geométrico superior derecho */}
      <div
        style={{
          position: "absolute",
          top: 102 - driftB,
          right: 62,
          width: 24,
          height: 24,
          borderRadius: 999,
          border: `4px solid ${MARKETPLACE_THEME.colors.magenta}`,
          opacity: 0.55,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Envoltorio de entrada/salida suave para evitar cortes abruptos entre escenas.
 */
const TransicionEscena: React.FC<{
  durationInFrames: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
  children: React.ReactNode;
}> = ({ durationInFrames, fadeIn = true, fadeOut = true, children }) => {
  const frame = useCurrentFrame();

  const opIn = fadeIn
    ? interpolate(frame, [0, 7], [0, 1], {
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
    ? interpolate(frame, [0, 10], [1.025, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const scaleOut = fadeOut
    ? interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0.985], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const scale = fadeOut && frame >= durationInFrames - 6 ? scaleOut : scaleIn;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MARKETPLACE_THEME.colors.white,
        opacity: Math.min(opIn, opOut),
        transform: `scale(${scale})`,
      }}
    >
      {children}
    </AbsoluteFill>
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
  const opacity = interpolate(frame, [0, 4, 12], [0, 0.18, 0], {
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
          background: `linear-gradient(90deg, transparent 0%, ${MARKETPLACE_THEME.colors.yellow} 45%, ${MARKETPLACE_THEME.colors.magenta} 65%, transparent 100%)`,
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
        backgroundColor: "rgba(30, 30, 36, 0.1)",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: `linear-gradient(90deg, ${MARKETPLACE_THEME.colors.magenta}, ${MARKETPLACE_THEME.colors.yellow})`,
          transformOrigin: "left center",
          transform: `scaleX(${progress})`,
        }}
      />
    </div>
  );
};

/**
 * Cabecera discreta NED para las escenas 2 a 7 (la escena 1 muestra el logo principal grande).
 */
export const CabeceraNed: React.FC<{
  etiqueta: string;
  desdeFrame?: number;
}> = ({ etiqueta, desdeFrame = 362 }) => {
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
        top: 52,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 50,
        pointerEvents: "none",
        opacity: intro,
        transform: `translateY(${interpolate(intro, [0, 1], [-20, 0])}px)`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "9px 22px",
          borderRadius: 999,
          backgroundColor: MARKETPLACE_THEME.colors.cream,
          border: `3.5px solid ${MARKETPLACE_THEME.colors.dark}`,
          boxShadow: `5px 5px 0px ${MARKETPLACE_THEME.colors.magenta}`,
        }}
      >
        <Img
          src={staticFile(MARCA_NED.logos.principal)}
          style={{ height: 36, width: "auto", display: "block" }}
        />
        <span
          style={{
            display: "inline-block",
            padding: "3px 14px",
            borderRadius: 999,
            backgroundColor: MARKETPLACE_THEME.colors.yellow,
            border: `2.5px solid ${MARKETPLACE_THEME.colors.dark}`,
            fontFamily: MARKETPLACE_THEME.fonts.heading,
            fontSize: 24,
            fontWeight: 800,
            color: MARKETPLACE_THEME.colors.dark,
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
export const FooterNedMarketplace: React.FC = () => {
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
        backgroundColor: MARKETPLACE_THEME.colors.white,
        borderTop: `4px solid ${MARKETPLACE_THEME.colors.dark}`,
        boxShadow: `0 -6px 0 ${MARKETPLACE_THEME.colors.yellow}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 36px 14px",
        zIndex: 48,
        pointerEvents: "none",
        transform: `translateY(${interpolate(slideUp, [0, 1], [60, 0])}px)`,
      }}
    >
      <Img
        src={staticFile(MARKETPLACE_IMG.footer)}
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

const MERCHANT_TAGS = [
  {
    label: "MODISTA",
    left: 118,
    startFrame: 256, // 2.00 s + 6.52 s = 8.52 s
    bg: MARKETPLACE_THEME.colors.yellow,
    shadow: MARKETPLACE_THEME.colors.magenta,
  },
  {
    label: "PANADERO",
    left: 422,
    startFrame: 284, // 2.00 s + 7.46 s = 9.46 s
    bg: MARKETPLACE_THEME.colors.mint,
    shadow: MARKETPLACE_THEME.colors.dark,
  },
  {
    label: "TÉCNICO",
    left: 740,
    startFrame: 316, // 2.00 s + 8.52 s = 10.52 s
    bg: MARKETPLACE_THEME.colors.cream,
    shadow: MARKETPLACE_THEME.colors.yellow,
  },
] as const;

/**
 * Escena 1 (0.00 s – 12.07 s): Intro de 2 s con logo NED superior + comerciantes
 * + píldora "EL MARKETPLACE DEL BARRIO" (sin ícono) + chips sincronizados.
 */
export const Escena1Marketplace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.7 },
  });

  // Pulso del logo NED al decir "NED, y sin costo" (f142..176)
  const logoPulse =
    frame >= 142 && frame <= 176
      ? 1 + Math.sin(((frame - 142) / 34) * Math.PI) * 0.08
      : 1;

  const merchantsIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 13, stiffness: 155, mass: 0.75 },
  });

  const pillDrop =
    frame >= 14
      ? spring({
          frame: frame - 14,
          fps,
          config: { damping: 11, stiffness: 190, mass: 0.7 },
        })
      : 0;

  // Pulsos rítmicos cuando nombra modista, panadero y técnico
  const pulseAt = (start: number, peak: number) => {
    if (frame < start || frame > start + 18) return 0;
    return Math.sin(((frame - start) / 18) * Math.PI) * peak;
  };
  const rhythmBoost =
    pulseAt(256, 0.025) + pulseAt(284, 0.03) + pulseAt(316, 0.03);

  const stageStyle: React.CSSProperties = {
    position: "absolute",
    top: 205,
    left: 50,
    width: 980,
    height: 1307,
    pointerEvents: "none",
  };

  const imgFillStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    mixBlendMode: "multiply",
    pointerEvents: "none",
  };

  return (
    <TransicionEscena durationInFrames={362} fadeIn={false} fadeOut>
      {/* Logo oficial NED en la parte superior de la escena 1 */}
      <div
        style={{
          position: "absolute",
          top: 66,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 30,
          pointerEvents: "none",
          opacity: logoIn,
          transform: `translateY(${interpolate(logoIn, [0, 1], [-24, 0])}px) scale(${interpolate(logoIn, [0, 1], [0.8, 1]) * logoPulse})`,
        }}
      >
        <Img
          src={staticFile(MARKETPLACE_IMG.logoCirculo)}
          style={{
            width: 184,
            height: 184,
            objectFit: "contain",
            filter: "drop-shadow(0px 6px 14px rgba(196, 34, 125, 0.16))",
          }}
        />
      </div>

      {/* Capa de los 3 comerciantes */}
      <div
        style={{
          ...stageStyle,
          transformOrigin: "50% 64%",
          opacity: interpolate(merchantsIn, [0, 1], [0.85, 1]),
          transform: `translateY(${interpolate(merchantsIn, [0, 1], [40, 0])}px) scale(${interpolate(merchantsIn, [0, 1], [0.92, 1]) + rhythmBoost})`,
        }}
      >
        <Img
          src={staticFile(MARKETPLACE_IMG.s1)}
          style={{
            ...imgFillStyle,
            clipPath: "inset(37.5% 0% 0% 0%)",
          }}
        />
      </div>

      {/* Capa de la píldora superior: oculta el ícono de casita y centra el texto limpio */}
      <div
        style={{
          ...stageStyle,
          transformOrigin: "50% 26%",
          opacity: pillDrop,
          transform: `translateY(${interpolate(pillDrop, [0, 1], [-110, 0])}px) scale(${interpolate(pillDrop, [0, 1], [0.9, 1])})`,
        }}
      >
        <Img
          src={staticFile(MARKETPLACE_IMG.s1)}
          style={{
            ...imgFillStyle,
            clipPath: "inset(0% 0% 62.5% 0%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "17.4%",
            top: "20.5%",
            width: "65.2%",
            height: "12.9%",
            borderRadius: 999,
            backgroundColor: MARKETPLACE_IMG.pillYellow1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: MARKETPLACE_THEME.fonts.heading,
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.015em",
            color: MARKETPLACE_THEME.colors.dark,
          }}
        >
          <span>EL MARKETPLACE</span>
          <span>DEL BARRIO</span>
        </div>
      </div>

      {/* Etiquetas Soft Neubrutalism sincronizadas debajo de cada comerciante */}
      {MERCHANT_TAGS.map((tag) => {
        if (frame < tag.startFrame) return null;
        const pop = spring({
          frame: frame - tag.startFrame,
          fps,
          config: { damping: 12, stiffness: 220, mass: 0.6 },
        });
        return (
          <div
            key={tag.label}
            style={{
              position: "absolute",
              top: 1304,
              left: tag.left,
              backgroundColor: tag.bg,
              border: `3.5px solid ${MARKETPLACE_THEME.colors.dark}`,
              borderRadius: 999,
              boxShadow: `5px 5px 0px ${tag.shadow}`,
              padding: "7px 22px",
              fontFamily: MARKETPLACE_THEME.fonts.heading,
              fontSize: 23,
              fontWeight: 800,
              color: MARKETPLACE_THEME.colors.dark,
              letterSpacing: "0.03em",
              opacity: pop,
              transform: `translateY(${interpolate(pop, [0, 1], [18, 0])}px) scale(${interpolate(pop, [0, 1], [0.78, 1])})`,
              zIndex: 15,
            }}
          >
            {tag.label}
          </div>
        );
      })}
    </TransicionEscena>
  );
};

const QUADRANT_CARDS = [
  {
    id: "camisa",
    clipPath: "inset(0% 50% 50% 0%)",
    origin: "28% 32%",
    startFrame: 3,
    tiltFrom: -3,
  },
  {
    id: "celular",
    clipPath: "inset(0% 0% 50% 50%)",
    origin: "72% 32%",
    startFrame: 16,
    tiltFrom: 3,
  },
  {
    id: "pastillas",
    clipPath: "inset(50% 50% 0% 0%)",
    origin: "28% 68%",
    startFrame: 29,
    tiltFrom: -2.5,
  },
  {
    id: "plomeria",
    clipPath: "inset(50% 0% 0% 50%)",
    origin: "72% 68%",
    startFrame: 42,
    tiltFrom: 2.5,
  },
] as const;

/**
 * Escena 2 (12.07 s – 14.50 s): Cuadrícula 2×2 de productos y servicios con zoom-in secuencial.
 */
export const Escena2Vitrina: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <TransicionEscena durationInFrames={73}>
      <EscenarioVertical>
        {QUADRANT_CARDS.map((card) => {
          const pop =
            frame >= card.startFrame
              ? spring({
                  frame: frame - card.startFrame,
                  fps,
                  config: { damping: 11, stiffness: 215, mass: 0.65 },
                })
              : 0;

          return (
            <Img
              key={card.id}
              src={staticFile(MARKETPLACE_IMG.s2)}
              style={{
                ...FULL_ART_STYLE,
                clipPath: card.clipPath,
                transformOrigin: card.origin,
                opacity: pop,
                transform: `scale(${interpolate(pop, [0, 1], [0.7, 1])}) rotate(${interpolate(pop, [0, 1], [card.tiltFrom, 0])}deg)`,
              }}
            />
          );
        })}
      </EscenarioVertical>
    </TransicionEscena>
  );
};

/**
 * Escena 3 (14.50 s – 15.90 s): Carrito de compra con tap, destello y doble onda expansiva.
 */
export const Escena3Carrito: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 185, mass: 0.65 },
  });

  const tapDip =
    frame >= 17 && frame <= 25
      ? Math.sin(((frame - 17) / 8) * Math.PI) * 0.018
      : 0;

  const ripple1 = interpolate(frame, [18, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ripple2 = interpolate(frame, [21, 41], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btnSheen = interpolate(frame, [19, 37], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <TransicionEscena durationInFrames={42}>
      <EscenarioVertical>
        <Img
          src={staticFile(MARKETPLACE_IMG.s3)}
          style={{
            ...FULL_ART_STYLE,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [50, 0])}px) scale(${interpolate(enter, [0, 1], [0.94, 1]) - tapDip})`,
          }}
        />

        {frame >= 19 && (
          <div
            style={{
              position: "absolute",
              left: "18%",
              top: "72%",
              width: "64%",
              height: "7.5%",
              borderRadius: 999,
              overflow: "hidden",
              pointerEvents: "none",
              zIndex: 9,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                width: "40%",
                background:
                  "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.68) 50%, transparent 100%)",
                transform: `translateX(${interpolate(btnSheen, [0, 1], [-140, 320])}%)`,
              }}
            />
          </div>
        )}

        {frame >= 18 && (
          <div
            style={{
              position: "absolute",
              left: "67.5%",
              top: "77.5%",
              width: 140,
              height: 140,
              marginLeft: -70,
              marginTop: -70,
              borderRadius: 999,
              border: `6px solid ${MARKETPLACE_THEME.colors.magenta}`,
              backgroundColor: "rgba(196, 34, 125, 0.14)",
              opacity: interpolate(ripple1, [0, 1], [0.95, 0]),
              transform: `scale(${interpolate(ripple1, [0, 1], [0.25, 2.3])})`,
              pointerEvents: "none",
              zIndex: 10,
            }}
          />
        )}

        {frame >= 21 && (
          <div
            style={{
              position: "absolute",
              left: "67.5%",
              top: "77.5%",
              width: 140,
              height: 140,
              marginLeft: -70,
              marginTop: -70,
              borderRadius: 999,
              border: `4px solid ${MARKETPLACE_THEME.colors.yellow}`,
              backgroundColor: "transparent",
              opacity: interpolate(ripple2, [0, 1], [0.85, 0]),
              transform: `scale(${interpolate(ripple2, [0, 1], [0.25, 2.9])})`,
              pointerEvents: "none",
              zIndex: 10,
            }}
          />
        )}
      </EscenarioVertical>
    </TransicionEscena>
  );
};

/**
 * Escena 4 (15.90 s – 18.77 s): Dueño entusiasta y burbuja "¡Se lo tengo!" (sin ícono).
 */
export const Escena4SeLoTengo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const merchantIn = spring({
    frame: Math.max(0, frame - 1),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.7 },
  });

  const bubblePop =
    frame >= 50
      ? spring({
          frame: frame - 50,
          fps,
          config: { damping: 10, stiffness: 215, mass: 0.65 },
        })
      : 0;

  const merchantHop =
    frame >= 51 && frame <= 67
      ? Math.sin(((frame - 51) / 16) * Math.PI)
      : 0;

  const idleBreath =
    frame > 16 ? Math.sin((frame - 16) * 0.08) * 3 : 0;

  return (
    <TransicionEscena durationInFrames={86}>
      <EscenarioVertical>
        <Img
          src={staticFile(MARKETPLACE_IMG.s4)}
          style={{
            ...FULL_ART_STYLE,
            clipPath:
              "polygon(64% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 49%, 64% 49%)",
            transformOrigin: "76% 64%",
            opacity: merchantIn,
            transform: `translateX(${interpolate(merchantIn, [0, 1], [75, 0])}px) translateY(${-10 * merchantHop + idleBreath}px) scale(${1 + 0.025 * merchantHop})`,
          }}
        />

        {/* Burbuja amarilla con texto limpio centrado y sin ícono lateral */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: "36% 35%",
            opacity: bubblePop,
            transform: `translateY(${interpolate(bubblePop, [0, 1], [20, 0])}px) scale(${interpolate(bubblePop, [0, 1], [0.45, 1])})`,
          }}
        >
          <Img
            src={staticFile(MARKETPLACE_IMG.s4)}
            style={{
              ...FULL_ART_STYLE,
              clipPath: "polygon(0% 0%, 64% 0%, 64% 49%, 0% 49%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "12.5%",
              top: "25.0%",
              width: "46.5%",
              height: "16.8%",
              borderRadius: 24,
              backgroundColor: MARKETPLACE_IMG.bubbleYellow4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontFamily: MARKETPLACE_THEME.fonts.heading,
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.015em",
              color: MARKETPLACE_THEME.colors.dark,
            }}
          >
            <span>¡Se lo</span>
            <span>tengo!</span>
          </div>
        </div>
      </EscenarioVertical>
    </TransicionEscena>
  );
};

/**
 * Escena 5 (18.77 s – 21.73 s): Pedido y sello de "FACTURA PAGADA" con brillo diagonal.
 */
export const Escena5Factura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 165, mass: 0.75 },
  });

  const stampHit =
    frame >= 48 && frame <= 58
      ? Math.sin(((frame - 48) / 10) * Math.PI) * 0.048
      : 0;

  const ringProgress = interpolate(frame, [49, 69], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sheenProgress = interpolate(frame, [50, 71], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <TransicionEscena durationInFrames={89}>
      <EscenarioVertical>
        <Img
          src={staticFile(MARKETPLACE_IMG.s5)}
          style={{
            ...FULL_ART_STYLE,
            opacity: slideIn,
            transform: `translateY(${interpolate(slideIn, [0, 1], [170, 0])}px) scale(${1 + stampHit})`,
          }}
        />

        {frame >= 49 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 446,
              height: 170,
              marginLeft: -223,
              marginTop: -85,
              borderRadius: 28,
              border: `6px solid ${MARKETPLACE_THEME.colors.magenta}`,
              opacity: interpolate(ringProgress, [0, 1], [0.9, 0]),
              transform: `rotate(-19deg) scale(${interpolate(ringProgress, [0, 1], [0.8, 1.25])})`,
              pointerEvents: "none",
              zIndex: 11,
            }}
          />
        )}

        <div
          style={{
            position: "absolute",
            left: "16%",
            top: "41%",
            width: "68%",
            height: "18%",
            transform: "rotate(-19deg)",
            borderRadius: 24,
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 12,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "-20% 0",
              width: "45%",
              background:
                "linear-gradient(110deg, transparent 0%, rgba(255, 255, 255, 0.72) 50%, transparent 100%)",
              transform: `translateX(${interpolate(sheenProgress, [0, 1], [-160, 320])}%)`,
            }}
          />
        </div>
      </EscenarioVertical>
    </TransicionEscena>
  );
};

const BENEFIT_BADGES = [
  {
    id: "puntos",
    clipPath: "inset(0% 52% 64.5% 0%)",
    origin: "28% 28%",
    startFrame: 115,
    startRotate: -8,
  },
  {
    id: "sorteo",
    clipPath: "inset(0% 0% 65.5% 55%)",
    origin: "74% 29%",
    startFrame: 136,
    startRotate: 8,
  },
  {
    id: "regalo",
    clipPath: "inset(50.5% 59.5% 34% 0%)",
    origin: "24% 58%",
    startFrame: 156,
    startRotate: -6,
  },
] as const;

/**
 * Escena 6 (21.73 s – 28.20 s): Cliente celebrando + 3 beneficios sincronizados con la voz.
 */
export const Escena6Beneficios: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const customerIn = spring({
    frame: Math.max(0, frame - 1),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.7 },
  });

  const customerHop =
    frame >= 46 && frame <= 67
      ? Math.sin(((frame - 46) / 21) * Math.PI) * -12
      : 0;

  return (
    <TransicionEscena durationInFrames={194}>
      <EscenarioVertical>
        <Img
          src={staticFile(MARKETPLACE_IMG.s6)}
          style={{
            ...FULL_ART_STYLE,
            clipPath:
              "polygon(0% 35.5%, 48% 35.5%, 48% 0%, 55% 0%, 55% 34.5%, 100% 34.5%, 100% 100%, 0% 100%, 0% 66%, 40.5% 66%, 40.5% 50.5%, 0% 50.5%)",
            transformOrigin: "52% 62%",
            opacity: customerIn,
            transform: `translateY(${interpolate(customerIn, [0, 1], [50, 0]) + customerHop}px) scale(${interpolate(customerIn, [0, 1], [0.9, 1])})`,
          }}
        />

        {BENEFIT_BADGES.map((badge, index) => {
          const pop =
            frame >= badge.startFrame
              ? spring({
                  frame: frame - badge.startFrame,
                  fps,
                  config: { damping: 11, stiffness: 220, mass: 0.6 },
                })
              : 0;

          const floatY =
            frame > badge.startFrame + 14
              ? Math.sin((frame - badge.startFrame) * 0.12 + index * 1.4) * 4
              : 0;

          return (
            <Img
              key={badge.id}
              src={staticFile(MARKETPLACE_IMG.s6)}
              style={{
                ...FULL_ART_STYLE,
                clipPath: badge.clipPath,
                transformOrigin: badge.origin,
                opacity: pop,
                transform: `translateY(${floatY}px) scale(${interpolate(pop, [0, 1], [0.4, 1])}) rotate(${interpolate(pop, [0, 1], [badge.startRotate, 0])}deg)`,
              }}
            />
          );
        })}
      </EscenarioVertical>
    </TransicionEscena>
  );
};

/**
 * Escena 7 (28.20 s – 36.87 s): Cierre, prueba privada (MODO PRUEBA -> PÚBLICO) y CTA nedleal.
 */
export const Escena7Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - 1),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.7 },
  });

  const searchPulse1 = interpolate(frame, [56, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const searchPulse2 = interpolate(frame, [216, 239], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const searchSheen = interpolate(frame, [216, 239], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const togglePulse = interpolate(frame, [193, 214], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeSearch =
    frame >= 216 ? searchPulse2 : frame >= 56 ? searchPulse1 : null;

  return (
    <TransicionEscena durationInFrames={260} fadeIn fadeOut={false}>
      <EscenarioVertical>
        <Img
          src={staticFile(MARKETPLACE_IMG.s7)}
          style={{
            ...FULL_ART_STYLE,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [36, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          }}
        />

        {frame >= 193 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "34.4%",
              width: 440,
              height: 118,
              marginLeft: -220,
              marginTop: -59,
              borderRadius: 999,
              border: `5px solid ${MARKETPLACE_THEME.colors.magenta}`,
              opacity: interpolate(togglePulse, [0, 1], [0.95, 0]),
              transform: `scale(${interpolate(togglePulse, [0, 1], [0.92, 1.08])})`,
              pointerEvents: "none",
              zIndex: 12,
            }}
          />
        )}

        {activeSearch !== null && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50.2%",
              width: 486,
              height: 112,
              marginLeft: -243,
              marginTop: -56,
              borderRadius: 999,
              border: `6px solid ${MARKETPLACE_THEME.colors.yellow}`,
              boxShadow: `0 0 0 3.5px ${MARKETPLACE_THEME.colors.magenta}`,
              opacity: interpolate(activeSearch, [0, 1], [0.95, 0]),
              transform: `scale(${interpolate(activeSearch, [0, 1], [0.94, 1.08])})`,
              pointerEvents: "none",
              zIndex: 12,
            }}
          />
        )}

        {frame >= 216 && (
          <div
            style={{
              position: "absolute",
              left: "21%",
              top: "46.4%",
              width: "58%",
              height: "7.6%",
              borderRadius: 999,
              overflow: "hidden",
              pointerEvents: "none",
              zIndex: 13,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                width: "40%",
                background:
                  "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)",
                transform: `translateX(${interpolate(searchSheen, [0, 1], [-140, 320])}%)`,
              }}
            />
          </div>
        )}
      </EscenarioVertical>
    </TransicionEscena>
  );
};
