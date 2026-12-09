/* =========================================================
   テーマページに「この土地の揺れ」を出す部品
   使い方：
     <div class="place-logs" data-filter="kagaseo"></div>
   data.js → logs-archive.js → densho.js → iwato-article.js → place-logs.js の順で読む
   ========================================================= */
var PLACE_FILTERS = {
  /* 天津甕星（香香背男）：関わる神に名前がある、または本文で甕星・香香背男を扱っているログ */
  kagaseo: {
    test: function(l){ var t=(l.title||"")+(l.memo||"")+(l.body||"");
      return (l.deities||[]).some(function(d){return /甕星|香々?香?背男/.test(d);}) || /甕星|香々背男|香香背男|大甕/.test(t); },
    marks: [ {name:"大甕神社（宿魂石）", lat:36.5136, lon:140.6342},
             {name:"鹿島神宮", lat:35.9690, lon:140.6314},
             {name:"香取神宮", lat:35.8863, lon:140.5274} ],
    center: [36.0, 139.9], zoom: 7
  },
  /* 坤（ひつじさる）：九州・南西諸島の揺れと、不知火・日向・雲仙を扱うログ */
  hitsujisaru: {
    test: function(l){ var t=(l.title||"")+(l.epicenter||"");
      if (l.kind==="world") return false;
      if (l.lat!=null && l.lon!=null && +l.lat<34.2 && +l.lon<132.6) return true;
      return /不知火|日向|雲仙|普賢|天草|芦北|熊本|阿蘇|唐津|玄界灘|奄美|八代/.test(t); },
    marks: [ {name:"雲仙普賢岳", lat:32.761, lon:130.299},
             {name:"雲仙・温泉神社（四面宮）", lat:32.7447, lon:130.2636},
             {name:"喜界島", lat:28.32, lon:129.96} ],
    center: [32.5, 134.5], zoom: 5
  }
};

(function(){
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};
  var ok=function(v){return v&&String(v).indexOf("要確認")<0;};
  [].slice.call(document.querySelectorAll(".place-logs")).forEach(function(box){
    var f=PLACE_FILTERS[box.dataset.filter]; if(!f||typeof LOGS==="undefined") return;
    var rows=LOGS.filter(f.test).sort(function(a,b){return (b.date+(b.time||"")).localeCompare(a.date+(a.time||""));});
    var h='<div class="pl-map" id="plmap-'+box.dataset.filter+'"></div>';
    h+='<p class="pl-count"><b>'+rows.length+'</b> 件の記録</p><ul class="pl-list">';
    h+=rows.map(function(l){
      var id="log-"+(l.id||l.date);
      return '<li><a href="iwato-log.html#'+esc(id)+'"><span class="pl-date">'+esc(l.date.replace(/-/g,"."))+'</span>'+
        '<b>'+esc(l.title)+'</b><span class="pl-data">'+[ok(l.mag)?esc(l.mag):"",ok(l.epicenter)?esc(l.epicenter):"",ok(l.bearing)?"天城から "+esc(l.bearing):""].filter(Boolean).join("　")+'</span></a></li>';
    }).join("")+'</ul>';
    box.innerHTML=h;
    if(typeof densoLeaflet!=="function") return;
    densoLeaflet(function(err){ if(err||!window.L){ var m=document.getElementById("plmap-"+box.dataset.filter); if(m) m.style.display="none"; return; }
      var LF=window.L, map=LF.map("plmap-"+box.dataset.filter,{scrollWheelZoom:false}).setView(f.center,f.zoom);
      densoTiles(map);
      var A=DENSHO_AMAGI;
      LF.circleMarker([A.lat,A.lon],{radius:8,color:"#2f9a7e",fillColor:"#6fd1a8",fillOpacity:1,weight:2}).addTo(map).bindTooltip("天城");
      rows.forEach(function(l){ if(l.lat==null||l.lon==null) return;
        LF.polyline(densoArc(A,{lat:+l.lat,lon:+l.lon}),{color:"#E8762B",weight:1.5,opacity:.55,dashArray:"4 5"}).addTo(map);
        LF.circleMarker([+l.lat,+l.lon],{radius:6,color:"#b3122e",fillColor:"#e0405a",fillOpacity:.85,weight:1})
          .addTo(map).bindPopup('<b>'+esc(l.date)+'</b><br>'+esc(l.title)+'<br><a href="iwato-log.html#log-'+esc(l.id||l.date)+'">ログを読む</a>');
      });
      (f.marks||[]).forEach(function(m){
        LF.marker([m.lat,m.lon],{icon:LF.divIcon({className:"pl-star",html:"★",iconSize:[22,22],iconAnchor:[11,11]})}).addTo(map).bindTooltip(m.name);
      });
    });
  });
})();
