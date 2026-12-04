import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import { initPlatform } from "./platform.js";
import { initSync } from "./sync.js";
import { initUpdater, checkNow, APP_VERSION } from "./updater.js";
window.MC_VERSION = APP_VERSION; window.MC_CHECK_UPDATE = checkNow;

initPlatform();
initUpdater();
const start = () => initSync();
if (window.MC_APP) start(); else window.addEventListener("mc-app-ready", start, { once: true });
