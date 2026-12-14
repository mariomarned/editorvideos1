import React from "react";
import { Composition, Folder } from "remotion";
import { MARCA_NED } from "./marcas/ned";
import { Escena3DEjemplo } from "./composiciones/Escena3DEjemplo";
import { ShortEjemplo } from "./composiciones/ShortEjemplo";
import { VideoEjemplo } from "./composiciones/VideoEjemplo";
import { NedZencilloReel } from "./proyectos/ned/01-ned-zencillo/NedZencilloReel";
import { NpsReel } from "./proyectos/ned/02-nps/NpsReel";
import { GrandesMarcasReel } from "./proyectos/ned/03-grandes-marcas/GrandesMarcasReel";
import { HagamosCuentasReel } from "./proyectos/ned/04-hagamoscuentas/HagamosCuentasReel";
import { SimpleComoIaReel } from "./proyectos/ned/05-simple-como-ia/SimpleComoIaReel";
import { MarketplaceDelBarrioReel } from "./proyectos/ned/06-marketplace-del-barrio/MarketplaceDelBarrioReel";
import { EfectoredReel } from "./proyectos/ned/07-efectored/EfectoredReel";
import { NedReel30s } from "./proyectos/ned/08-tresenuno/NedReel30s";
import { REEL_CONFIG } from "./proyectos/ned/08-tresenuno/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="NED">
        <Composition
          id="NedZencilloReel"
          component={NedZencilloReel}
          durationInFrames={1535}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.vertical.width}
          height={MARCA_NED.video.vertical.height}
        />
        <Composition
          id="NedNpsReel"
          component={NpsReel}
          durationInFrames={1218}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.vertical.width}
          height={MARCA_NED.video.vertical.height}
          defaultProps={{
            tituloGancho: "NED tiene",
            llamadoAccion: "NED ES GRATUITA",
          }}
        />
        <Composition
          id="NedGrandesMarcasReel"
          component={GrandesMarcasReel}
          durationInFrames={1200}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.vertical.width}
          height={MARCA_NED.video.vertical.height}
          defaultProps={{
            tituloGancho: "grandes marcas",
            llamadoAccion: "DESCARGA LA APP",
          }}
        />
        <Composition
          id="NedHagamosCuentasReel"
          component={HagamosCuentasReel}
          durationInFrames={1920}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.vertical.width}
          height={MARCA_NED.video.vertical.height}
        />
        <Composition
          id="NedSimpleComoIaReel"
          component={SimpleComoIaReel}
          durationInFrames={830}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.vertical.width}
          height={MARCA_NED.video.vertical.height}
        />
        <Composition
          id="NedMarketplaceDelBarrioReel"
          component={MarketplaceDelBarrioReel}
          durationInFrames={1106}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.vertical.width}
          height={MARCA_NED.video.vertical.height}
          defaultProps={{
            etiquetaCabecera: "SIN COSTO",
          }}
        />
        <Composition
          id="NedEfectoredReel"
          component={EfectoredReel}
          durationInFrames={1044}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            etiquetaCabecera: "EFECTO DE RED",
            mostrarSubtitulos: true,
          }}
        />
        <Composition
          id="NedReel30s"
          component={NedReel30s}
          durationInFrames={REEL_CONFIG.durationInFrames}
          fps={REEL_CONFIG.fps}
          width={REEL_CONFIG.width}
          height={REEL_CONFIG.height}
        />
      </Folder>

      <Folder name="Plantillas">
        <Composition
          id="ShortEjemplo"
          component={ShortEjemplo}
          durationInFrames={180}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.vertical.width}
          height={MARCA_NED.video.vertical.height}
        />
        <Composition
          id="VideoEjemplo"
          component={VideoEjemplo}
          durationInFrames={270}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.horizontal.width}
          height={MARCA_NED.video.horizontal.height}
        />
        <Composition
          id="CuadradoEjemplo"
          component={VideoEjemplo}
          durationInFrames={270}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.cuadrado.width}
          height={MARCA_NED.video.cuadrado.height}
        />
        <Composition
          id="Escena3DEjemplo"
          component={Escena3DEjemplo}
          durationInFrames={180}
          fps={MARCA_NED.video.fps}
          width={MARCA_NED.video.horizontal.width}
          height={MARCA_NED.video.horizontal.height}
        />
      </Folder>
    </>
  );
};
