#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const HF_BIN = path.join(ROOT, "node_modules", ".bin", "hyperframes");
const FFPROBE_SHIM = path.join(ROOT, "scripts", "bin", "ffprobe");
const PROYECTOS_DIR = path.join(ROOT, "hyperframes", "proyectos");
const OUT_DIR = path.join(ROOT, "hyperframes", "out");
const DEFAULT_PROJECT = "ned-prueba";

function runHyperframes(args) {
  if (!fs.existsSync(HF_BIN)) {
    console.error(`No se encontró el binario local de HyperFrames en ${HF_BIN}. Ejecuta: npm install`);
    process.exit(1);
  }
  const env = {
    ...process.env,
    HYPERFRAMES_FFPROBE_PATH: FFPROBE_SHIM,
  };
  const result = spawnSync(HF_BIN, args, {
    cwd: ROOT,
    env,
    stdio: "inherit",
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  process.exit(result.status ?? 0);
}

function validateProjectName(name) {
  if (!name || name.startsWith("-")) {
    console.error("Debes indicar un nombre de proyecto válido (ej: npm run hf:new -- mi-video).");
    process.exit(1);
  }
  if (!/^[a-zA-Z0-9._-]+$/.test(name) || name === "." || name === "..") {
    console.error(`Nombre de proyecto inválido: "${name}". Usa solo letras, números, guiones, puntos o guión bajo.`);
    process.exit(1);
  }
}

function parseProjectAndArgs(rest) {
  if (rest.length === 0 || rest[0].startsWith("-")) {
    return { project: DEFAULT_PROJECT, extraArgs: rest };
  }
  return { project: rest[0], extraArgs: rest.slice(1) };
}

function listProjects() {
  if (!fs.existsSync(PROYECTOS_DIR)) {
    console.log("No existe hyperframes/proyectos/");
    return;
  }
  const entries = fs
    .readdirSync(PROYECTOS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort();

  if (entries.length === 0) {
    console.log("No hay proyectos en hyperframes/proyectos/. Crea uno con: npm run hf:new -- <nombre>");
    return;
  }

  console.log("Proyectos HyperFrames en hyperframes/proyectos/:");
  for (const name of entries) {
    console.log(`  - ${name}`);
  }
}

const [command, ...rest] = process.argv.slice(2);

switch (command) {
  case "list":
    listProjects();
    break;

  case "doctor":
    runHyperframes(["doctor", ...rest]);
    break;

  case "new": {
    const [name, ...extraArgs] = rest;
    validateProjectName(name);
    const targetDir = path.join("hyperframes", "proyectos", name);
    if (fs.existsSync(path.join(ROOT, targetDir))) {
      console.error(`El proyecto ya existe: ${targetDir}`);
      process.exit(1);
    }
    const hasResolution = extraArgs.some((arg) => arg === "--resolution" || arg.startsWith("--resolution="));
    const initArgs = ["init", targetDir, "--non-interactive", "--skip-skills"];
    if (!hasResolution) {
      initArgs.push("--resolution", "portrait");
    }
    runHyperframes([...initArgs, ...extraArgs]);
    break;
  }

  case "preview": {
    const { project, extraArgs } = parseProjectAndArgs(rest);
    validateProjectName(project);
    const projectDir = path.join("hyperframes", "proyectos", project);
    if (!fs.existsSync(path.join(ROOT, projectDir))) {
      console.error(`No existe el proyecto: ${projectDir}`);
      process.exit(1);
    }
    runHyperframes(["preview", projectDir, ...extraArgs]);
    break;
  }

  case "check": {
    const { project, extraArgs } = parseProjectAndArgs(rest);
    validateProjectName(project);
    const projectDir = path.join("hyperframes", "proyectos", project);
    if (!fs.existsSync(path.join(ROOT, projectDir))) {
      console.error(`No existe el proyecto: ${projectDir}`);
      process.exit(1);
    }
    runHyperframes(["check", projectDir, ...extraArgs]);
    break;
  }

  case "render": {
    const { project, extraArgs } = parseProjectAndArgs(rest);
    validateProjectName(project);
    const projectDir = path.join("hyperframes", "proyectos", project);
    if (!fs.existsSync(path.join(ROOT, projectDir))) {
      console.error(`No existe el proyecto: ${projectDir}`);
      process.exit(1);
    }
    fs.mkdirSync(OUT_DIR, { recursive: true });
    const hasOutput = extraArgs.some((arg) => arg === "-o" || arg === "--output" || arg.startsWith("--output="));
    const renderArgs = ["render", projectDir];
    if (!hasOutput) {
      renderArgs.push("-o", path.join("hyperframes", "out", `${project}.mp4`));
    }
    runHyperframes([...renderArgs, ...extraArgs]);
    break;
  }

  default:
    console.log("Uso: node scripts/hf.mjs <list|doctor|new|preview|check|render> [proyecto] [opciones]");
    process.exit(command ? 1 : 0);
}
