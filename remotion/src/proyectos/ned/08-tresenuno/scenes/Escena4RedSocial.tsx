import React from "react";
import { AbsoluteFill } from "remotion";
import { AnimatedSceneImage } from "../components/AnimatedSceneImage";
import { FloatingBadge, SceneHeader } from "../components/NeoPrimitives";
import { SafeZone } from "../components/SafeZone";
import { NED_REEL_THEME } from "../theme";
import { REEL_ASSETS, TIMELINE } from "../timeline";

export const Escena4RedSocial: React.FC = () => {
  const { durationInFrames, pill, subtitle, badgeText, badgeFrame } =
    TIMELINE.escena4;

  return (
    <AbsoluteFill style={{ backgroundColor: NED_REEL_THEME.colors.cream }}>
      <SafeZone>
        <SceneHeader
          pillText={pill}
          subtitleText={subtitle}
          pillBackground={NED_REEL_THEME.colors.magenta}
          pillTextColor={NED_REEL_THEME.colors.white}
          shadowColor="yellow"
          topOffset={20}
        />

        <AnimatedSceneImage
          src={REEL_ASSETS.escena4}
          durationInFrames={durationInFrames}
          imageOffsetY={-165}
          imageScaleMultiplier={1.12}
        >
          <FloatingBadge
            triggerFrame={badgeFrame}
            background={NED_REEL_THEME.colors.white}
            shadowColor="magenta"
            rotateDeg={-4}
            style={{
              right: 16,
              top: "28%",
            }}
          >
            <span>{badgeText}</span>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={NED_REEL_THEME.colors.magenta}
                stroke={NED_REEL_THEME.colors.charcoal}
                strokeWidth="1.8"
              />
            </svg>
          </FloatingBadge>
        </AnimatedSceneImage>
      </SafeZone>
    </AbsoluteFill>
  );
};
