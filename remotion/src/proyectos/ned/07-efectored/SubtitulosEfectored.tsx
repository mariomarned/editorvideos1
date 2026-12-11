import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import transcripcion from "../../../../public/ned/subtitulos/efectored/efectored.json";
import { EFECTORED_THEME } from "./theme";

export interface PalabraTranscripcion {
  palabra: string;
  inicioSeg: number;
  finSeg: number;
}

export interface TranscripcionEfectored {
  idioma: string;
  texto: string;
  palabras: PalabraTranscripcion[];
}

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
const AUDIO_OFFSET_FRAMES = 0; // Los tiempos de efectored.json ya son globales desde el frame 0
const MAX_PALABRAS_POR_FRASE = 4;

const esFinDeOracion = (palabra: string) => /[.?!]$/.test(palabra.trim());

const datos: TranscripcionEfectored = transcripcion;

const construirSegmentos = (): FraseSubtitulo[] => {
  if (datos.palabras.length === 0) {
    return [];
  }

  const palabras: PalabraFrame[] = datos.palabras.map((p) => ({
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
 * sincronizados con `efectored.json`.
 */
export const SubtitulosEfectored: React.FC<{ visible?: boolean }> = ({
  visible = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible || SEGMENTOS_SUBTITULOS.length === 0) return null;

  const frase = SEGMENTOS_SUBTITULOS.find(
    (s) => frame >= s.inicioFrame && frame <= s.finFrame
  );

  if (!frase) return null;

  const entrada = spring({
    frame: frame - frase.inicioFrame,
    fps,
    config: { damping: 16, stiffness: 240, mass: 0.55 },
  });

  // En la Escena 1 (< 218), el video tiene texto quemado abajo ("entre todos");
  // ubicamos el subtítulo justo debajo de "COMERCIO LOCAL" sin tapar el rostro.
  const enEscena1 = frame < 218;

  return (
    <AbsoluteFill
      style={{
        justifyContent: enEscena1 ? "flex-start" : "flex-end",
        alignItems: "center",
        paddingTop: enEscena1 ? 186 : 0,
        paddingBottom: enEscena1 ? 0 : 236,
        paddingLeft: 56,
        paddingRight: 56,
        pointerEvents: "none",
        zIndex: 55,
      }}
    >
      <div
        style={{
          backgroundColor: EFECTORED_THEME.colors.cream,
          border: `3.5px solid ${EFECTORED_THEME.colors.dark}`,
          borderRadius: 18,
          boxShadow: `6px 6px 0px ${EFECTORED_THEME.colors.magenta}`,
          padding: "8px 20px",
          maxWidth: "88%",
          textAlign: "center",
          fontFamily: EFECTORED_THEME.fonts.heading,
          fontSize: 28,
          fontWeight: 800,
          lineHeight: 1.24,
          color: EFECTORED_THEME.colors.dark,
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
                  padding: activa ? "2px 9px" : "2px 2px",
                  borderRadius: 9,
                  backgroundColor: activa
                    ? EFECTORED_THEME.colors.yellow
                    : "transparent",
                  color: EFECTORED_THEME.colors.dark,
                  boxShadow: activa
                    ? `0 0 0 2px ${EFECTORED_THEME.colors.dark}`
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
