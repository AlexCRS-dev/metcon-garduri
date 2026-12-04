import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import { initPlatform } from "./platform.js";
import { initSync } from "./sync.js";

initPlatform();
const start = () => initSync();
if (window.MC_APP) start(); else window.addEventListener("mc-app-ready", start, { once: true });
