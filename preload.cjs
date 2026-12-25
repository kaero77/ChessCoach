const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("chesscoachApp", {
  version: () => ipcRenderer.invoke("updates:version"),
  getUpdateFeed: () => ipcRenderer.invoke("updates:feed:get"),
  setUpdateFeed: url => ipcRenderer.invoke("updates:feed:set", url),
  checkForUpdates: () => ipcRenderer.invoke("updates:check"),
  downloadUpdate: () => ipcRenderer.invoke("updates:download"),
  installUpdate: () => ipcRenderer.invoke("updates:install"),
  onUpdateStatus: callback => {
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on("updates:status", listener);
    return () => ipcRenderer.removeListener("updates:status", listener);
  },
});
