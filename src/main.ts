import { app, BrowserWindow, ipcMain } from 'electron';
import * as fs from 'fs';
import * as path from 'path';

type Note = {
  id: string;
  title: string;
  category: string;
  body: string;
  updatedAt: string;
};

const defaultNotes: Note[] = [
  {
    id: 'seed-1',
    title: 'Accessibility review follow-up',
    category: 'Accessibility',
    body: 'Confirm heading hierarchy and keyboard navigation behavior on the benefits detail page.',
    updatedAt: new Date().toISOString()
  }
];

function getNotesFilePath(): string {
  return path.join(app.getPath('userData'), 'notes.json');
}

function ensureNotesFile(): void {
  const filePath = getNotesFilePath();
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultNotes, null, 2), 'utf-8');
  }
}

function readNotes(): Note[] {
  ensureNotesFile();
  const filePath = getNotesFilePath();
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as Note[];
}

function writeNotes(notes: Note[]): void {
  const filePath = getNotesFilePath();
  fs.writeFileSync(filePath, JSON.stringify(notes, null, 2), 'utf-8');
}

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1100,
    height: 760,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  ensureNotesFile();

  ipcMain.handle('notes:list', async () => {
    return readNotes();
  });

  ipcMain.handle('notes:saveAll', async (_event, notes: Note[]) => {
    writeNotes(notes);
    return { success: true };
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
