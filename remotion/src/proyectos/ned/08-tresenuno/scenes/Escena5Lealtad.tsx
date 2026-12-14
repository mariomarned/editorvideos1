import React from "react";
import { AbsoluteFill } from "remotion";
import { AnimatedSceneImage } from "../components/AnimatedSceneImage";
import { FloatingBadge, SceneHeader } from "../components/NeoPrimitives";
import { SafeZone } from "../components/SafeZone";
import { NED_REEL_THEME } from "../theme";
import { REEL_ASSETS, TIMELINE } from "../timeline";

export const Escena5Lealtad: React.FC = () => {
  const { durationInFrames, pill, subtitle, badgeText, badgeFrame } =
    TIMELINE.escena5;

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
          src={REEL_ASSETS.escena5}
          durationInFrames={durationInFrames}
          imageOffsetY={-165}
          imageScaleMultiplier={1.14}
        >
          <FloatingBadge
            triggerFrame={badgeFrame}
            background={NED_REEL_THEME.colors.yellow}
            shadowColor="magenta"
            rotateDeg={4}
            style={{
              right: 14,
              top: "30%",
            }}
          >
            {badgeText}
          </FloatingBadge>
        </AnimatedSceneImage>
      </SafeZone>
    </AbsoluteFill>
  );
};
