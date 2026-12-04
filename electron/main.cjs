// Aplicația de Windows: fereastră cu configuratorul, salvare fișiere, actualizări automate.
const { app, BrowserWindow, protocol, net, ipcMain, dialog, shell, Menu } = require("electron");
const path = require("path"), fs = require("fs"), { pathToFileURL } = require("url");

protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);
const DIST = path.join(__dirname, "..", "dist");
let win;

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
