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

export const EFECTORED_THEME = {
  colors: {
    white: MARCA_NED.colores.fondoClaro, // #FFFFFF
    magenta: MARCA_NED.colores.primario, // #C4227D
    yellow: MARCA_NED.colores.secundario, // #FFE700
    darkBg: MARCA_NED.colores.fondo, // #0E0C14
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

export const EFECTORED_CLIPS = {
  s1: "ned/material/efectored/1.mp4",
  s2: "ned/material/efectored/2.mp4",
  s3: "ned/material/efectored/3.mp4",
  s4: "ned/material/efectored/4.mp4",
  s5: "ned/material/efectored/5.mp4",
} as const;

export const EFECTORED_ASSETS = {
  logoPrincipal: MARCA_NED.logos.principal, // ned/logos/logoned5.png
  logoIcono: MARCA_NED.logos.icono, // ned/logos/LogoNEDico.png
  footer: "ned/material/footerNED.png",
  footerAmarillo: "ned/material/footerNED-amarillo.png",
} as const;

export const EFECTORED_AUDIO = {
  bgm: "ned/audio/musicafondo/Taking Flight - Blue Deer Studio.mp3",
  pop: "audio/cc0/blip-plock-pop.mp3",
  whoosh: "audio/cc0/Deep_Whoosh_1.mp3",
  vozPrincipal:
    "ned/audio/efectored/ElevenLabs_2026-12-10T23_48_17_Juan Carlos - Confident and Upbeat_pvc_s50_sim75_v4.mp3",
} as const;
