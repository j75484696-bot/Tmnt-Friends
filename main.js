const { app, BrowserWindow, screen, ipcMain, globalShortcut } = require('electron');
const path = require('path');

let win;

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  win = new BrowserWindow({
    width: width,
    height: 160,             // thin strip at the bottom
    x: 0,
    y: height - 160,         // pinned to bottom of screen
    transparent: true,       // fully transparent background
    frame: false,            // no window chrome / title bar
    alwaysOnTop: true,       // floats above all other windows
    skipTaskbar: true,       // hidden from taskbar
    resizable: false,
    hasShadow: false,
    focusable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  // Stay on top even over fullscreen apps (level: 'screen-saver' is highest)
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });

  win.loadFile('renderer.html');

  // Keep window pinned to bottom if screen resizes
  screen.on('display-metrics-changed', () => {
    const { width: w, height: h } = screen.getPrimaryDisplay().workAreaSize;
    win.setBounds({ x: 0, y: h - 160, width: w, height: 160 });
  });

  // Allow clicking through transparent areas
  win.setIgnoreMouseEvents(false);
}

// IPC: renderer can ask main to ignore mouse on transparent parts
ipcMain.on('set-ignore-mouse', (_, ignore) => {
  if (win) win.setIgnoreMouseEvents(ignore, { forward: true });
});

ipcMain.on('quit', () => {
  app.quit();
});

app.whenReady().then(() => {
  createWindow();

  // Global hotkey — works even when another app is focused
  globalShortcut.register('CommandOrControl+Space', () => {
    if (win) win.webContents.send('toggle-turtles');
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
