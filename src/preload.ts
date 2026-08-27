import { contextBridge, ipcRenderer } from 'electron';

type Note = {
  id: string;
  title: string;
  category: string;
  body: string;
  updatedAt: string;
};

contextBridge.exposeInMainWorld('notesApi', {
  list: (): Promise<Note[]> => ipcRenderer.invoke('notes:list'),
  saveAll: (notes: Note[]): Promise<{ success: boolean }> => ipcRenderer.invoke('notes:saveAll', notes)
});

declare global {
  interface Window {
    notesApi: {
      list: () => Promise<Note[]>;
      saveAll: (notes: Note[]) => Promise<{ success: boolean }>;
    };
  }
}
