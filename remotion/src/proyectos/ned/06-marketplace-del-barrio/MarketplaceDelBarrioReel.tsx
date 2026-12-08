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
import { SubtitulosMarketplace } from "./SubtitulosMarketplace";
import {
  BarraProgresoSuperior,
  BarridoMarcaNed,
  CabeceraNed,
  Escena1Marketplace,
  Escena2Vitrina,
  Escena3Carrito,
  Escena4SeLoTengo,
  Escena5Factura,
  Escena6Beneficios,
  Escena7Cierre,
  FondoDecorativoNed,
  FooterNedMarketplace,
} from "./scenes/EscenasMarketplace";
import { MARKETPLACE_AUDIO, MARKETPLACE_THEME } from "./theme";

export type MarketplaceDelBarrioProps = {
  readonly etiquetaCabecera: string;
};

/**
 * Reel vertical "El Marketplace del Barrio" de NED (36.87 s / 1106 frames @ 30 fps).
 * Intro visual de 2.00 s antes de la locución, footer oficial NED integrado,
 * subtítulos palabra por palabra, SFX y música de fondo.
 */
export const MarketplaceDelBarrioReel: React.FC<MarketplaceDelBarrioProps> = ({
  etiquetaCabecera,
}) => {
  const { durationInFrames } = useVideoConfig();

  const srcBgm = staticFile(MARKETPLACE_AUDIO.bgm);
  const srcPop = staticFile(MARKETPLACE_AUDIO.pop);
  const srcWhoosh = staticFile(MARKETPLACE_AUDIO.whoosh);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: MARKETPLACE_THEME.colors.white,
        fontFamily: MARKETPLACE_THEME.fonts.body,
      }}
    >
      {/* Escenas visuales secuenciales */}
      <Track name="Escenas">
        <Sequence name="1. Marketplace del Barrio" from={0} durationInFrames={362}>
          <Escena1Marketplace />
        </Sequence>
        <Sequence name="2. Vitrina 2x2" from={362} durationInFrames={73}>
          <Escena2Vitrina />
        </Sequence>
        <Sequence name="3. Carrito" from={435} durationInFrames={42}>
          <Escena3Carrito />
        </Sequence>
        <Sequence name="4. Se lo tengo" from={477} durationInFrames={86}>
          <Escena4SeLoTengo />
        </Sequence>
        <Sequence name="5. Factura Pagada" from={563} durationInFrames={89}>
          <Escena5Factura />
        </Sequence>
        <Sequence name="6. Beneficios Cliente" from={652} durationInFrames={194}>
          <Escena6Beneficios />
        </Sequence>
        <Sequence name="7. Cierre nedleal" from={846} durationInFrames={260}>
          <Escena7Cierre />
        </Sequence>
      </Track>

      {/* Barridos de marca NED en las transiciones */}
      <Track name="Transiciones">
        <Sequence name="Barrido E2" from={358} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E3" from={431} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E4" from={473} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E5" from={559} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E6" from={648} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
        <Sequence name="Barrido E7" from={842} durationInFrames={12}>
          <BarridoMarcaNed />
        </Sequence>
      </Track>

      {/* Locución principal comenzando exactamente a los 2.00 s (frame 60) */}
      <Track name="Locucion">
        <Audio
          name="Locución Marketplace del Barrio"
          src={staticFile(MARKETPLACE_AUDIO.vozPrincipal)}
          from={60}
          durationInFrames={1026}
        />
      </Track>

      {/* Efectos Pop sincronizados (sin solapamientos) */}
      <Track name="SFX Pop">
        <Audio name="Pop Píldora" src={srcPop} from={14} durationInFrames={14} volume={0.35} />
        <Audio name="Pop Modista" src={srcPop} from={256} durationInFrames={12} volume={0.26} />
        <Audio name="Pop Panadero" src={srcPop} from={284} durationInFrames={12} volume={0.26} />
        <Audio name="Pop Técnico" src={srcPop} from={316} durationInFrames={12} volume={0.26} />
        <Audio name="Pop Card 1" src={srcPop} from={365} durationInFrames={12} volume={0.34} />
        <Audio name="Pop Card 2" src={srcPop} from={378} durationInFrames={12} volume={0.34} />
        <Audio name="Pop Card 3" src={srcPop} from={391} durationInFrames={12} volume={0.34} />
        <Audio name="Pop Card 4" src={srcPop} from={404} durationInFrames={12} volume={0.34} />
        <Audio name="Pop Tap Carrito" src={srcPop} from={453} durationInFrames={14} volume={0.42} />
        <Audio name="Pop Se lo tengo" src={srcPop} from={527} durationInFrames={14} volume={0.45} />
        <Audio name="Pop Sello Pagada" src={srcPop} from={611} durationInFrames={14} volume={0.42} />
        <Audio name="Pop Puntos" src={srcPop} from={767} durationInFrames={12} volume={0.38} />
        <Audio name="Pop Sorteo" src={srcPop} from={788} durationInFrames={12} volume={0.38} />
        <Audio name="Pop Beneficios" src={srcPop} from={808} durationInFrames={12} volume={0.38} />
        <Audio name="Pop Toggle Prueba" src={srcPop} from={1039} durationInFrames={14} volume={0.38} />
      </Track>

      {/* Efectos Whoosh de transición */}
      <Track name="SFX Whoosh">
        <Audio name="Whoosh E2" src={srcWhoosh} from={362} durationInFrames={36} volume={0.32} />
        <Audio name="Whoosh E4" src={srcWhoosh} from={477} durationInFrames={36} volume={0.3} />
        <Audio name="Whoosh E5" src={srcWhoosh} from={563} durationInFrames={36} volume={0.34} />
        <Audio name="Whoosh E7" src={srcWhoosh} from={846} durationInFrames={36} volume={0.32} />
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
              [0, 30, durationInFrames - 60, durationInFrames],
              [0, 0.14, 0.14, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            )
          }
        />
      </Track>

      {/* Acentos geométricos, barra de progreso, cabecera (escenas 2-7), footer y subtítulos */}
      <FondoDecorativoNed />
      <BarraProgresoSuperior totalFrames={durationInFrames} />
      <CabeceraNed etiqueta={etiquetaCabecera} desdeFrame={362} />
      <FooterNedMarketplace />
      <SubtitulosMarketplace />
    </AbsoluteFill>
  );
};
