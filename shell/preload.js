'use strict';
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('lt',{
  readAppFile:p=>ipcRenderer.invoke('lt:readAppFile',p),
  info:()=>ipcRenderer.invoke('lt:info'),
  restart:()=>ipcRenderer.invoke('lt:restart'),
  checkUpdate:()=>ipcRenderer.invoke('lt:checkUpdate'),
  reload:()=>ipcRenderer.invoke('lt:reload'),
  openExternal:u=>ipcRenderer.invoke('lt:openExternal',u),
  chooseFolder:()=>ipcRenderer.invoke('lt:chooseFolder'),
  openPath:p=>ipcRenderer.invoke('lt:openPath',p),
  kittDownload:o=>ipcRenderer.invoke('lt:kittDownload',o),
  onUpdate:cb=>ipcRenderer.on('lt:update',(_,i)=>cb(i))
});
