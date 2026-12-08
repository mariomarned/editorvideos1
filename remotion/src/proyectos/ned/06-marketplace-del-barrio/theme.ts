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

export const MARKETPLACE_THEME = {
  colors: {
    white: MARCA_NED.colores.fondoClaro, // #FFFFFF
    magenta: MARCA_NED.colores.primario, // #C4227D
    yellow: MARCA_NED.colores.secundario, // #FFE700
    dark: "#1E1E24",
    cream: "#FAF9F6",
    mint: "#B8F2C6",
    border: MARCA_NED.colores.borde,
  },
  fonts: {
    heading: `${jakartaFamily}, ${nunitoFamily}, ${MARCA_NED.tipografia.titulos}`,
    body: `${nunitoFamily}, ${MARCA_NED.tipografia.principal}`,
  },
} as const;

export const MARKETPLACE_IMG = {
  s1: "ned/material/marketplace-del-barrio/1.jpeg",
  s2: "ned/material/marketplace-del-barrio/2.jpeg",
  s3: "ned/material/marketplace-del-barrio/3.jpeg",
  s4: "ned/material/marketplace-del-barrio/4.jpeg",
  s5: "ned/material/marketplace-del-barrio/5.jpeg",
  s6: "ned/material/marketplace-del-barrio/6.jpeg",
  s7: "ned/material/marketplace-del-barrio/7.jpeg",
  footer: "ned/material/marketplace-del-barrio/footer-ned.png",
  logoCirculo: "ned/material/marketplace-del-barrio/logo-ned-circulo.png",
  pillYellow1: "#FFE401",
  bubbleYellow4: "#FEE300",
} as const;

export const MARKETPLACE_AUDIO = {
  bgm: "ned/audio/musicafondo/Taking Flight - Blue Deer Studio.mp3",
  pop: "audio/cc0/blip-plock-pop.mp3",
  whoosh: "audio/cc0/Deep_Whoosh_1.mp3",
  vozPrincipal: "ned/audio/marketplace-del-barrio/marketplacedelbarrio.mp3",
} as const;
