# Historial del proyecto EditorVideos (NED)

## 2026-11-18
- Inicialización del estudio en `/Users/mariomartinez/DevMario/Mario/EditorVideos` (macOS).
- Configuración de identidad de marca **NED** en `src/marca.ts`:
  - Magenta `#C4227D` (Pantone P 80-8 C), Amarillo `#FFE700` (Pantone P 1-8 C).
  - Fuentes: `Nunito` (texto general) y `Alto Sans` (títulos).
  - Formatos: vertical `1080×1920`, horizontal `1920×1080` y cuadrado `1080×1080` a 30 fps.
- Instalación de 13 skills oficiales de Remotion (`remotion-dev/skills`) en `.agents/skills/`.
- Auditoría e instalación de **Lemo-Opuscar** en `~/lemo-opuscar` (commit `00a7f9ec99c8686265a8ca4ed9a3fdaaf27ea6f4`) y skill copiada en `.agent/skills/lemo-opuscar/`.
- Creación de entorno Python `.venv` con `faster-whisper` y herramientas en `herramientas/`.
- Primer Reel de **NED × Zencillo** (`out/ned/ned-zencillo-reel.mp4`) con voz de ElevenLabs, música de fondo y subtítulos sincronizados.
- Reorganización a estructura multi-proyecto: `src/marcas/<proyecto>.ts`, `src/videos/<proyecto>/`, `public/<proyecto>/`, `guiones/<proyecto>/`, `out/<proyecto>/` y carpetas `<Folder>` en `src/Root.tsx`.

## 2026-11-23
- Creación del nuevo proyecto **NPS** dentro de **NED**:
  - Extracción de la base de diseño urbana de NED (`DecoracionUrbanaMemphis`, `PildoraNed`, `OvaloDestacado`, `TarjetaSticker`, `MarcoSticker` y `FONDO_RADIAL_NED`) en `src/videos/ned/componentes/DisenoNed.tsx`.
  - Composición `NedNpsReel` (`1080×1920`, 30 fps, 1158 frames / 38.60 s) en `src/videos/ned/02-nps/NpsReel.tsx`, registrada en `src/Root.tsx` bajo `<Folder name="NED">` con la misma línea visual de `NedZencilloReel`.
  - Integración de las capturas `imagen 1.png`, `imagen 2.png` e `imagen 3.png` de `public/ned/material/nps/`, narración personalizada en `public/ned/audio/nps/danielanps.mp3`, subtítulos por palabra transcritos en `public/ned/subtitulos/nps/nps.json` y música de fondo `Follow Me - The Soundlings.mp3`.
  - Libreto completo y textos de publicación en `guiones/ned/02-nps.md`.

## 2026-11-24
- Creación e implementación completa del proyecto **Grandes Marcas** (`03-grandes-marcas`) dentro de **NED**:
  - Soporte de variante magenta con footer amarillo (`FONDO_RADIAL_NED_MAGENTA`, `DecoracionUrbanaMemphis` y `PildoraNed` con `variante`, y `public/ned/material/footerNED-amarillo.png`) en `src/videos/ned/componentes/DisenoNed.tsx`.
  - Composición `NedGrandesMarcasReel` (`1080×1920`, 30 fps, `1200` frames / `40.00 s`) en `src/videos/ned/03-grandes-marcas/GrandesMarcasReel.tsx`, sincronizada con la voz de ElevenLabs (`ElevenLabs_2026-11-24T15_50_13_Mrchepe_pvc_s50_sim75_v4.mp3`), música de fondo `Follow Me - The Soundlings.mp3`, subtítulos por palabra en `public/ned/subtitulos/grandes-marcas/grandes-marcas.json` y animación de entrada + efecto de sonido individual para las 9 imágenes (`imagen1.jpeg`..`Imagen9.png`).
  - Libreto completo y textos de publicación en `guiones/ned/03-grandes-marcas.md`.

## 2026-12-01
- Integración de **HyperFrames** (`v0.9.107` en `devDependencies`) para crear videos HTML/CSS/GSAP deterministas junto a Remotion:
  - Creación del shim local `scripts/bin/ffprobe` que delega al binario incluido en `@remotion/compositor-darwin-x64` (`n7.1`) usando `HYPERFRAMES_FFPROBE_PATH` en los scripts `hf:*` de `package.json`.
  - Proyecto de prueba vertical de NED (`1080×1920`, 30 fps, 6 s) en `hyperframes/ned-prueba/` con los colores de marca (`#0E0C14`, `#C4227D`, `#FFE700`), tipografía `Nunito` y logos de NED.
  - Validación (`npm run hf:check`) y renderizado exitoso en `out/ned/hyperframes-prueba.mp4` (`h264`, `1080×1920`, `30 fps`, `6.0 s`, `589 KB`).
- Reorganización del espacio de trabajo en dos entornos principales independientes:
  - **Remotion (`remotion/`):** `remotion/src/proyectos/` (antes `src/videos/`), `remotion/public/`, `remotion/guiones/`, `remotion/out/`, `remotion/remotion.config.ts` y `remotion/tsconfig.json`, con scripts `remotion:dev`, `remotion:build`, `remotion:render` y `remotion:typecheck` en `package.json`.
  - **HyperFrames (`hyperframes/`):** `hyperframes/proyectos/ned-prueba/`, `hyperframes/guiones/` y `hyperframes/out/ned-prueba.mp4`, gestionados por el runner `scripts/hf.mjs` (`hf:list`, `hf:new`, `hf:preview`, `hf:check`, `hf:render`, `hf:doctor`).
- Creación e implementación del proyecto **Hagamos Cuentas** (`remotion/src/proyectos/ned/04-hagamoscuentas/`):
  - Composición `NedHagamosCuentasReel` (`1080×1920`, 30 fps, `1680` frames / `56.00 s`) con estética Soft Neubrutalism + Corporate Memphis (`theme.ts`, `NeubrutalCard.tsx`, `UrbanPresenter.tsx` con lip-sync automático por amplitud de audio y `Plus Jakarta Sans` via `@remotion/google-fonts`).
  - Audio placeholder silencioso de 56 s en `remotion/public/ned/audio/hagamoscuentas/voiceover.mp3` y guion completo en `remotion/guiones/ned/04-hagamoscuentas.md`.
- Creación de la versión equivalente en **HyperFrames** (`hyperframes/proyectos/hagamoscuentas/`, `64.00 s`, `1080×1920`) con GSAP, audio de ElevenLabs desde los `2.00 s`, efectos SFX (`pop.mp3`, `whoosh.mp3`), entrada direccional + barrido de brillo en tarjetas y `footerNED.png`, validada con `npm run hf:check -- hagamoscuentas`.

## 2026-12-08
- Creación del proyecto **Marketplace del Barrio** en **HyperFrames** (`hyperframes/proyectos/marketplace-del-barrio/`, `1080×1920`, `30 fps`, `36.50 s`):
  - Animación por capas y máscaras GSAP sobre las 7 ilustraciones (`assets/imagenes/1.jpeg`–`7.jpeg`): caída de píldora y pulso por comerciante, cuadrícula 2×2 con zoom-in secuencial, tap con doble onda expansiva magenta sobre el carrito, burbuja `¡Se lo tengo!`, factura con impacto/brillo en sello `FACTURA PAGADA`, cliente celebrando con 3 beneficios sincronizados (`+150 Puntos`, `Boleta Sorteo`, `Regalo Activo`) y cierre con enfoque en `MODO PRUEBA → PÚBLICO` y `nedleal`.
  - Locución por escena generada con `edge-tts` (`voz-1.mp3`–`voz-7.mp3`), música de fondo (`musica-fondo.mp3`), SFX (`pop.mp3`, `whoosh.mp3`), guion en `hyperframes/guiones/marketplace-del-barrio.md`, validado con `npm run hf:check -- marketplace-del-barrio` y renderizado en `hyperframes/out/marketplace-del-barrio.mp4`.
- Creación de la versión equivalente en **Remotion** (`remotion/src/proyectos/ned/06-marketplace-del-barrio/`):
  - Composición `NedMarketplaceDelBarrioReel` (`1080×1920`, `30 fps`, `1106` frames / `36.87 s`) registrada en `remotion/src/Root.tsx` bajo `<Folder name="NED">` con `<Track>` independientes (`Escenas`, `Transiciones`, `Locucion`, `SFX Pop`, `SFX Whoosh`, `Musica`), intro visual de `2.00 s` con logo circular NED superior (`logo-ned-circulo.png`), footer oficial integrado (`footer-ned.png`), eliminación de íconos en las tarjetas de las escenas 1 y 4, locución `marketplacedelbarrio.mp3` (`34.19 s`, *"lo agregan al carrito"*) iniciando a los `2.00 s`, subtítulos (`SubtitulosMarketplace.tsx`) y cabecera configurable (`etiquetaCabecera`).
  - Assets en `remotion/public/ned/material/marketplace-del-barrio/` y `remotion/public/ned/audio/marketplace-del-barrio/`, guion en `remotion/guiones/ned/06-marketplace-del-barrio.md` y render final en `remotion/out/ned/marketplace-del-barrio.mp4`.
