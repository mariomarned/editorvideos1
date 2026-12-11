import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  Track,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { SubtitulosEfectored } from "./SubtitulosEfectored";
import {
  BarraProgresoSuperior,
  BarridoMarcaNed,
  CabeceraNed,
  Escena1Origen,
  Escena2Contagio,
  Escena3RedViva,
  Escena4Beneficios,
  Escena5Cierre,
  FooterNedEfectored,
} from "./scenes/EscenasEfectored";
import { EFECTORED_AUDIO, EFECTORED_THEME } from "./theme";

export type EfectoredProps = {
  readonly etiquetaCabecera: string;
  readonly mostrarSubtitulos: boolean;
};

/**
 * Reel vertical "Efectored" de NED (34.80 s / 1044 frames @ 30 fps).
 * Incluye intro visual de 2.00 s antes de iniciar la locución de ElevenLabs (`from={60}`),
 * crossfades suaves en pistas alternadas, velocidad adaptada en Escenas 1 (0.78x), 4 (0.68x)
 * y 5 (0.71x), subtítulos palabra por palabra, música de fondo, SFX y footer oficial NED.
 */
export const EfectoredReel: React.FC<EfectoredProps> = ({
  etiquetaCabecera,
  mostrarSubtitulos,
}) => {
  const { durationInFrames } = useVideoConfig();

  const srcBgm = staticFile(EFECTORED_AUDIO.bgm);
  const srcPop = staticFile(EFECTORED_AUDIO.pop);
  const srcWhoosh = staticFile(EFECTORED_AUDIO.whoosh);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EFECTORED_THEME.colors.darkBg,
        fontFamily: EFECTORED_THEME.fonts.body,
      }}
    >
      {/* Escenas impares (1, 3, 5) */}
      <Track name="Escenas A">
        <Sequence name="1. El Origen" from={0} durationInFrames={224}>
          <Escena1Origen />
        </Sequence>
        <Sequence name="3. Explosión Red" from={373} durationInFrames={178}>
          <Escena3RedViva />
        </Sequence>
        <Sequence name="5. Cierre NED" from={796} durationInFrames={248}>
          <Escena5Cierre />
        </Sequence>
      </Track>

      {/* Escenas pares (2, 4) alternadas para crossfade limpio de 6 frames */}
      <Track name="Escenas B">
        <Sequence name="2. Contagio B2C/B2B" from={218} durationInFrames={161}>
          <Escena2Contagio />
        </Sequence>
        <Sequence name="4. Beneficios" from={545} durationInFrames={257}>
          <Escena4Beneficios />
        </Sequence>
      </Track>

      {/* Barridos de marca NED en las transiciones */}
      <Track name="Transiciones">
        <Sequence name="Barrido E2" from={214} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E3" from={369} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E4" from={541} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E5" from={792} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
      </Track>

      {/* Locución continua de ElevenLabs iniciando a los 2.00 s (frame 60) */}
      <Track name="Locucion">
        <Audio
          name="Locución Efectored (ElevenLabs)"
          src={staticFile(EFECTORED_AUDIO.vozPrincipal)}
          from={60}
          durationInFrames={962}
        />
      </Track>

      {/* Efectos Pop táctiles sincronizados */}
      <Track name="SFX Pop">
        <Audio name="Pop Intro NED" src={srcPop} from={12} durationInFrames={12} volume={0.3} />
        <Audio name="Pop Nace aquí" src={srcPop} from={130} durationInFrames={12} volume={0.32} />
        <Audio name="Pop NED" src={srcPop} from={254} durationInFrames={12} volume={0.3} />
        <Audio name="Pop Recomienda" src={srcPop} from={307} durationInFrames={12} volume={0.3} />
        <Audio name="Pop Red viva" src={srcPop} from={521} durationInFrames={12} volume={0.34} />
        <Audio name="Pop Puntos" src={srcPop} from={655} durationInFrames={12} volume={0.28} />
        <Audio name="Pop Descuentos" src={srcPop} from={677} durationInFrames={12} volume={0.28} />
        <Audio name="Pop Sorteos" src={srcPop} from={704} durationInFrames={12} volume={0.28} />
        <Audio name="Pop Misiones" src={srcPop} from={746} durationInFrames={12} volume={0.28} />
        <Audio name="Pop Referir" src={srcPop} from={776} durationInFrames={12} volume={0.3} />
        <Audio name="Pop Sin costo" src={srcPop} from={877} durationInFrames={12} volume={0.34} />
        <Audio name="Pop Cierre NED" src={srcPop} from={921} durationInFrames={12} volume={0.36} />
      </Track>

      {/* Efectos Whoosh de transición */}
      <Track name="SFX Whoosh">
        <Audio name="Whoosh E2" src={srcWhoosh} from={218} durationInFrames={36} volume={0.28} />
        <Audio name="Whoosh E3" src={srcWhoosh} from={373} durationInFrames={36} volume={0.3} />
        <Audio name="Whoosh E4" src={srcWhoosh} from={545} durationInFrames={36} volume={0.3} />
        <Audio name="Whoosh E5" src={srcWhoosh} from={796} durationInFrames={36} volume={0.32} />
      </Track>

      {/* Música de fondo global */}
      <Track name="Musica">
        <Audio
          name="Música de fondo"
          src={srcBgm}
          from={0}
          durationInFrames={durationInFrames}
          volume={(f) =>
            interpolate(
              f,
              [0, 24, durationInFrames - 45, durationInFrames],
              [0, 0.13, 0.13, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            )
          }
        />
      </Track>

      {/* Capas globales NED */}
      <BarraProgresoSuperior totalFrames={durationInFrames} />
      <CabeceraNed etiqueta={etiquetaCabecera} desdeFrame={218} />
      <FooterNedEfectored />
      <SubtitulosEfectored visible={mostrarSubtitulos} />
    </AbsoluteFill>
  );
};
