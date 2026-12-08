/* Startet den Prüfer: Kategorie laden, Update-Hinweis anzeigen */
(function(){
  var api=window.lt;
  var get=function(p){return api?api.readAppFile(p).then(JSON.parse):fetch(p).then(function(r){return r.json()})};
  var sel=document.getElementById('cat');
  get('categories.json').then(function(cats){
    var last=localStorage.getItem('lt-bp-cat');
    var cat=cats.filter(function(c){return c.id===last})[0]||cats[0];
    sel.innerHTML=cats.map(function(c){return '<option value="'+c.id+'"'+(c.id===cat.id?' selected':'')+'>'+c.name+'</option>'}).join('');
    sel.onchange=function(){localStorage.setItem('lt-bp-cat',sel.value);location.reload()};
    document.title='PicPilot · Lion Tuning · '+cat.name;
    return get(cat.file).then(function(d){window.__start(d,cat)});
  }).catch(function(e){document.body.innerHTML='<p style="padding:40px;font:16px sans-serif">Daten konnten nicht geladen werden: '+e.message+'</p>'});
  /* Updates: Knopf „↻ Updates“, Hinweis oben, automatische Prüfung (Hülle: Start, alle 15 Min., beim Fensterwechsel) */
  function msg(t){var e=document.getElementById('toast');if(!e)return;e.textContent=t;e.style.display='block';clearTimeout(msg.t);msg.t=setTimeout(function(){e.style.display='none'},3000)}
  function reloadUi(){if(api.reload)api.reload();else api.restart()}
  function cmp(a,b){a=String(a).split('.').map(Number);b=String(b).split('.').map(Number);for(var i=0;i<3;i++){if((a[i]||0)!==(b[i]||0))return (a[i]||0)-(b[i]||0)}return 0}
  var btn=document.getElementById('btnUpd');
  if(!api){if(btn)btn.hidden=true;return}
  if(api.onUpdate)api.onUpdate(function(info){
    var u=document.getElementById('upd');u.hidden=false;
    u.textContent='Update '+info.version+' bereit – jetzt laden';
    u.title=info.notes||'';u.onclick=reloadUi;
  });
  api.info().then(function(i){btn.title='Nach Updates suchen · installiert: Oberfläche '+i.version+', App '+i.shell});
  btn.onclick=function(){
    var lbl=btn.querySelector('span');btn.disabled=true;btn.classList.add('busy');lbl.textContent='Suche …';
    var done=function(){btn.disabled=false;btn.classList.remove('busy');lbl.textContent='Updates'};
    if(api.checkUpdate){
      api.checkUpdate().then(function(r){done();
        if(r.status==='neu'){msg('Update '+r.version+' wird geladen …');setTimeout(reloadUi,600)}
        else if(r.status==='aktuell')msg('PicPilot ist aktuell (Version '+r.version+')');
        else msg('Keine Verbindung zu GitHub – später nochmal versuchen');
      },function(){done();msg('Update-Prüfung fehlgeschlagen')});
    }else{
      /* ältere App (Installer 1.0.0): selbst prüfen, dann neu starten */
      Promise.all([api.readAppFile('version.json').then(JSON.parse),fetch('https://raw.githubusercontent.com/liontuning/PicPilot/main/app/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()})])
      .then(function(v){done();
        if(cmp(v[1].version,v[0].version)>0){msg('Update '+v[1].version+' gefunden – PicPilot startet neu …');setTimeout(function(){api.restart()},1200)}
        else msg('PicPilot ist aktuell (Version '+v[0].version+')');
      },function(){done();msg('Keine Verbindung zu GitHub – später nochmal versuchen')});
    }
  };
})();
