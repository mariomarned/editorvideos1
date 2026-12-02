import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { NED_THEME } from "./theme";
import { NeubrutalCard } from "./components/NeubrutalCard";
import {
  DotGridBackdrop,
  FooterNedBand,
  IconCalculator,
  IconCheck,
  IconCrown,
  IconGift,
  IconHeart,
  IconSearch,
  IconSliders,
  IconStar,
  IconStore,
  IconTarget,
  IconUsers,
} from "./components/VisualElements";

const VOICEOVER_SRC = staticFile(
  "ned/audio/hagamoscuentas/ElevenLabs_2026-12-02T00_56_04_Kate - Bright, Friendly & Positive voice_pvc_s50_sim75_v4.mp3"
);
const SFX_POP_SRC = staticFile("audio/cc0/blip-plock-pop.mp3");
const SFX_WHOOSH_SRC = staticFile("audio/cc0/Deep_Whoosh_1.mp3");

const VOICE_START_FRAME = 60; // 2.00 s de intro visual antes de la voz
const TOTAL_FRAMES = 1920; // 64.00 s (2s intro + 61.23s voz + cierre)

const COST_ITEMS = [
  {
    badge: "PUNTOS",
    title: "Plan de Puntos",
    subtitle: "Plataforma + comisiones",
    price: "$60K – $4.5M + 2.5%",
    shadow: NED_THEME.colors.magenta,
    badgeBg: NED_THEME.colors.yellow,
    iconBg: NED_THEME.colors.yellow,
    Icon: IconStar,
    start: 523,
  },
  {
    badge: "REFERIDOS",
    title: "Programa Referidos",
    subtitle: "Suscripción + bonos",
    price: "$38K – $330K + %",
    shadow: NED_THEME.colors.yellow,
    badgeBg: NED_THEME.colors.mint,
    iconBg: NED_THEME.colors.mint,
    Icon: IconUsers,
    start: 659,
  },
  {
    badge: "CUMPLEAÑOS",
    title: "WhatsApp / SMS Auto",
    subtitle: "Envíos mensuales",
    price: "$210.000 / mes",
    shadow: NED_THEME.colors.magenta,
    badgeBg: NED_THEME.colors.yellow,
    iconBg: NED_THEME.colors.yellow,
    Icon: IconGift,
    start: 772,
  },
  {
    badge: "CAJA & SORTEOS",
    title: "Integración POS / Medida",
    subtitle: "Código y soporte técnico",
    price: "Desarrollo Extra",
    shadow: NED_THEME.colors.yellow,
    badgeBg: NED_THEME.colors.cream,
    iconBg: NED_THEME.colors.cream,
    Icon: IconSliders,
    start: 858,
  },
  {
    badge: "9 – 10 PROMOTORES",
    title: "Encuestas NPS Auto",
    subtitle: "Medición de experiencia",
    price: "$1M – $4M / mes",
    shadow: NED_THEME.colors.magenta,
    badgeBg: NED_THEME.colors.mint,
    iconBg: NED_THEME.colors.mint,
    Icon: IconHeart,
    start: 980,
  },
] as const;

const PILLARS = [
  {
    label: "Simple",
    detail: "Listo en minutos",
    bg: NED_THEME.colors.yellow,
    start: 377,
  },
  {
    label: "Sin enredos",
    detail: "Todo en tu celular",
    bg: NED_THEME.colors.mint,
    start: 402,
  },
  {
    label: "Sin costo",
    detail: "Tecnología Pro",
    bg: NED_THEME.colors.white,
    start: 433,
  },
] as const;

const BARRIO_CHIPS = [
  "Cafés y Panaderías",
  "Belleza y Salud",
  "Comercio Local",
] as const;

export const HagamosCuentasReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progressPct = Math.min(100, Math.max(0, (frame / TOTAL_FRAMES) * 100));

  // Contador dinámico en Escena 3 sincronizado con las 5 tarjetas (frames 523 a 1085)
  const runningTotal = Math.floor(
    interpolate(frame, [523, 1085], [60000, 8500000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const receiptProgress = interpolate(frame, [523, 1085], [8, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tachado animado y sello amarillo en Escena 4
  const slashProgress = interpolate(frame, [1225, 1255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampPop =
    frame >= 1257
      ? spring({
          frame: frame - 1257,
          fps,
          config: { damping: 10, stiffness: 200 },
        })
      : 0;

  // Pulso sutil del buscador en Escena 6
  const searchPulse = 1 + Math.sin(Math.max(0, frame - 1672) / 10) * 0.015;

  const isMagentaScene = frame < 217 || frame >= 1672;

  return (
    <AbsoluteFill
      style={{
        fontFamily: NED_THEME.fonts.heading,
        overflow: "hidden",
      }}
    >
      {/* Pista de voz en off iniciando exactamente a los 2.00 segundos (frame 60) */}
      <Sequence from={VOICE_START_FRAME}>
        <Audio src={VOICEOVER_SRC} />
      </Sequence>

      {/* Efectos de sonido para entradas llamativas de tarjetas y sellos */}
      {PILLARS.map((pillar) => (
        <Sequence
          key={`sfx-pillar-${pillar.label}`}
          from={pillar.start}
          durationInFrames={30}
        >
          <Audio src={SFX_POP_SRC} volume={0.32} />
        </Sequence>
      ))}
      {COST_ITEMS.map((item) => (
        <Sequence
          key={`sfx-cost-${item.badge}`}
          from={item.start}
          durationInFrames={30}
        >
          <Audio src={SFX_POP_SRC} volume={0.42} />
        </Sequence>
      ))}
      <Sequence from={1257} durationInFrames={45}>
        <Audio src={SFX_WHOOSH_SRC} volume={0.4} />
      </Sequence>
      <Sequence from={1500} durationInFrames={30}>
        <Audio src={SFX_POP_SRC} volume={0.4} />
      </Sequence>
      <Sequence from={1565} durationInFrames={30}>
        <Audio src={SFX_POP_SRC} volume={0.4} />
      </Sequence>
      <Sequence from={1672} durationInFrames={45}>
        <Audio src={SFX_WHOOSH_SRC} volume={0.35} />
      </Sequence>

      {/* Barra superior de progreso del reel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: "rgba(30, 30, 36, 0.18)",
          zIndex: 60,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: NED_THEME.colors.yellow,
          }}
        />
      </div>

      {/* ESCENA 1: EL GANCHO (0 - 217 | 0:00 - 0:07.23) */}
      <Sequence from={0} durationInFrames={217}>
        <AbsoluteFill
          style={{
            backgroundColor: NED_THEME.colors.magenta,
            padding: "96px 56px 330px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <DotGridBackdrop variant="magenta" />

          {/* Píldora superior con Logo NED */}
          <NeubrutalCard
            shadowColor={NED_THEME.colors.dark}
            bgColor={NED_THEME.colors.white}
            offset={8}
            style={{
              padding: "16px 34px",
              borderRadius: 999,
              marginBottom: 48,
              transform: `scale(${spring({
                frame,
                fps,
                config: { damping: 14, stiffness: 160 },
              })})`,
            }}
          >
            <Img
              src={staticFile("ned/logos/logoned5.png")}
              style={{ width: 210, height: "auto", display: "block" }}
            />
          </NeubrutalCard>

          {/* Titular de alto impacto */}
          <div
            style={{
              textAlign: "center",
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              textShadow: `6px 6px 0px ${NED_THEME.colors.dark}`,
              transform: `translateY(${interpolate(
                spring({
                  frame: Math.max(0, frame - 8),
                  fps,
                  config: { damping: 14 },
                }),
                [0, 1],
                [36, 0]
              )}px)`,
            }}
          >
            <div
              style={{
                color: NED_THEME.colors.white,
                fontSize: 74,
                fontWeight: 800,
              }}
            >
              ¿CUÁNTO CUESTA FIDELIZAR
            </div>
            <div
              style={{
                color: NED_THEME.colors.yellow,
                fontSize: 82,
                fontWeight: 800,
                marginTop: 10,
              }}
            >
              COMO LOS GRANDES?
            </div>
          </div>

          {/* Badge CTA de apertura */}
          <NeubrutalCard
            shadowColor={NED_THEME.colors.dark}
            bgColor={NED_THEME.colors.yellow}
            offset={10}
            style={{
              marginTop: 56,
              padding: "22px 44px",
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              transform: `rotate(-2.5deg) scale(${spring({
                frame: Math.max(0, frame - 22),
                fps,
                config: { damping: 12, stiffness: 170 },
              })})`,
            }}
          >
            <IconCalculator size={44} color={NED_THEME.colors.dark} />
            <span
              style={{
                fontSize: 44,
                fontWeight: 800,
                color: NED_THEME.colors.dark,
                letterSpacing: "-0.01em",
              }}
            >
              HAGAMOS CUENTAS
            </span>
          </NeubrutalCard>
        </AbsoluteFill>
      </Sequence>

      {/* ESCENA 2: EL PROPÓSITO (217 - 479 | 0:07.23 - 0:15.97) */}
      <Sequence from={217} durationInFrames={262}>
        <AbsoluteFill
          style={{
            backgroundColor: NED_THEME.colors.cream,
            padding: "96px 56px 330px",
            justifyContent: "center",
            gap: 34,
          }}
        >
          <DotGridBackdrop variant="cream" />

          <NeubrutalCard
            shadowColor={NED_THEME.colors.magenta}
            bgColor={NED_THEME.colors.white}
            offset={14}
            accentTopColor={NED_THEME.colors.yellow}
            style={{
              padding: "56px 48px 48px",
              transform: `scale(${spring({
                frame: Math.max(0, frame - 217),
                fps,
                config: { damping: 14 },
              })})`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: NED_THEME.colors.mint,
                border: `3px solid ${NED_THEME.colors.dark}`,
                borderRadius: 999,
                padding: "10px 26px",
                fontWeight: 800,
                fontSize: 26,
                color: NED_THEME.colors.dark,
                marginBottom: 28,
              }}
            >
              PROPÓSITO NED
            </div>
            <div
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: NED_THEME.colors.dark,
                lineHeight: 1.14,
                letterSpacing: "-0.02em",
              }}
            >
              Tecnología de{" "}
              <span
                style={{
                  backgroundColor: NED_THEME.colors.yellow,
                  padding: "2px 12px",
                  borderRadius: 12,
                }}
              >
                grandes marcas
              </span>
              , simple y sin enredos para tu negocio tradicional.
            </div>
          </NeubrutalCard>

          {/* 3 pilares visuales sincronizados con la voz */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {PILLARS.map((pillar) => {
              const localFrame = frame - pillar.start;
              const pop =
                localFrame >= 0
                  ? spring({
                      frame: localFrame,
                      fps,
                      config: { damping: 11, stiffness: 200 },
                    })
                  : 0;
              const tilt = interpolate(pop, [0, 1], [-8, 0]);
              return (
                <NeubrutalCard
                  key={pillar.label}
                  shadowColor={NED_THEME.colors.dark}
                  bgColor={pillar.bg}
                  offset={8}
                  style={{
                    padding: "24px 18px",
                    textAlign: "center",
                    opacity: localFrame >= 0 ? 1 : 0,
                    transform: `translateY(${interpolate(
                      pop,
                      [0, 1],
                      [36, 0]
                    )}px) scale(${pop}) rotate(${tilt}deg)`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 999,
                      backgroundColor: NED_THEME.colors.white,
                      border: `3px solid ${NED_THEME.colors.dark}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <IconCheck size={26} color={NED_THEME.colors.dark} />
                  </div>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 800,
                      color: NED_THEME.colors.dark,
                    }}
                  >
                    {pillar.label}
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      fontWeight: 700,
                      color: NED_THEME.colors.dark,
                      opacity: 0.85,
                    }}
                  >
                    {pillar.detail}
                  </div>
                </NeubrutalCard>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ESCENA 3: LA FACTURA DE COSTOS (479 - 1108 | 0:15.97 - 0:36.93) */}
      <Sequence from={479} durationInFrames={629}>
        <AbsoluteFill
          style={{
            backgroundColor: NED_THEME.colors.cream,
            padding: "56px 46px 320px",
          }}
        >
          <DotGridBackdrop variant="cream" />

          {/* Contador tipo factura / ticket */}
          <NeubrutalCard
            shadowColor={NED_THEME.colors.magenta}
            bgColor={NED_THEME.colors.dark}
            offset={10}
            style={{
              padding: "24px 32px 20px",
              marginBottom: 28,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: NED_THEME.colors.mint,
                    letterSpacing: "0.08em",
                  }}
                >
                  SI LO CONTRATAS POR FUERA
                </div>
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 800,
                    color: NED_THEME.colors.white,
                    marginTop: 4,
                  }}
                >
                  TOTAL MENSUAL:
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NED_THEME.colors.yellow,
                  border: `3px solid ${NED_THEME.colors.white}`,
                  borderRadius: 18,
                  padding: "10px 24px",
                  fontSize: 44,
                  fontWeight: 800,
                  color: NED_THEME.colors.dark,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                ${runningTotal.toLocaleString("es-CO")}
              </div>
            </div>

            {/* Barra de llenado del presupuesto */}
            <div
              style={{
                marginTop: 16,
                height: 10,
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.16)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${receiptProgress}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: NED_THEME.colors.yellow,
                }}
              />
            </div>
          </NeubrutalCard>

          {/* 5 tarjetas con entrada direccional alternada, destello diagonal y rebote escalonado */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {COST_ITEMS.map((item, idx) => {
              const localFrame = frame - item.start;
              if (localFrame < 0) return null;

              const fromLeft = idx % 2 === 0;
              const pop = spring({
                frame: localFrame,
                fps,
                config: { damping: 10, stiffness: 210 },
              });
              const iconPop = spring({
                frame: Math.max(0, localFrame - 2),
                fps,
                config: { damping: 9, stiffness: 240 },
              });
              const pricePop = spring({
                frame: Math.max(0, localFrame - 4),
                fps,
                config: { damping: 10, stiffness: 230 },
              });

              const slideX = interpolate(
                pop,
                [0, 1],
                [fromLeft ? -130 : 130, 0]
              );
              const tilt = interpolate(
                pop,
                [0, 1],
                [fromLeft ? -4 : 4, 0]
              );
              const cardScale = interpolate(pop, [0, 1], [0.88, 1]);
              const sheenX = interpolate(localFrame, [0, 16], [-35, 135], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const ItemIcon = item.Icon;

              return (
                <NeubrutalCard
                  key={idx}
                  shadowColor={item.shadow}
                  bgColor={NED_THEME.colors.white}
                  offset={8}
                  style={{
                    padding: "20px 26px",
                    overflow: "hidden",
                    transform: `translateX(${slideX}px) scale(${cardScale}) rotate(${tilt}deg)`,
                    opacity: Math.min(1, pop * 1.4),
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  {/* Barrido de brillo diagonal al entrar */}
                  {localFrame < 18 && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(110deg, transparent 25%, rgba(255, 231, 0, 0.45) 50%, transparent 75%)",
                        transform: `translateX(${sheenX}%)`,
                        pointerEvents: "none",
                      }}
                    />
                  )}

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 18,
                        backgroundColor: item.iconBg,
                        border: `3px solid ${NED_THEME.colors.dark}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transform: `scale(${interpolate(
                          iconPop,
                          [0, 1],
                          [0.4, 1]
                        )}) rotate(${interpolate(
                          iconPop,
                          [0, 1],
                          [-16, 0]
                        )}deg)`,
                      }}
                    >
                      <ItemIcon size={34} color={NED_THEME.colors.dark} />
                    </div>
                    <div>
                      <span
                        style={{
                          display: "inline-block",
                          backgroundColor: item.badgeBg,
                          border: `2.5px solid ${NED_THEME.colors.dark}`,
                          borderRadius: 999,
                          padding: "3px 14px",
                          fontSize: 18,
                          fontWeight: 800,
                          color: NED_THEME.colors.dark,
                          letterSpacing: "0.03em",
                        }}
                      >
                        {item.badge}
                      </span>
                      <div
                        style={{
                          fontSize: 31,
                          fontWeight: 800,
                          marginTop: 6,
                          color: NED_THEME.colors.dark,
                          lineHeight: 1.15,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 600,
                          color: "rgba(30, 30, 36, 0.65)",
                          marginTop: 2,
                        }}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NED_THEME.colors.cream,
                      border: `3px solid ${NED_THEME.colors.dark}`,
                      borderRadius: 16,
                      padding: "10px 18px",
                      fontSize: 26,
                      fontWeight: 800,
                      color: NED_THEME.colors.magenta,
                      textAlign: "right",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                      transform: `scale(${interpolate(
                        pricePop,
                        [0, 1],
                        [0.7, 1]
                      )})`,
                    }}
                  >
                    {item.price}
                  </div>
                </NeubrutalCard>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ESCENA 4: EL REMATE TOTAL VS NED (1108 - 1374 | 0:36.93 - 0:45.80) */}
      <Sequence from={1108} durationInFrames={266}>
        <AbsoluteFill
          style={{
            backgroundColor: NED_THEME.colors.cream,
            padding: "80px 56px 330px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <DotGridBackdrop variant="cream" />

          <div style={{ position: "relative", width: "100%" }}>
            <NeubrutalCard
              shadowColor={NED_THEME.colors.dark}
              bgColor={NED_THEME.colors.magenta}
              offset={14}
              style={{
                padding: "50px 44px",
                color: NED_THEME.colors.white,
                textAlign: "center",
                width: "100%",
              }}
            >
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: NED_THEME.colors.yellow,
                }}
              >
                OTRAS PLATAFORMAS
              </div>
              <div
                style={{
                  fontSize: 70,
                  fontWeight: 800,
                  marginTop: 14,
                  lineHeight: 1.05,
                }}
              >
                $2M a $8.5M
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  marginTop: 10,
                  opacity: 0.92,
                }}
              >
                ¡CADA MES!
              </div>
            </NeubrutalCard>

            {/* Tachado diagonal animado */}
            {slashProgress > 0 && (
              <svg
                viewBox="0 0 900 280"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                }}
              >
                <line
                  x1="60"
                  y1="230"
                  x2={60 + 780 * slashProgress}
                  y2={230 - 180 * slashProgress}
                  stroke={NED_THEME.colors.yellow}
                  strokeWidth="18"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>

          {/* Sello amarillo de NED que cae cuando dice "En NED lo tienes todo..." (frame 1257) */}
          {frame >= 1257 && (
            <NeubrutalCard
              shadowColor={NED_THEME.colors.magenta}
              bgColor={NED_THEME.colors.yellow}
              offset={14}
              style={{
                marginTop: -26,
                padding: "42px 44px",
                textAlign: "center",
                width: "100%",
                transform: `rotate(-2.2deg) scale(${stampPop})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  backgroundColor: NED_THEME.colors.white,
                  border: `3px solid ${NED_THEME.colors.dark}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 8,
                }}
              >
                <Img
                  src={staticFile("ned/logos/LogoNEDico.png")}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <div
                style={{
                  fontSize: 52,
                  fontWeight: 800,
                  color: NED_THEME.colors.dark,
                  lineHeight: 1.12,
                }}
              >
                EN NED LO TIENES TODO SIN PAGAR MILLONADAS
              </div>
            </NeubrutalCard>
          )}
        </AbsoluteFill>
      </Sequence>

      {/* ESCENA 5: MARKETPLACE DEL BARRIO + LO QUE VIENE (1374 - 1672 | 0:45.80 - 0:55.73) */}
      <Sequence from={1374} durationInFrames={298}>
        <AbsoluteFill
          style={{
            backgroundColor: NED_THEME.colors.cream,
            padding: "80px 52px 330px",
            justifyContent: "center",
            gap: 26,
          }}
        >
          <DotGridBackdrop variant="cream" />

          {/* Tarjeta principal Marketplace */}
          <NeubrutalCard
            shadowColor={NED_THEME.colors.magenta}
            bgColor={NED_THEME.colors.white}
            offset={14}
            accentTopColor={NED_THEME.colors.magenta}
            style={{
              padding: "52px 44px 44px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: NED_THEME.colors.yellow,
                border: `3px solid ${NED_THEME.colors.dark}`,
                borderRadius: 999,
                padding: "10px 24px",
                fontSize: 26,
                fontWeight: 800,
                color: NED_THEME.colors.dark,
              }}
            >
              <IconStore size={28} color={NED_THEME.colors.dark} />
              <span>EL MARKETPLACE DEL BARRIO</span>
            </div>

            <div
              style={{
                fontSize: 50,
                fontWeight: 800,
                marginTop: 24,
                lineHeight: 1.14,
                color: NED_THEME.colors.dark,
              }}
            >
              Muestra tus productos y servicios a todos tus vecinos.
            </div>

            {/* Chips de categorías */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 28,
              }}
            >
              {BARRIO_CHIPS.map((chip) => (
                <div
                  key={chip}
                  style={{
                    backgroundColor: NED_THEME.colors.cream,
                    border: `3px solid ${NED_THEME.colors.dark}`,
                    borderRadius: 999,
                    padding: "8px 20px",
                    fontSize: 22,
                    fontWeight: 800,
                    color: NED_THEME.colors.dark,
                  }}
                >
                  {chip}
                </div>
              ))}
            </div>
          </NeubrutalCard>

          {/* Próximas dinámicas sincronizadas con la voz */}
          <NeubrutalCard
            shadowColor={NED_THEME.colors.magenta}
            bgColor={NED_THEME.colors.yellow}
            offset={10}
            style={{
              padding: "26px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
              opacity: frame >= 1500 ? 1 : 0,
              transform: `translateX(${interpolate(
                spring({
                  frame: Math.max(0, frame - 1500),
                  fps,
                  config: { damping: 11, stiffness: 200 },
                }),
                [0, 1],
                [-100, 0]
              )}px) scale(${spring({
                frame: Math.max(0, frame - 1500),
                fps,
                config: { damping: 11, stiffness: 200 },
              })})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 16,
                  backgroundColor: NED_THEME.colors.white,
                  border: `3px solid ${NED_THEME.colors.dark}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconTarget size={34} color={NED_THEME.colors.dark} />
              </div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: NED_THEME.colors.dark,
                }}
              >
                Misiones para tus clientes
              </div>
            </div>
            <span
              style={{
                backgroundColor: NED_THEME.colors.magenta,
                color: NED_THEME.colors.white,
                border: `3px solid ${NED_THEME.colors.dark}`,
                borderRadius: 999,
                padding: "6px 18px",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              PRONTO
            </span>
          </NeubrutalCard>

          <NeubrutalCard
            shadowColor={NED_THEME.colors.dark}
            bgColor={NED_THEME.colors.mint}
            offset={10}
            style={{
              padding: "26px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
              opacity: frame >= 1565 ? 1 : 0,
              transform: `translateX(${interpolate(
                spring({
                  frame: Math.max(0, frame - 1565),
                  fps,
                  config: { damping: 11, stiffness: 200 },
                }),
                [0, 1],
                [100, 0]
              )}px) scale(${spring({
                frame: Math.max(0, frame - 1565),
                fps,
                config: { damping: 11, stiffness: 200 },
              })})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 16,
                  backgroundColor: NED_THEME.colors.white,
                  border: `3px solid ${NED_THEME.colors.dark}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconCrown size={34} color={NED_THEME.colors.dark} />
              </div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: NED_THEME.colors.dark,
                }}
              >
                Promociones clientes VIP
              </div>
            </div>
            <span
              style={{
                backgroundColor: NED_THEME.colors.yellow,
                color: NED_THEME.colors.dark,
                border: `3px solid ${NED_THEME.colors.dark}`,
                borderRadius: 999,
                padding: "6px 18px",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              VIP
            </span>
          </NeubrutalCard>
        </AbsoluteFill>
      </Sequence>

      {/* ESCENA 6: CIERRE Y CTA (1672 - 1920 | 0:55.73 - 1:04.00) */}
      <Sequence from={1672} durationInFrames={248}>
        <AbsoluteFill
          style={{
            backgroundColor: NED_THEME.colors.magenta,
            padding: "80px 56px 330px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <DotGridBackdrop variant="magenta" />

          <NeubrutalCard
            shadowColor={NED_THEME.colors.dark}
            bgColor={NED_THEME.colors.white}
            offset={16}
            accentTopColor={NED_THEME.colors.yellow}
            style={{
              padding: "56px 48px 50px",
              textAlign: "center",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `scale(${spring({
                frame: Math.max(0, frame - 1672),
                fps,
                config: { damping: 14 },
              })})`,
            }}
          >
            <Img
              src={staticFile("ned/logos/logoned5.png")}
              style={{ width: 230, height: "auto", marginBottom: 28 }}
            />

            <div
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: NED_THEME.colors.dark,
                lineHeight: 1.2,
              }}
            >
              Descárgala gratis en tu tienda de aplicaciones:
            </div>

            {/* Barra de búsqueda estilo tienda de apps */}
            <NeubrutalCard
              shadowColor={NED_THEME.colors.dark}
              bgColor={NED_THEME.colors.yellow}
              offset={8}
              style={{
                marginTop: 34,
                padding: "22px 42px",
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
                borderRadius: 999,
                transform: `scale(${searchPulse})`,
              }}
            >
              <IconSearch size={42} color={NED_THEME.colors.dark} />
              <span
                style={{
                  fontSize: 60,
                  fontWeight: 800,
                  color: NED_THEME.colors.dark,
                  letterSpacing: "-0.02em",
                }}
              >
                nedleal
              </span>
            </NeubrutalCard>

            <div
              style={{
                marginTop: 38,
                backgroundColor: NED_THEME.colors.cream,
                border: `3px solid ${NED_THEME.colors.dark}`,
                borderRadius: 999,
                padding: "12px 30px",
                fontSize: 30,
                fontWeight: 800,
                color: NED_THEME.colors.magenta,
              }}
            >
              “Disfruta el poder de la Lealtad”
            </div>
          </NeubrutalCard>
        </AbsoluteFill>
      </Sequence>

      {/* Footer oficial NED permanente */}
      <FooterNedBand variant={isMagentaScene ? "magenta" : "cream"} />
    </AbsoluteFill>
  );
};
