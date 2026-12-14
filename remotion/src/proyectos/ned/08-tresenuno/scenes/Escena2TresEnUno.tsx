import React from "react";
import { AbsoluteFill } from "remotion";
import { AnimatedSceneImage } from "../components/AnimatedSceneImage";
import { SceneHeader } from "../components/NeoPrimitives";
import { SafeZone } from "../components/SafeZone";
import { NED_REEL_THEME } from "../theme";
import { REEL_ASSETS, TIMELINE } from "../timeline";

export const Escena2TresEnUno: React.FC = () => {
  const { durationInFrames, pill, subtitle } = TIMELINE.escena2;

  return (
    <AbsoluteFill style={{ backgroundColor: NED_REEL_THEME.colors.cream }}>
      <SafeZone>
        <SceneHeader
          pillText={pill}
          subtitleText={subtitle}
          pillBackground={NED_REEL_THEME.colors.yellow}
          pillTextColor={NED_REEL_THEME.colors.charcoal}
          shadowColor="magenta"
          topOffset={14}
        />

        <AnimatedSceneImage
          src={REEL_ASSETS.escena2}
          durationInFrames={durationInFrames}
          initialScale={0.85}
        />
      </SafeZone>
    </AbsoluteFill>
  );
};
