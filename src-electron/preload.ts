import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  items: {
    list: () => ipcRenderer.invoke('items:list') as Promise<Array<{ id: number; name: string; createdAt: string }>>, 
    add: (name: string) => ipcRenderer.invoke('items:add', name) as Promise<{ id: number; name: string; createdAt: string }>,
  },
});