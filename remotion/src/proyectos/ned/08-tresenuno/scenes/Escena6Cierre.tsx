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
import { NeoCard, NeoPill } from "../components/NeoPrimitives";
import { SafeZone } from "../components/SafeZone";
import { NED_REEL_THEME } from "../theme";
import { REEL_ASSETS, TIMELINE } from "../timeline";

export const Escena6Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { durationInFrames, cardFromLocal, pillFromLocal, cardText, pillText } =
    TIMELINE.escena6;

  // Movimiento sutil del fondo (6.jpeg al 28% de opacidad)
  const bgScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateRight: "clamp",
  });
  const bgDriftY = Math.sin(frame / 18) * 10;

  // Logo NED: escala de 0.3 a 1.0 con spring fluido
  const logoSpring = spring({
    fps,
    frame,
    config: { damping: 12, stiffness: 110 },
  });
  const logoScale = interpolate(logoSpring, [0, 1], [0.3, 1.0]);
  const logoOpacity = interpolate(logoSpring, [0, 0.35], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Tarjeta y píldora de cierre sincronizadas con cada frase hablada
  const showCard = frame >= cardFromLocal;
  const cardLocalFrame = Math.max(0, frame - cardFromLocal);
  const cardSpring = spring({
    fps,
    frame: cardLocalFrame,
    config: { damping: 11, stiffness: 170 },
  });

  const showPill = frame >= pillFromLocal;
  const pillLocalFrame = Math.max(0, frame - pillFromLocal);
  const pillSpring = spring({
    fps,
    frame: pillLocalFrame,
    config: { damping: 11, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: NED_REEL_THEME.colors.cream }}>
      {/* Fondo escena 6 (6.jpeg) al 28% de opacidad con movimiento sutil */}
      <AbsoluteFill
        style={{
          opacity: 0.28,
          transform: `translateY(${bgDriftY}px) scale(${bgScale})`,
        }}
      >
        <Img
          src={staticFile(REEL_ASSETS.escena6)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            mixBlendMode: "multiply",
            WebkitMaskImage:
              "radial-gradient(ellipse 95% 95% at 50% 50%, #000 72%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 95% 95% at 50% 50%, #000 72%, transparent 100%)",
          }}
        />
      </AbsoluteFill>

      <SafeZone
        style={{
          justifyContent: "center",
        }}
      >
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            paddingBottom: 60,
          }}
        >
          {/* Logo NED en zona media-superior */}
          <div
            style={{
              transform: `scale(${logoScale})`,
              opacity: logoOpacity,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Img
              src={staticFile(REEL_ASSETS.logo)}
              style={{
                width: 390,
                height: "auto",
                objectFit: "contain",
              }}
            />
          </div>

          {/* Tarjeta blanca + píldora amarilla sincronizadas con el audio */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 26,
              width: "100%",
              minHeight: 300,
            }}
          >
            <div
              style={{
                width: "100%",
                visibility: showCard ? "visible" : "hidden",
                transform: `translateY(${interpolate(cardSpring, [0, 1], [44, 0])}px) scale(${interpolate(cardSpring, [0, 1], [0.85, 1])})`,
                opacity: showCard
                  ? interpolate(cardSpring, [0, 0.35], [0, 1], {
                      extrapolateRight: "clamp",
                    })
                  : 0,
              }}
            >
              <NeoCard
                background={NED_REEL_THEME.colors.white}
                shadowColor="magenta"
                style={{
                  textAlign: "center",
                  padding: "30px 36px",
                }}
              >
                <span
                  style={{
                    fontSize: 42,
                    fontWeight: 900,
                    lineHeight: 1.22,
                    color: NED_REEL_THEME.colors.charcoal,
                  }}
                >
                  {cardText}
                </span>
              </NeoCard>
            </div>

            <div
              style={{
                visibility: showPill ? "visible" : "hidden",
                transform: `translateY(${interpolate(pillSpring, [0, 1], [32, 0])}px) scale(${interpolate(pillSpring, [0, 1], [0.82, 1])})`,
                opacity: showPill
                  ? interpolate(pillSpring, [0, 0.35], [0, 1], {
                      extrapolateRight: "clamp",
                    })
                  : 0,
              }}
            >
              <NeoPill
                background={NED_REEL_THEME.colors.yellow}
                textColor={NED_REEL_THEME.colors.charcoal}
                shadowColor="magenta"
                style={{
                  fontSize: 34,
                  padding: "18px 38px",
                }}
              >
                {pillText}
              </NeoPill>
            </div>
          </div>
        </div>
      </SafeZone>
    </AbsoluteFill>
  );
};
