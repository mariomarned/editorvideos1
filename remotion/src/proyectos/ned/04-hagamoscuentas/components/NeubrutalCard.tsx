import React from "react";
import { NED_THEME, neubrutalBox } from "../theme";

interface NeubrutalCardProps {
  children: React.ReactNode;
  shadowColor?: string;
  bgColor?: string;
  offset?: number;
  accentTopColor?: string;
  style?: React.CSSProperties;
}

export const NeubrutalCard: React.FC<NeubrutalCardProps> = ({
  children,
  shadowColor = NED_THEME.colors.magenta,
  bgColor = NED_THEME.colors.white,
  offset = 8,
  accentTopColor,
  style,
}) => {
  return (
    <div
      style={{
        ...neubrutalBox(shadowColor, bgColor, offset),
        borderRadius: "28px",
        position: "relative",
        overflow: accentTopColor ? "hidden" : undefined,
        ...style,
      }}
    >
      {accentTopColor && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            backgroundColor: accentTopColor,
            borderBottom: `3px solid ${NED_THEME.colors.dark}`,
          }}
        />
      )}
      {children}
    </div>
  );
};
