const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('logcatAPI', {
  start: () => ipcRenderer.send('start-logcat'),
  stop: () => ipcRenderer.send('stop-logcat'),
  onLog: (callback) => ipcRenderer.on('log-data', (event, data) => callback(data)),
});
