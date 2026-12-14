import { loadFont } from "@remotion/google-fonts/Nunito";
import { loadFont as loadJakartaFont } from "@remotion/google-fonts/PlusJakartaSans";
import { MARCA_NED } from "../../../marcas/ned";

const { fontFamily: nunitoFamily } = loadFont("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

const { fontFamily: jakartaFamily } = loadJakartaFont("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const NED_REEL_THEME = {
  colors: {
    cream: "#FAF7F2",
    yellow: MARCA_NED.colores.secundario, // #FFE700
    magenta: MARCA_NED.colores.primario, // #C4227D
    white: MARCA_NED.colores.fondoClaro, // #FFFFFF
    charcoal: "#1E1E24",
    railBg: "rgba(30, 30, 36, 0.15)",
  },
  fonts: {
    heading: `${jakartaFamily}, ${nunitoFamily}, ${MARCA_NED.tipografia.titulos}`,
    body: `${nunitoFamily}, ${MARCA_NED.tipografia.principal}`,
  },
  border: "4px solid #1E1E24",
  radiusCard: 18,
  radiusPill: 999,
  shadowOffset: "6px 6px 0px",
} as const;
