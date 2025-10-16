import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { addItem, listItems } from './db.js';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  const isDev = !app.isPackaged && !!process.env.ELECTRON_START_URL;
  if (isDev) {
    mainWindow.loadURL(process.env.ELECTRON_START_URL!);
    mainWindow.webContents.openDevTools();
  } else {
    const indexHtml = path.join(process.resourcesPath, 'browser', 'index.html');
    mainWindow.loadFile(indexHtml);
  }
}

app.on('ready', () => {
  createWindow();
  ipcMain.handle('items:list', () => listItems());
  ipcMain.handle('items:add', (_event, name: string) => addItem(name));
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});