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
  if(api&&api.onUpdate){api.onUpdate(function(info){
    var u=document.getElementById('upd');u.hidden=false;
    u.textContent='Update '+info.version+' bereit – klicken zum Neuladen';
    u.title=info.notes||'';u.onclick=function(){api.restart()};
  })}
})();
