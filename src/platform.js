// Salvare fișiere pe Windows (Electron) și Android (Capacitor).
import { Capacitor } from "@capacitor/core";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

const toB64 = async data => {
  const blob = data instanceof Blob ? data : new Blob([data]);
  const buf = new Uint8Array(await blob.arrayBuffer());
  let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return btoa(s);
};

export function initPlatform() {
  if (Capacitor.isNativePlatform()) {
    window.MC_NATIVE = "android";
    document.documentElement.classList.add("native-android");
    window.MC_PLATFORM = {
      async save(name, data) {
        const r = await Filesystem.writeFile({ path: name, data: await toB64(data), directory: Directory.Cache });
        await Share.share({ title: name, files: [r.uri], dialogTitle: "Trimite sau salvează " + name });
      },
    };
  } else if (window.MC_ELECTRON) {
    window.MC_NATIVE = "windows";
    window.MC_PLATFORM = {
      async save(name, data) {
        const blob = data instanceof Blob ? data : new Blob([data]);
        const ok = await window.MC_ELECTRON.saveFile(name, new Uint8Array(await blob.arrayBuffer()));
        if (ok && window.MC_APP) window.MC_APP.toast("Salvat: " + ok);
      },
    };
  }
}
