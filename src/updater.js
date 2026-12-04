// Actualizări: verifică la pornire ultima versiune publicată pe GitHub.
// Android: actualizare rapidă a conținutului aplicației (fără Play Store), sau instalare completă când s-au schimbat părțile native.
// Windows: se ocupă electron-updater (în electron/main.cjs).
import { Capacitor } from "@capacitor/core";
const REPO = "AlexCRS-dev/metcon-garduri";
export const APP_VERSION = __APP_VERSION__, NATIVE_VERSION = __NATIVE_VERSION__;
const newer = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
const $ = id => document.getElementById(id);

function ask(html, buttons) {
  return new Promise(res => {
    const d = $("dlg"), b = $("dlgBody");
    b.innerHTML = html + `<div class="bar">${buttons.map((t, i) => `<button class="${i ? "" : "pri"}" data-upd="${i}">${t}</button>`).join("")}</div>`;
    b.querySelectorAll("[data-upd]").forEach(x => x.onclick = () => { d.close(); res(+x.dataset.upd); });
    if (!d.open) d.showModal();
  });
}

export async function initUpdater() {
  if (!Capacitor.isNativePlatform()) return;
  const { CapacitorUpdater } = await import("@capgo/capacitor-updater");
  try { await CapacitorUpdater.notifyAppReady(); } catch (e) {}
  setTimeout(() => check(CapacitorUpdater), 4000);
}

async function check(CU, manual) {
  let rel;
  try { rel = await (await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { cache: "no-store" })).json(); } catch (e) { return; }
  if (!rel || !rel.tag_name) return;
  const v = rel.tag_name.replace(/^v/, ""), nat = +((rel.body || "").match(/native:\s*(\d+)/) || [])[1] || 1;
  if (!newer(v, APP_VERSION)) { if (manual) window.MC_APP && window.MC_APP.toast("Ai ultima versiune (" + APP_VERSION + ")"); return; }
  const asset = n => (rel.assets || []).find(a => a.name === n);
  if (nat > NATIVE_VERSION) {
    const apk = asset(`Garduri-METCON-v${v}.apk`);
    const r = await ask(`<h3>Versiune nouă: ${v}</h3><p>Versiunea aceasta are nevoie de o instalare completă. Descarcă fișierul, apoi apasă pe el ca să-l instalezi peste aplicația existentă. Datele rămân.</p>`, ["Descarcă versiunea nouă", "Mai târziu"]);
    if (r === 0 && apk) window.open(apk.browser_download_url, "_system");
    return;
  }
  const zip = asset(`web-${v}.zip`); if (!zip) return;
  const r = await ask(`<h3>Actualizare disponibilă</h3><p>Versiunea <b>${v}</b> e gata (ai ${APP_VERSION}). Durează câteva secunde și aplicația repornește singură.</p>${rel.body ? `<p class="note">${String(rel.body).replace(/native:\s*\d+/, "").replace(/[<>&]/g, "").slice(0, 400)}</p>` : ""}`, ["Actualizează acum", "Mai târziu"]);
  if (r !== 0) return;
  window.MC_APP && window.MC_APP.toast("Se descarcă actualizarea…");
  try { const b = await CU.download({ url: zip.browser_download_url, version: v }); await CU.set(b); }
  catch (e) { window.MC_APP && window.MC_APP.toast("Actualizarea nu a reușit: " + (e.message || e)); }
}
export const checkNow = async () => { if (!Capacitor.isNativePlatform()) return; const { CapacitorUpdater } = await import("@capgo/capacitor-updater"); check(CapacitorUpdater, true); };
