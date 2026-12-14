import React from "react";
import {
  AbsoluteFill,
  Loop,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SceneHeader } from "../components/NeoPrimitives";
import { SafeZone } from "../components/SafeZone";
import { NED_REEL_THEME } from "../theme";
import { REEL_ASSETS, REEL_CONFIG, TIMELINE } from "../timeline";

export const Escena1Gancho: React.FC = () => {
  const frame = useCurrentFrame();

  const { durationInFrames, voiceStartLocal, voicePill, voiceSubtitle } =
    TIMELINE.escena1;

  // Salida suave al final de la escena (frames 300 - 306)
  const sceneExit = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const showVoiceHeader = frame >= voiceStartLocal;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: NED_REEL_THEME.colors.cream,
        opacity: sceneExit,
      }}
    >
      {/* Video base en loop con fusión multiply */}
      <AbsoluteFill>
        <Loop durationInFrames={REEL_CONFIG.escena1LoopFrames}>
          <OffthreadVideo
            src={staticFile(REEL_ASSETS.escena1)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              mixBlendMode: "multiply",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            }}
          />
        </Loop>
      </AbsoluteFill>

      <SafeZone>
        {showVoiceHeader && (
          <SceneHeader
            pillText={voicePill}
            subtitleText={voiceSubtitle}
            pillBackground={NED_REEL_THEME.colors.magenta}
            pillTextColor={NED_REEL_THEME.colors.white}
            shadowColor="yellow"
            topOffset={14}
            startFrame={voiceStartLocal}
          />
        )}
      </SafeZone>
    </AbsoluteFill>
  );
};
