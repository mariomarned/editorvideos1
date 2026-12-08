import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import transcripcion from "../../../../public/ned/subtitulos/marketplace-del-barrio/marketplacedelbarrio.json";
import { MARKETPLACE_THEME } from "./theme";

export interface PalabraFrame {
  palabra: string;
  inicioFrame: number;
  finFrame: number;
}

export interface FraseSubtitulo {
  inicioFrame: number;
  finFrame: number;
  palabras: PalabraFrame[];
}

const FPS = 30;
const AUDIO_OFFSET_FRAMES = 60; // 2.00 s de inicio del audio
const MAX_PALABRAS_POR_FRASE = 4;

const esFinDeOracion = (palabra: string) => /[.?!]$/.test(palabra.trim());

const construirSegmentos = (): FraseSubtitulo[] => {
  const palabras = transcripcion.palabras.map((p) => ({
    palabra: p.palabra,
    inicioFrame: AUDIO_OFFSET_FRAMES + Math.round(p.inicioSeg * FPS),
    finFrame: AUDIO_OFFSET_FRAMES + Math.round(p.finSeg * FPS),
  }));

  const grupos: PalabraFrame[][] = [];
  let actual: PalabraFrame[] = [];

  for (let i = 0; i < palabras.length; i++) {
    const palabra = palabras[i];
    const prev = actual[actual.length - 1];
    const pausaLarga = prev && palabra.inicioFrame - prev.finFrame > 10;

    if (
      actual.length >= MAX_PALABRAS_POR_FRASE ||
      pausaLarga ||
      (prev && esFinDeOracion(prev.palabra))
    ) {
      if (actual.length > 0) grupos.push(actual);
      actual = [];
    }
    actual.push(palabra);
  }
  if (actual.length > 0) grupos.push(actual);

  return grupos.map((grupo, idx) => {
    const siguienteGrupo = grupos[idx + 1];
    const finNatural = grupo[grupo.length - 1].finFrame + 6;
    const finLimitado = siguienteGrupo
      ? Math.min(finNatural, siguienteGrupo[0].inicioFrame - 1)
      : finNatural + 6;

    return {
      inicioFrame: Math.max(0, grupo[0].inicioFrame - 2),
      finFrame: Math.max(grupo[grupo.length - 1].finFrame, finLimitado),
      palabras: grupo,
    };
  });
};

const SEGMENTOS_SUBTITULOS = construirSegmentos();

/**
 * Subtítulos dinámicos palabra por palabra en tarjeta Soft Neubrutalism
 * sincronizados con `marketplacedelbarrio.mp3`.
 */
export const SubtitulosMarketplace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const frase = SEGMENTOS_SUBTITULOS.find(
    (s) => frame >= s.inicioFrame && frame <= s.finFrame
  );

  if (!frase) return null;

  const entrada = spring({
    frame: frame - frase.inicioFrame,
    fps,
    config: { damping: 16, stiffness: 240, mass: 0.55 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 242,
        paddingLeft: 56,
        paddingRight: 56,
        pointerEvents: "none",
        zIndex: 55,
      }}
    >
      <div
        style={{
          backgroundColor: MARKETPLACE_THEME.colors.cream,
          border: `3.5px solid ${MARKETPLACE_THEME.colors.dark}`,
          borderRadius: 20,
          boxShadow: `6px 6px 0px ${MARKETPLACE_THEME.colors.magenta}`,
          padding: "10px 24px",
          maxWidth: "88%",
          textAlign: "center",
          fontFamily: MARKETPLACE_THEME.fonts.heading,
          fontSize: 31,
          fontWeight: 800,
          lineHeight: 1.25,
          color: MARKETPLACE_THEME.colors.dark,
          opacity: entrada,
          transform: `translateY(${interpolate(entrada, [0, 1], [16, 0])}px) scale(${interpolate(entrada, [0, 1], [0.95, 1])})`,
        }}
      >
        {frase.palabras.map((p, idx) => {
          const siguientePalabra = frase.palabras[idx + 1];
          const finEfectivo = siguientePalabra
            ? Math.min(p.finFrame, siguientePalabra.inicioFrame - 1)
            : p.finFrame;
          const activa = frame >= p.inicioFrame && frame <= finEfectivo;

          return (
            <React.Fragment key={`${p.palabra}-${p.inicioFrame}-${idx}`}>
              <span
                style={{
                  display: "inline-block",
                  padding: activa ? "2px 10px" : "2px 2px",
                  borderRadius: 10,
                  backgroundColor: activa
                    ? MARKETPLACE_THEME.colors.yellow
                    : "transparent",
                  color: MARKETPLACE_THEME.colors.dark,
                  boxShadow: activa
                    ? `0 0 0 2px ${MARKETPLACE_THEME.colors.dark}`
                    : "none",
                }}
              >
                {p.palabra}
              </span>
              {idx < frase.palabras.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
