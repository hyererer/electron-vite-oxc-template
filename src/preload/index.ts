import { contextBridge, ipcRenderer } from "electron";

export interface Api {
  ping: () => void;
}

// Custom APIs for renderer
const api: Api = {
  ping: () => ipcRenderer.send("ping"),
};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("api", api);
  } catch (error) {
    console.error(error);
  }
} else {
  window.api = api;
}
