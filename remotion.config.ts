import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Calidad alta de salida
Config.setCodec("h264");
Config.setCrf(16);
// Node muy nuevo no detecta el headless shell descargado → usar Chromium del sistema.
Config.setBrowserExecutable("/usr/bin/chromium");
