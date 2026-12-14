import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import transcripcion from "../../../../../public/ned/subtitulos/tresenuno/tresenuno.json";
import { NED_REEL_THEME } from "../theme";
import { REEL_CONFIG, TIMELINE } from "../timeline";

export interface PalabraTranscripcion {
  palabra: string;
  inicioSeg: number;
  finSeg: number;
}

export interface TranscripcionTresEnUno {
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

const FPS = REEL_CONFIG.fps;
const AUDIO_OFFSET_FRAMES = TIMELINE.audio.from; // La locución inicia en el frame 60
const MAX_PALABRAS_POR_FRASE = 4;

const esFinDeOracion = (palabra: string) => /[.?!]$/.test(palabra.trim());

const datos: TranscripcionTresEnUno = transcripcion;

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
 * sincronizados con `tresenuno.json` (ubicados encima del footer NED).
 */
export const SubtitulosTresEnUno: React.FC<{ visible?: boolean }> = ({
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

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 244,
        paddingLeft: 120,
        paddingRight: 120,
        pointerEvents: "none",
        zIndex: 55,
      }}
    >
      <div
        style={{
          backgroundColor: NED_REEL_THEME.colors.white,
          border: NED_REEL_THEME.border,
          borderRadius: NED_REEL_THEME.radiusCard,
          boxShadow: `${NED_REEL_THEME.shadowOffset} ${NED_REEL_THEME.colors.magenta}`,
          padding: "10px 22px",
          maxWidth: 840,
          textAlign: "center",
          fontFamily: NED_REEL_THEME.fonts.heading,
          fontSize: 30,
          fontWeight: 800,
          lineHeight: 1.25,
          color: NED_REEL_THEME.colors.charcoal,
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
                  borderRadius: 9,
                  backgroundColor: activa
                    ? NED_REEL_THEME.colors.yellow
                    : "transparent",
                  color: NED_REEL_THEME.colors.charcoal,
                  boxShadow: activa
                    ? `0 0 0 2px ${NED_REEL_THEME.colors.charcoal}`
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
