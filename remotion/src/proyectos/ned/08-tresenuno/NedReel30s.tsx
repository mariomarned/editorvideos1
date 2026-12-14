import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FooterNed, ProgressBar } from "./components/NeoPrimitives";
import { SubtitulosTresEnUno } from "./components/SubtitulosTresEnUno";
import { Escena1Gancho } from "./scenes/Escena1Gancho";
import { Escena2TresEnUno } from "./scenes/Escena2TresEnUno";
import { Escena3Marketplace } from "./scenes/Escena3Marketplace";
import { Escena4RedSocial } from "./scenes/Escena4RedSocial";
import { Escena5Lealtad } from "./scenes/Escena5Lealtad";
import { Escena6Cierre } from "./scenes/Escena6Cierre";
import { NED_REEL_THEME } from "./theme";
import { REEL_ASSETS, REEL_CONFIG, TIMELINE } from "./timeline";

export const NedReel30s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NED_REEL_THEME.colors.cream }}>
      {/* Locución: inicia exactamente en el frame 60 (00:02) */}
      <Sequence from={TIMELINE.audio.from}>
        <Audio src={staticFile(REEL_ASSETS.voz)} />
      </Sequence>

      {/* Secuencia 1: Frames 0 - 240 */}
      <Sequence
        from={TIMELINE.escena1.from}
        durationInFrames={TIMELINE.escena1.durationInFrames}
      >
        <Escena1Gancho />
      </Sequence>

      {/* Secuencia 2: Frames 240 - 330 */}
      <Sequence
        from={TIMELINE.escena2.from}
        durationInFrames={TIMELINE.escena2.durationInFrames}
      >
        <Escena2TresEnUno />
      </Sequence>

      {/* Secuencia 3: Frames 330 - 480 */}
      <Sequence
        from={TIMELINE.escena3.from}
        durationInFrames={TIMELINE.escena3.durationInFrames}
      >
        <Escena3Marketplace />
      </Sequence>

      {/* Secuencia 4: Frames 480 - 630 */}
      <Sequence
        from={TIMELINE.escena4.from}
        durationInFrames={TIMELINE.escena4.durationInFrames}
      >
        <Escena4RedSocial />
      </Sequence>

      {/* Secuencia 5: Frames 630 - 765 */}
      <Sequence
        from={TIMELINE.escena5.from}
        durationInFrames={TIMELINE.escena5.durationInFrames}
      >
        <Escena5Lealtad />
      </Sequence>

      {/* Secuencia 6: Frames 765 - 900 */}
      <Sequence
        from={TIMELINE.escena6.from}
        durationInFrames={TIMELINE.escena6.durationInFrames}
      >
        <Escena6Cierre />
      </Sequence>

      {/* Barra de progreso minimalista dentro del borde seguro superior */}
      <ProgressBar totalFrames={REEL_CONFIG.durationInFrames} />

      {/* Subtítulos dinámicos palabra por palabra sobre el footer */}
      <SubtitulosTresEnUno />

      {/* Footer oficial NED en la zona inferior (debajo del SafeZone) */}
      <FooterNed src={REEL_ASSETS.footer} />
    </AbsoluteFill>
  );
};
