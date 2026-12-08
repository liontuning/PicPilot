'use strict';
/* PicPilot – Desktop-Hülle (Windows + Mac)
 * Die Oberfläche (Ordner app/) wird beim Start von GitHub nachgeladen, wenn es eine
 * neuere Version gibt. So kommen Updates ohne Neuinstallation an.
 */
const {app,BrowserWindow,ipcMain,dialog,shell,webContents,net}=require('electron');
const path=require('path'),fs=require('fs');

const REPO='liontuning/PicPilot', BRANCH='main';
const RAW=`https://raw.githubusercontent.com/${REPO}/${BRANCH}/app/`;
const BUNDLED=path.join(__dirname,'..','app');
const UD=()=>app.getPath('userData');
const CFG=()=>path.join(UD(),'einstellungen.json');
const CACHE=()=>path.join(UD(),'app-update');

function cfg(){try{return JSON.parse(fs.readFileSync(CFG(),'utf8'))}catch(_){return {}}}
function setCfg(k,v){const c=cfg();c[k]=v;fs.mkdirSync(UD(),{recursive:true});fs.writeFileSync(CFG(),JSON.stringify(c,null,1))}
function ver(dir){try{return JSON.parse(fs.readFileSync(path.join(dir,'version.json'),'utf8')).version}catch(_){return '0'}}
function cmp(a,b){const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)-(y[i]||0)}return 0}
/* Aktiver App-Ordner: Update-Cache, wenn neuer als die mitgelieferte Version */
function appDir(){return cmp(ver(CACHE()),ver(BUNDLED))>0?CACHE():BUNDLED}

async function fetchText(u){const r=await net.fetch(u+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error(r.status+' '+u);return Buffer.from(await r.arrayBuffer())}
let loadedVer='0', busy=null;
/* Prüft GitHub auf eine neuere Oberfläche und lädt sie in den Cache.
   Ergebnis: {status:'neu'|'aktuell'|'fehler', version, notes} */
function checkUpdate(win){
  if(busy)return busy;
  busy=(async()=>{
    try{
      const remote=JSON.parse((await fetchText(RAW+'version.json')).toString('utf8'));
      if(cmp(remote.version,ver(appDir()))>0){
        const tmp=CACHE()+'-neu';fs.rmSync(tmp,{recursive:true,force:true});
        for(const f of remote.files.concat('version.json')){
          const buf=await fetchText(RAW+f);const p=path.join(tmp,f);
          fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,buf);
        }
        fs.rmSync(CACHE(),{recursive:true,force:true});fs.renameSync(tmp,CACHE());
      }
      const now=ver(appDir());
      if(cmp(now,loadedVer)>0){
        const info={status:'neu',version:now,notes:remote.notes||''};
        if(win&&!win.isDestroyed())win.webContents.send('lt:update',info);
        return info;
      }
      return {status:'aktuell',version:loadedVer};
    }catch(e){console.log('Update-Prüfung:',e.message);return {status:'fehler',version:loadedVer,msg:e.message}}
    finally{busy=null}
  })();
  return busy;
}
function loadUi(){loadedVer=ver(appDir());win.loadFile(path.join(appDir(),'index.html'))}

let win;
function create(){
  win=new BrowserWindow({width:1500,height:950,title:'PicPilot',backgroundColor:'#f3f3f1',
    webPreferences:{preload:path.join(__dirname,'preload.js'),webviewTag:true,contextIsolation:true,sandbox:false}});
  win.setMenuBarVisibility(false);
  loadUi();
  win.webContents.setWindowOpenHandler(({url})=>{if(/^https?:/.test(url))shell.openExternal(url);return {action:'deny'}});
  win.webContents.on('will-attach-webview',(e,wp,params)=>{delete wp.preload;wp.nodeIntegration=false;wp.contextIsolation=true;
    if(!/^https:\/\/([a-z0-9-]+\.)*carpartstuning\.(de|com)\//.test(params.src||'https://carpartstuning.de/'))e.preventDefault()});
  /* Update-Prüfung: beim Start, alle 15 Min. und beim Zurückkehren ins Fenster (höchstens alle 5 Min.) */
  let lastCheck=0;const tick=()=>{lastCheck=Date.now();checkUpdate(win)};
  win.webContents.once('did-finish-load',tick);
  setInterval(tick,15*60*1000);
  win.on('focus',()=>{if(Date.now()-lastCheck>5*60*1000)tick()});
}
app.on('web-contents-created',(_,wc)=>{if(wc.getType()==='webview')wc.setWindowOpenHandler(({url})=>{wc.loadURL(url);return {action:'deny'}})});

ipcMain.handle('lt:readAppFile',(_,rel)=>{
  const base=appDir(),p=path.resolve(base,rel);
  if(!p.startsWith(path.resolve(base)+path.sep))throw new Error('Ungültiger Pfad');
  return fs.readFileSync(p,'utf8');
});
ipcMain.handle('lt:info',()=>({version:ver(appDir()),shell:app.getVersion(),folder:cfg().kittDir||null}));
ipcMain.handle('lt:restart',()=>{app.relaunch();app.exit(0)});
ipcMain.handle('lt:checkUpdate',()=>checkUpdate(win));
ipcMain.handle('lt:reload',()=>{loadUi()});
ipcMain.handle('lt:openExternal',(_,u)=>{if(/^https?:\/\//.test(u))shell.openExternal(u)});
ipcMain.handle('lt:chooseFolder',async()=>chooseFolder());
ipcMain.handle('lt:openPath',async(_,p)=>{
  const base=cfg().kittDir;if(!base||!p)return {msg:'Kein Ordner bekannt.'};
  const r=path.resolve(p);if(r!==path.resolve(base)&&!r.startsWith(path.resolve(base)+path.sep))return {msg:'Ordner liegt nicht im KITT-Bilder-Ordner.'};
  if(!fs.existsSync(r))return {msg:'Ordner nicht gefunden – wurde er verschoben?'};
  const e=await shell.openPath(r);return e?{msg:e}:{};
});
async function chooseFolder(){
  const r=await dialog.showOpenDialog(win,{title:'Ordner für KITT-Bilder wählen',buttonLabel:'Diesen Ordner nehmen',
    defaultPath:cfg().kittDir||app.getPath('documents'),properties:['openDirectory','createDirectory']});
  if(r.canceled||!r.filePaths[0])return null;
  setCfg('kittDir',r.filePaths[0]);return r.filePaths[0];
}

/* Bilder des geöffneten KITT-Produkts laden: läuft in der KITT-Seite (Canvas → JPG) */
const EXTRACT=`(async()=>{
  const pm=location.pathname.match(/\\/(\\d+)pd\\/?$/);
  if(!pm)return {err:'Bitte zuerst bei KITT ein Produkt öffnen (nicht die Suchergebnisse).'};
  const pid=pm[1],html=document.documentElement.outerHTML;
  const re=new RegExp('https?://images\\\\.carpartstuning\\\\.com/'+pid+'/(\\\\d+)/[^"\\'\\\\s)<>]+','g');
  const seen=new Set(),urls=[];let m;
  while((m=re.exec(html))){if(/-th\\.\\w+$/.test(m[0])||seen.has(m[1]))continue;seen.add(m[1]);urls.push(m[0])}
  if(!urls.length)return {err:'Auf dieser Seite wurden keine Produktbilder gefunden.'};
  const out=[];
  for(const u of urls){const b=await (await fetch(u)).blob();const bm=await createImageBitmap(b);
    const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;const x=c.getContext('2d');
    x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0);
    out.push(c.toDataURL('image/jpeg',0.95).split(',')[1])}
  return {imgs:out,title:document.title,url:location.href};
})()`;
ipcMain.handle('lt:kittDownload',async(_,o)=>{try{return await kittDownload(o)}catch(e){console.log('KITT-Download:',e);return {ok:false,msg:'Fehler beim Laden: '+e.message}}});
async function kittDownload({art,wcId}){
  art=String(art||'').trim().replace(/[^\w.-]/g,'');
  if(!art)return {ok:false,msg:'Keine Artikelnummer.'};
  const wc=webContents.fromId(wcId);if(!wc)return {ok:false,msg:'KITT-Fenster nicht gefunden.'};
  if(!/\/\d+pd\/?(\?|#|$)/.test(new URL(wc.getURL()||'about:blank').pathname+'?'))return {ok:false,msg:'Erst bei KITT ein Produkt öffnen – auf der Suchergebnisseite gibt es nichts zu laden.'};
  let dir=cfg().kittDir;
  if(!dir||!fs.existsSync(dir)){dir=await chooseFolder();if(!dir)return {ok:false,msg:'Kein Ordner gewählt – nichts gespeichert.'}}
  const r=await wc.executeJavaScript(EXTRACT,true);
  if(r.err)return {ok:false,msg:r.err};
  const target=path.join(dir,art);
  if(fs.existsSync(target)){
    const c=await dialog.showMessageBox(win,{type:'question',buttons:['Ersetzen','Abbrechen'],defaultId:0,cancelId:1,
      message:'Für '+art+' gibt es schon einen Bilder-Ordner.',detail:'Die vorhandenen Bilder werden durch die '+r.imgs.length+' neuen ersetzt.'});
    if(c.response!==0)return {ok:false,msg:'Abgebrochen – vorhandene Bilder bleiben.'};
    for(const f of fs.readdirSync(target))if(/\.jpg$/i.test(f))fs.unlinkSync(path.join(target,f));
  }
  fs.mkdirSync(target,{recursive:true});
  r.imgs.forEach((b64,i)=>fs.writeFileSync(path.join(target,art+(i?'-'+i:'')+'.jpg'),Buffer.from(b64,'base64')));
  fs.writeFileSync(path.join(target,'quelle.txt'),r.title+'\n'+r.url+'\n'+new Date().toISOString()+'\n');
  return {ok:true,count:r.imgs.length,dir:target};
}

app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
