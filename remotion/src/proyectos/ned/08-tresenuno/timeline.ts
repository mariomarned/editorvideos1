import { MARCA_NED } from "../../../marcas/ned";

export const REEL_CONFIG = {
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 1260,
  escena1LoopFrames: 120,
} as const;

export const REEL_ASSETS = {
  escena1: "ned/material/tresenuno/1.mp4",
  escena2: "ned/material/tresenuno/2.jpeg",
  escena3: "ned/material/tresenuno/3.jpeg",
  escena4: "ned/material/tresenuno/4.jpeg",
  escena5: "ned/material/tresenuno/5.jpeg",
  escena6: "ned/material/tresenuno/6.jpeg",
  voz: "ned/audio/tresenuno/ElevenLabs_2026-12-14T17_02_41_Renata - Dynamic & Professional_pvc_s45_sim75_v4.mp3",
  logo: MARCA_NED.logos.principal, // ned/logos/logoned5.png
  footer: "ned/material/tresenuno/footer-ned.png",
} as const;

export const TIMELINE = {
  audio: {
    from: 60,
  },
  escena1: {
    from: 0,
    durationInFrames: 306,
    voiceStartLocal: 60,
    voicePill: "COMERCIO DE BARRIO",
    voiceSubtitle: "Herramientas de grandes marcas, sin costos imposibles",
  },
  escena2: {
    from: 306,
    durationInFrames: 126,
    pill: "3 PLATAFORMAS EN 1",
    subtitle: "Simple y práctico",
  },
  escena3: {
    from: 432,
    durationInFrames: 194,
    pill: "1. MARKETPLACE",
    subtitle: "Sube tus productos y hazte visible en tu barrio",
    badgeText: "+ Nuevo pedido",
    badgeFrame: 80,
  },
  escena4: {
    from: 626,
    durationInFrames: 196,
    pill: "2. RED SOCIAL",
    subtitle: "Te siguen, ven tus estados y te recomiendan",
    badgeText: "★ 5.0",
    badgeFrame: 75,
  },
  escena5: {
    from: 822,
    durationInFrames: 221,
    pill: "3. LEALTAD",
    subtitle: "Puntos, sorteos y cupones desde el primer día",
    badgeText: "+100 pts",
    badgeFrame: 78,
  },
  escena6: {
    from: 1043,
    durationInFrames: 217,
    cardFromLocal: 16,
    pillFromLocal: 120,
    cardText: "Cada compra, un cliente que siempre vuelve",
    pillText: "Disfruta el poder de la Lealtad",
  },
} as const;
