import React from "react";
import { AbsoluteFill } from "remotion";

type SafeZoneProps = {
  children: React.ReactNode;
  style?: React.CSSProperties;
};

/**
 * Mantiene todo el contenido dentro de los márgenes seguros de Instagram Reels
 * (120px laterales con maxWidth 840px centrado, 220px superior, 320px inferior).
 */
export const SafeZone: React.FC<SafeZoneProps> = ({ children, style }) => {
  return (
    <AbsoluteFill
      style={{
        paddingLeft: 120,
        paddingRight: 120,
        paddingTop: 220,
        paddingBottom: 320,
        pointerEvents: "none",
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 840,
          height: "100%",
          margin: "0 auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
