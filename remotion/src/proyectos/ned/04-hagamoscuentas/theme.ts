import type React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily: plusJakartaSans } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const NED_THEME = {
  colors: {
    yellow: "#FFE700",
    magenta: "#C4227D",
    dark: "#1E1E24",
    cream: "#FAF9F6",
    white: "#FFFFFF",
    mint: "#B8F2C6",
    coral: "#FF4D2D",
    cobalt: "#1D398F",
  },
  fonts: {
    heading: `${plusJakartaSans}, "Montserrat", sans-serif`,
    body: `${plusJakartaSans}, sans-serif`,
  },
} as const;

export const neubrutalBox = (
  shadowColor: string = NED_THEME.colors.magenta,
  bgColor: string = NED_THEME.colors.white,
  offset: number = 8
): React.CSSProperties => ({
  backgroundColor: bgColor,
  border: `4px solid ${NED_THEME.colors.dark}`,
  borderRadius: "24px",
  boxShadow: `${offset}px ${offset}px 0px ${shadowColor}`,
});
