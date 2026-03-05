const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  exportQR: (data) => ipcRenderer.invoke('export-qr', data),
  saveFile: (data) => ipcRenderer.invoke('save-file', data),
  openFile: () => ipcRenderer.invoke('open-file'),
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  onQRGenerated: (callback) => ipcRenderer.on('qr-generated', callback),
});
