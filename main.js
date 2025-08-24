const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { spawn, exec } = require('child_process');
const os = require('os');

let adbPath = null;
let logcatProcess = null;

// Función para detectar la ruta de adb
function findAdbPath() {
  return new Promise((resolve, reject) => {
    // Primero intentar con 'which adb' en sistemas Unix
    exec('which adb', (error, stdout, stderr) => {
      if (!error && stdout.trim()) {
        resolve(stdout.trim());
        return;
      }
      
      // Si no funciona, intentar rutas comunes
      const commonPaths = [
        path.join(os.homedir(), 'Library/Android/sdk/platform-tools/adb'),
        path.join(os.homedir(), 'Android/Sdk/platform-tools/adb'),
        '/usr/local/bin/adb',
        '/opt/android-sdk/platform-tools/adb'
      ];
      
      // Verificar cada ruta común
      const { access, constants } = require('fs');
      let found = false;
      
      for (const adbCandidate of commonPaths) {
        try {
          access(adbCandidate, constants.F_OK, (err) => {
            if (!err && !found) {
              found = true;
              resolve(adbCandidate);
            }
          });
        } catch (e) {
          continue;
        }
      }
      
      // Si no se encuentra en ninguna ruta común
      setTimeout(() => {
        if (!found) {
          reject(new Error('adb no encontrado en el sistema'));
        }
      }, 1000);
    });
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  win.loadFile('index.html');

  ipcMain.on('start-logcat', async (event) => {
    try {
      // Detectar la ruta de adb si no se ha hecho antes
      if (!adbPath) {
        try {
          adbPath = await findAdbPath();
          event.sender.send('log-data', `[INFO] adb encontrado en: ${adbPath}\n`);
        } catch (error) {
          event.sender.send('log-data', `[ERROR] ${error.message}\n`);
          event.sender.send('log-data', '[ERROR] Por favor instala Android SDK y asegúrate de que adb esté en el PATH\n');
          event.sender.send('log-data', '[ERROR] O instala Android Studio que incluye las herramientas necesarias\n');
          return;
        }
      }

      // Verificar que hay dispositivos conectados
      const checkDevices = spawn(adbPath, ['devices']);
      let devicesOutput = '';
      
      checkDevices.stdout.on('data', (data) => {
        devicesOutput += data.toString();
      });
      
      checkDevices.on('close', (code) => {
        if (code !== 0) {
          event.sender.send('log-data', '[ERROR] No se pudo verificar dispositivos Android\n');
          return;
        }
        
        const lines = devicesOutput.split('\n').filter(line => line.trim() && !line.includes('List of devices'));
        const connectedDevices = lines.filter(line => line.includes('device') && !line.includes('offline'));
        
        if (connectedDevices.length === 0) {
          event.sender.send('log-data', '[WARNING] No hay dispositivos Android conectados\n');
          event.sender.send('log-data', '[INFO] Conecta un dispositivo Android con depuración USB habilitada\n');
          return;
        }
        
        event.sender.send('log-data', `[INFO] Dispositivos conectados: ${connectedDevices.length}\n`);
        
        // Detener logcat anterior si existe
        if (logcatProcess) {
          logcatProcess.kill();
          logcatProcess = null;
        }

        // Iniciar logcat
        logcatProcess = spawn(adbPath, ['logcat']);

        logcatProcess.stdout.on('data', (data) => {
          event.sender.send('log-data', data.toString());
        });

        logcatProcess.stderr.on('data', (data) => {
          event.sender.send('log-data', '[stderr] ' + data.toString());
        });

        logcatProcess.on('close', (code) => {
          event.sender.send('log-data', `[logcat exited with code ${code}]\n`);
          logcatProcess = null;
        });

        logcatProcess.on('error', (error) => {
          event.sender.send('log-data', `[ERROR] Error ejecutando logcat: ${error.message}\n`);
          logcatProcess = null;
        });
      });
      
    } catch (error) {
      event.sender.send('log-data', `[ERROR] Error inesperado: ${error.message}\n`);
    }
  });

  // Manejar el evento para detener logcat
  ipcMain.on('stop-logcat', (event) => {
    if (logcatProcess) {
      logcatProcess.kill();
      logcatProcess = null;
      event.sender.send('log-data', '[INFO] Logcat detenido\n');
    } else {
      event.sender.send('log-data', '[INFO] No hay proceso logcat ejecutándose\n');
    }
  });
}

app.whenReady().then(createWindow);
