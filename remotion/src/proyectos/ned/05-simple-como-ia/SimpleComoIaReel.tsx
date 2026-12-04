import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { MARCA_NED } from "../../../marcas/ned";

const { fontFamily: plusJakartaSans } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

const THEME = {
  yellow: MARCA_NED.colores.secundario, // #FFE700
  magenta: MARCA_NED.colores.primario, // #C4227D
  dark: "#1E1E24",
  cream: "#FAF9F6",
  white: MARCA_NED.colores.fondoClaro, // #FFFFFF
  mint: "#B8F2C6",
  font: `${plusJakartaSans}, ${MARCA_NED.tipografia.principal}`,
} as const;

const TOTAL_FRAMES = 830; // 27.67 s @ 30 fps
const TRANSITION_FRAMES = 10;

const SFX_POP = staticFile("audio/cc0/blip-plock-pop.mp3");
const SFX_WHOOSH = staticFile("audio/cc0/Deep_Whoosh_1.mp3");
const BG_MUSIC = staticFile(
  "ned/audio/musicafondo/Taking Flight - Blue Deer Studio.mp3"
);
const CLIP3_CLEAN_AUDIO = staticFile(
  "ned/audio/simple-como-ia/3-voz-limpia.mp3"
);

const clipAudioVolume = (
  frame: number,
  duration: number,
  fadeIn: boolean,
  fadeOut: boolean
) => {
  const inVol = fadeIn
    ? interpolate(frame, [0, TRANSITION_FRAMES], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const outVol = fadeOut
    ? interpolate(frame, [duration - TRANSITION_FRAMES, duration], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  return Math.min(inVol, outVol);
};

const ClipTransitionWrapper: React.FC<{
  durationInFrames: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
  children: React.ReactNode;
}> = ({ durationInFrames, fadeIn = true, fadeOut = true, children }) => {
  const frame = useCurrentFrame();

  const opacityIn = fadeIn
    ? interpolate(frame, [0, TRANSITION_FRAMES], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const opacityOut = fadeOut
    ? interpolate(
        frame,
        [durationInFrames - TRANSITION_FRAMES, durationInFrames],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      )
    : 1;
  const opacity = Math.min(opacityIn, opacityOut);

  const scaleIn = fadeIn
    ? interpolate(frame, [0, TRANSITION_FRAMES + 4], [1.04, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const scaleOut = fadeOut
    ? interpolate(
        frame,
        [durationInFrames - TRANSITION_FRAMES, durationInFrames],
        [1, 1.025],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      )
    : 1;
  const scale = fadeOut && frame >= durationInFrames - TRANSITION_FRAMES ? scaleOut : scaleIn;

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const TransitionSweep: React.FC = () => {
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
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 35 }}>
      <div
        style={{
          position: "absolute",
          top: "-25%",
          left: 0,
          width: 440,
          height: "150%",
          background: `linear-gradient(90deg, transparent 0%, ${THEME.yellow} 45%, ${THEME.magenta} 65%, transparent 100%)`,
          opacity,
          transform: `translateX(${translateX}px) rotate(18deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

const IconRobot: React.FC<{ size?: number; color?: string }> = ({
  size = 34,
  color = THEME.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <line
      x1="12"
      y1="2.5"
      x2="12"
      y2="6"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="12" cy="2.5" r="1.5" fill={THEME.magenta} stroke={color} strokeWidth="1.5" />
    <rect
      x="4"
      y="6"
      width="16"
      height="13"
      rx="4"
      fill={THEME.white}
      stroke={color}
      strokeWidth="2.5"
    />
    <circle cx="9.2" cy="11.5" r="1.6" fill={color} />
    <circle cx="14.8" cy="11.5" r="1.6" fill={color} />
    <path
      d="M8.5 15.5h7"
      stroke={THEME.magenta}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M2 11v3M22 11v3"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const IconCheck: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = THEME.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" fill={THEME.white} stroke={color} strokeWidth="2.5" />
    <path
      d="M8 12.5l2.7 2.7 5.3-5.8"
      stroke={THEME.magenta}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSearch: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = THEME.dark,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="10.5" cy="10.5" r="6.5" stroke={color} strokeWidth="2.8" />
    <path
      d="M15.5 15.5L20.5 20.5"
      stroke={THEME.magenta}
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const FooterNedYellowBand: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 265,
      zIndex: 40,
      pointerEvents: "none",
    }}
  >
    <svg
      width="1080"
      height="265"
      viewBox="0 0 1080 265"
      style={{ position: "absolute", bottom: 0, left: 0 }}
    >
      <path
        d="M0,56 Q540,-16 1080,50 L1080,265 L0,265 Z"
        fill={THEME.yellow}
      />
      <path
        d="M0,56 Q540,-16 1080,50"
        fill="none"
        stroke={THEME.dark}
        strokeWidth="5"
      />
    </svg>
    <div
      style={{
        position: "absolute",
        bottom: 12,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 28px",
      }}
    >
      <Img
        src={staticFile("ned/material/footerNED-amarillo.png")}
        style={{
          width: "100%",
          maxHeight: 196,
          objectFit: "contain",
        }}
      />
    </div>
  </div>
);

const SearchNedlealCard: React.FC<{
  typedChars: number;
  showCursor: boolean;
  sloganProgress: number;
}> = ({ typedChars, showCursor, sloganProgress }) => {
  const query = "nedleal".slice(0, typedChars);

  return (
    <div
      style={{
        backgroundColor: THEME.white,
        border: `4px solid ${THEME.dark}`,
        borderRadius: 28,
        boxShadow: `8px 8px 0px ${THEME.magenta}`,
        padding: "22px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: THEME.cream,
          border: `3.5px solid ${THEME.dark}`,
          borderRadius: 999,
          padding: "12px 22px",
        }}
      >
        <IconSearch size={28} />
        <span
          style={{
            fontFamily: THEME.font,
            fontSize: 34,
            fontWeight: 800,
            color: THEME.dark,
            letterSpacing: "-0.01em",
          }}
        >
          {query}
          {showCursor && (
            <span style={{ color: THEME.magenta, marginLeft: 2 }}>|</span>
          )}
        </span>
        <span
          style={{
            marginLeft: "auto",
            backgroundColor: THEME.yellow,
            border: `2.5px solid ${THEME.dark}`,
            borderRadius: 999,
            padding: "4px 14px",
            fontFamily: THEME.font,
            fontSize: 18,
            fontWeight: 800,
            color: THEME.dark,
          }}
        >
          APP GRATIS
        </span>
      </div>

      {sloganProgress > 0.01 && (
        <div
          style={{
            opacity: sloganProgress,
            transform: `translateY(${interpolate(sloganProgress, [0, 1], [10, 0])}px)`,
            textAlign: "center",
            fontFamily: THEME.font,
            fontSize: 32,
            fontWeight: 800,
            color: THEME.magenta,
            letterSpacing: "-0.01em",
          }}
        >
          Disfruta el poder de la Lealtad.
        </div>
      )}
    </div>
  );
};

const Scene1Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.7 },
  });

  // Ligero pulso de énfasis al frame 72 ("inteligencia artificial")
  const pulse =
    frame >= 72 && frame <= 105
      ? 1 + Math.sin(((frame - 72) / 33) * Math.PI) * 0.05
      : 1;

  if (frame < 12) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 128,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 30,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: THEME.yellow,
          border: `4px solid ${THEME.dark}`,
          borderRadius: 999,
          boxShadow: `6px 6px 0px ${THEME.magenta}`,
          padding: "14px 30px",
          opacity: drop,
          transform: `translateY(${interpolate(drop, [0, 1], [-46, 0])}px) scale(${pulse})`,
        }}
      >
        <IconRobot size={36} />
        <span
          style={{
            fontFamily: THEME.font,
            fontSize: 36,
            fontWeight: 800,
            color: THEME.dark,
            letterSpacing: "0.02em",
          }}
        >
          SÍ, SOY UNA IA
        </span>
      </div>
    </div>
  );
};

const Scene2Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 136) return null;

  const pop = spring({
    frame: frame - 136,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.65 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 295,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 30,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: THEME.cream,
          border: `4px solid ${THEME.dark}`,
          borderRadius: 999,
          boxShadow: `6px 6px 0px ${THEME.yellow}`,
          padding: "14px 28px",
          opacity: pop,
          transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px) scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
        }}
      >
        <IconCheck size={30} />
        <span
          style={{
            fontFamily: THEME.font,
            fontSize: 30,
            fontWeight: 800,
            color: THEME.dark,
            letterSpacing: "0.01em",
          }}
        >
          ASÍ DE FÁCIL EN NED
        </span>
      </div>
    </div>
  );
};

const Scene3Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chipRapido =
    frame >= 144
      ? spring({
          frame: frame - 144,
          fps,
          config: { damping: 14, stiffness: 200, mass: 0.6 },
        })
      : 0;

  const chipSimple =
    frame >= 160
      ? spring({
          frame: frame - 160,
          fps,
          config: { damping: 14, stiffness: 200, mass: 0.6 },
        })
      : 0;

  const pillSinCosto =
    frame >= 180
      ? spring({
          frame: frame - 180,
          fps,
          config: { damping: 13, stiffness: 190, mass: 0.65 },
        })
      : 0;

  if (frame < 144) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 295,
        left: 48,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 14,
        zIndex: 30,
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", gap: 12 }}>
        {chipRapido > 0.01 && (
          <div
            style={{
              backgroundColor: THEME.cream,
              border: `3.5px solid ${THEME.dark}`,
              borderRadius: 999,
              boxShadow: `4px 4px 0px ${THEME.dark}`,
              padding: "10px 22px",
              fontFamily: THEME.font,
              fontSize: 26,
              fontWeight: 800,
              color: THEME.dark,
              opacity: chipRapido,
              transform: `scale(${interpolate(chipRapido, [0, 1], [0.8, 1])})`,
            }}
          >
            RÁPIDO
          </div>
        )}
        {chipSimple > 0.01 && (
          <div
            style={{
              backgroundColor: THEME.yellow,
              border: `3.5px solid ${THEME.dark}`,
              borderRadius: 999,
              boxShadow: `4px 4px 0px ${THEME.dark}`,
              padding: "10px 22px",
              fontFamily: THEME.font,
              fontSize: 26,
              fontWeight: 800,
              color: THEME.dark,
              opacity: chipSimple,
              transform: `scale(${interpolate(chipSimple, [0, 1], [0.8, 1])})`,
            }}
          >
            SIMPLE
          </div>
        )}
      </div>

      {pillSinCosto > 0.01 && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: THEME.mint,
            border: `4px solid ${THEME.dark}`,
            borderRadius: 999,
            boxShadow: `6px 6px 0px ${THEME.magenta}`,
            padding: "14px 28px",
            opacity: pillSinCosto,
            transform: `translateY(${interpolate(pillSinCosto, [0, 1], [22, 0])}px) scale(${interpolate(pillSinCosto, [0, 1], [0.85, 1])})`,
          }}
        >
          <IconCheck size={30} />
          <span
            style={{
              fontFamily: THEME.font,
              fontSize: 32,
              fontWeight: 800,
              color: THEME.dark,
              letterSpacing: "0.02em",
            }}
          >
            SIN COSTO
          </span>
        </div>
      )}
    </div>
  );
};

const Scene4Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < 84) return null;

  const cardIn = spring({
    frame: frame - 84,
    fps,
    config: { damping: 15, stiffness: 165, mass: 0.7 },
  });

  const typedChars = Math.min(
    7,
    Math.max(
      0,
      Math.floor(
        interpolate(frame, [96, 132], [0, 7], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    )
  );

  const showCursor = frame < 144 && Math.floor(frame / 8) % 2 === 0;

  const sloganProgress =
    frame >= 144
      ? spring({
          frame: frame - 144,
          fps,
          config: { damping: 16, stiffness: 170 },
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 292,
        left: 56,
        right: 56,
        zIndex: 30,
        pointerEvents: "none",
        opacity: cardIn,
        transform: `translateY(${interpolate(cardIn, [0, 1], [36, 0])}px)`,
      }}
    >
      <SearchNedlealCard
        typedChars={typedChars}
        showCursor={showCursor}
        sloganProgress={sloganProgress}
      />
    </div>
  );
};

const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fade = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideY = interpolate(frame, [0, 12], [32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.magenta,
        opacity: fade,
        transform: `translateY(${slideY}px)`,
        paddingBottom: 250,
        paddingLeft: 64,
        paddingRight: 64,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 44,
      }}
    >
      {/* Patrón sutil de puntos */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${THEME.yellow}26 2.5px, transparent 2.5px)`,
          backgroundSize: "42px 42px",
          pointerEvents: "none",
        }}
      />

      <Img
        src={staticFile(MARCA_NED.logos.principal)}
        style={{
          width: 340,
          height: "auto",
          transform: `scale(${interpolate(logoPop, [0, 1], [0.85, 1])})`,
          opacity: logoPop,
          zIndex: 2,
        }}
      />

      <div style={{ width: "100%", zIndex: 2 }}>
        <SearchNedlealCard
          typedChars={7}
          showCursor={false}
          sloganProgress={1}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Reel "Simple como IA" de NED con 4 clips de avatar, transiciones suaves,
 * voz limpia en clip 3, música de fondo y overlays Soft Neubrutalism.
 */
export const SimpleComoIaReel: React.FC = () => {
  const frame = useCurrentFrame();
  const progressPct = Math.min(100, Math.max(0, (frame / TOTAL_FRAMES) * 100));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.dark,
        fontFamily: THEME.font,
      }}
    >
      {/* Escena 1: 1.mp4 (0 – 195) */}
      <Sequence from={0} durationInFrames={195}>
        <ClipTransitionWrapper durationInFrames={195} fadeIn={false} fadeOut>
          <OffthreadVideo
            src={staticFile("ned/material/simple-como-ia/1.mp4")}
            volume={(f) => clipAudioVolume(f, 195, false, true)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <Scene1Overlay />
        </ClipTransitionWrapper>
      </Sequence>
      <Sequence from={12} durationInFrames={30}>
        <Audio src={SFX_POP} volume={0.25} />
      </Sequence>

      {/* Escena 2: 2.mp4 (185 – 386, recorta 0.20s iniciales) */}
      <Sequence from={185} durationInFrames={201}>
        <ClipTransitionWrapper durationInFrames={201} fadeIn fadeOut>
          <OffthreadVideo
            src={staticFile("ned/material/simple-como-ia/2.mp4")}
            startFrom={6}
            volume={(f) => clipAudioVolume(f, 201, true, true)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <Scene2Overlay />
        </ClipTransitionWrapper>
      </Sequence>
      <Sequence from={321} durationInFrames={30}>
        <Audio src={SFX_POP} volume={0.22} />
      </Sequence>

      {/* Escena 3: 3.mp4 (376 – 586, video silenciado + voz limpia) */}
      <Sequence from={376} durationInFrames={210}>
        <ClipTransitionWrapper durationInFrames={210} fadeIn fadeOut>
          <OffthreadVideo
            src={staticFile("ned/material/simple-como-ia/3.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <Audio
            src={CLIP3_CLEAN_AUDIO}
            volume={(f) => clipAudioVolume(f, 210, true, true)}
          />
          <Scene3Overlay />
        </ClipTransitionWrapper>
      </Sequence>
      <Sequence from={556} durationInFrames={30}>
        <Audio src={SFX_POP} volume={0.28} />
      </Sequence>

      {/* Escena 4: 4.mp4 (576 – 782) */}
      <Sequence from={576} durationInFrames={206}>
        <ClipTransitionWrapper durationInFrames={206} fadeIn fadeOut>
          <OffthreadVideo
            src={staticFile("ned/material/simple-como-ia/4.mp4")}
            volume={(f) => clipAudioVolume(f, 206, true, true)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <Scene4Overlay />
        </ClipTransitionWrapper>
      </Sequence>
      <Sequence from={660} durationInFrames={40}>
        <Audio src={SFX_WHOOSH} volume={0.22} />
      </Sequence>

      {/* Escena 5: Remate de marca NED (772 – 830) */}
      <Sequence from={772} durationInFrames={58}>
        <Scene5Outro />
      </Sequence>

      {/* Barridos de transición + whoosh suave en cada corte */}
      {[185, 376, 576, 772].map((cutFrame) => (
        <React.Fragment key={cutFrame}>
          <Sequence from={cutFrame} durationInFrames={12}>
            <TransitionSweep />
          </Sequence>
          <Sequence from={cutFrame} durationInFrames={28}>
            <Audio src={SFX_WHOOSH} volume={0.14} />
          </Sequence>
        </React.Fragment>
      ))}

      {/* Música de fondo global */}
      <Sequence from={0} durationInFrames={TOTAL_FRAMES}>
        <Audio
          src={BG_MUSIC}
          volume={(f) =>
            interpolate(
              f,
              [0, 20, 765, 790, TOTAL_FRAMES],
              [0, 0.12, 0.12, 0.22, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            )
          }
        />
      </Sequence>

      {/* Chrome discreto permanente */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: `${THEME.dark}55`,
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            background: `linear-gradient(90deg, ${THEME.magenta}, ${THEME.yellow})`,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 52,
          left: 44,
          zIndex: 45,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: THEME.cream,
          border: `3.5px solid ${THEME.dark}`,
          borderRadius: 999,
          boxShadow: `4px 4px 0px ${THEME.magenta}`,
          padding: "8px 18px 8px 10px",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile(MARCA_NED.logos.icono)}
          style={{ width: 38, height: 38, objectFit: "contain" }}
        />
        <span
          style={{
            fontFamily: THEME.font,
            fontSize: 24,
            fontWeight: 800,
            color: THEME.dark,
            letterSpacing: "-0.01em",
          }}
        >
          nedleal
        </span>
      </div>

      <FooterNedYellowBand />
    </AbsoluteFill>
  );
};
