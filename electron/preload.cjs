const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("MC_ELECTRON", {
  saveFile: (name, bytes) => ipcRenderer.invoke("save-file", name, bytes),
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("check-update"),
  googleSignIn: () => ipcRenderer.invoke("google-signin"),
});
