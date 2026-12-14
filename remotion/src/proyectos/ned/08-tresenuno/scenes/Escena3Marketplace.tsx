import React from "react";
import { AbsoluteFill } from "remotion";
import { AnimatedSceneImage } from "../components/AnimatedSceneImage";
import { FloatingBadge, SceneHeader } from "../components/NeoPrimitives";
import { SafeZone } from "../components/SafeZone";
import { NED_REEL_THEME } from "../theme";
import { REEL_ASSETS, TIMELINE } from "../timeline";

export const Escena3Marketplace: React.FC = () => {
  const { durationInFrames, pill, subtitle, badgeText, badgeFrame } =
    TIMELINE.escena3;

  return (
    <AbsoluteFill style={{ backgroundColor: NED_REEL_THEME.colors.cream }}>
      <SafeZone>
        <SceneHeader
          pillText={pill}
          subtitleText={subtitle}
          pillBackground={NED_REEL_THEME.colors.yellow}
          pillTextColor={NED_REEL_THEME.colors.charcoal}
          shadowColor="magenta"
          topOffset={20}
        />

        <AnimatedSceneImage
          src={REEL_ASSETS.escena3}
          durationInFrames={durationInFrames}
          imageOffsetY={-290}
          imageScaleMultiplier={1.22}
        >
          <FloatingBadge
            triggerFrame={badgeFrame}
            background={NED_REEL_THEME.colors.white}
            shadowColor="yellow"
            rotateDeg={3}
            style={{
              right: 12,
              top: "20%",
            }}
          >
            {badgeText}
          </FloatingBadge>
        </AnimatedSceneImage>
      </SafeZone>
    </AbsoluteFill>
  );
};
