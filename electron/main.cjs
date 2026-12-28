// Aplicația de Windows: fereastră cu configuratorul, salvare fișiere, actualizări automate.
const { app, BrowserWindow, protocol, net, ipcMain, dialog, shell, Menu } = require("electron");
const path = require("path"), fs = require("fs"), { pathToFileURL } = require("url");

protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);
const DIST = path.join(__dirname, "..", "dist");
let win;

// Logarea cu Google pe Windows: se deschide browserul, Google trimite răspunsul la un port local (127.0.0.1),
// codul se schimbă pe un id_token pe care aplicația îl dă la Firebase. Clientul OAuth „Desktop” vine din
// electron/google-oauth.json, scris la build din secretul GitHub (nu stă în repo).
const http = require("http"), crypto = require("crypto");
function googleSignIn() {
  let cfg; try { cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "google-oauth.json"), "utf8")); } catch (e) { return Promise.reject(new Error("Logarea cu Google nu e configurată în această versiune pentru Windows.")); }
  const b64 = b => b.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const verifier = b64(crypto.randomBytes(48)), state = b64(crypto.randomBytes(16)), challenge = b64(crypto.createHash("sha256").update(verifier).digest());
  return new Promise((resolve, reject) => {
    let done = false;
    const end = (err, tok) => { if (done) return; done = true; clearTimeout(t); srv.close(); err ? reject(err) : resolve(tok); if (win) { if (win.isMinimized()) win.restore(); win.focus(); } };
    const page = (res, ok, txt) => { res.writeHead(ok ? 200 : 400, { "Content-Type": "text/html; charset=utf-8" }); res.end(`<!DOCTYPE html><meta charset="utf-8"><title>METCON STEEL GROUP</title><body style="font:18px sans-serif;background:#1d2124;color:#eee;display:flex;align-items:center;justify-content:center;height:90vh"><div>${txt}</div></body>`); };
    const srv = http.createServer(async (req, res) => {
      const u = new URL(req.url, "http://127.0.0.1"); if (u.pathname !== "/") { res.writeHead(404); return res.end(); }
      if (u.searchParams.get("state") !== state) { page(res, false, "Cerere necunoscută."); return; }
      const code = u.searchParams.get("code");
      if (!code) { page(res, false, "Logarea a fost anulată. Poți închide această fereastră."); return end(new Error("Logarea cu Google a fost anulată.")); }
      try {
        const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ code, client_id: cfg.client_id, client_secret: cfg.client_secret, redirect_uri: redirect, code_verifier: verifier, grant_type: "authorization_code" }) });
        const j = await r.json(); if (!j.id_token) throw new Error(j.error_description || j.error || "Google nu a trimis datele contului.");
        page(res, true, "Te-ai conectat. Te poți întoarce în aplicația METCON."); end(null, j.id_token);
      } catch (e) { page(res, false, "Logarea nu a reușit: " + String(e.message).replace(/</g, "&lt;")); end(e); }
    });
    let redirect = "";
    const t = setTimeout(() => end(new Error("Timpul pentru logare a expirat. Încearcă din nou.")), 5 * 60 * 1000);
    srv.on("error", e => end(e));
    srv.listen(0, "127.0.0.1", () => {
      redirect = "http://127.0.0.1:" + srv.address().port + "/";
      const q = new URLSearchParams({ client_id: cfg.client_id, redirect_uri: redirect, response_type: "code", scope: "openid email profile", code_challenge: challenge, code_challenge_method: "S256", state, prompt: "select_account" });
      shell.openExternal("https://accounts.google.com/o/oauth2/v2/auth?" + q);
    });
  });
}

function create() {
  win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 900, minHeight: 600, backgroundColor: "#1d2124",
    title: "Configurator garduri – METCON STEEL GROUP", icon: path.join(__dirname, "..", "build", "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.cjs"), contextIsolation: true, nodeIntegration: false, spellcheck: false },
  });
  Menu.setApplicationMenu(null);
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
  win.loadURL("app://metcon/index.html#proiecte");
}

app.whenReady().then(() => {
  protocol.handle("app", req => {
    const u = new URL(req.url); let p = decodeURIComponent(u.pathname); if (p === "/" || !p) p = "/index.html";
    const f = path.normalize(path.join(DIST, p));
    if (!f.startsWith(DIST)) return new Response("not found", { status: 404 });
    return net.fetch(pathToFileURL(f).toString());
  });
  ipcMain.handle("save-file", async (_e, name, bytes) => {
    const r = await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath("documents"), name) });
    if (r.canceled || !r.filePath) return null;
    fs.writeFileSync(r.filePath, Buffer.from(bytes)); shell.showItemInFolder(r.filePath); return path.basename(r.filePath);
  });
  ipcMain.handle("app-version", () => app.getVersion());
  ipcMain.handle("google-signin", () => googleSignIn());
  create();
  // actualizări automate din GitHub Releases (doar în aplicația instalată)
  let manual = false;
  ipcMain.handle("check-update", () => { manual = true; if (updater) updater.checkForUpdates().catch(e => dialog.showMessageBox(win, { message: "Nu pot verifica actualizările: " + e.message })); else dialog.showMessageBox(win, { message: "Verificarea actualizărilor merge doar în aplicația instalată." }); });
  let updater = null;
  if (app.isPackaged) {
    try {
      updater = require("electron-updater").autoUpdater; updater.autoDownload = false;
      updater.on("update-available", async info => {
        const r = await dialog.showMessageBox(win, { type: "info", buttons: ["Actualizează acum", "Mai târziu"], defaultId: 0, title: "Actualizare disponibilă", message: `Versiunea ${info.version} e disponibilă (ai ${app.getVersion()}).`, detail: "Se descarcă în fundal; după aceea aplicația repornește singură." });
        if (r.response === 0) updater.downloadUpdate();
      });
      updater.on("update-not-available", () => { if (manual) dialog.showMessageBox(win, { message: `Ai ultima versiune (${app.getVersion()}).` }); manual = false; });
      updater.on("download-progress", p => win && win.setProgressBar(p.percent / 100));
      updater.on("update-downloaded", () => { win && win.setProgressBar(-1); updater.quitAndInstall(true, true); });
      updater.on("error", e => { if (manual) dialog.showMessageBox(win, { message: "Actualizarea nu a reușit: " + (e && e.message) }); manual = false; });
      setTimeout(() => updater.checkForUpdates().catch(() => {}), 3000);
    } catch (e) {}
  }
});
app.on("window-all-closed", () => app.quit());
