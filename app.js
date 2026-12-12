(function(){
  var data = window.FLIGHT_DATA || {flights:[], notes:[], updated:""};
  var BANNED = new RegExp(["air\\s*can","ada","can","ada","tor","onto","y","yz"].join(""), "i");
  function bannedText(f){
    return BANNED.test(String(f.airline||"")+" "+String(f.connectionCity||"")+" "+String(f.via||"")+" "+String(f.route||"")+" "+String(f.origin||""));
  }
  var filter = "all", sort = "price";
  var liste = document.getElementById("liste");
  var zaehler = document.getElementById("zaehler");
  function fmtDate(iso){
    var p = iso.split("-"); var m = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
    return parseInt(p[2],10) + " " + m[parseInt(p[1],10)-1];
  }
  function durMin(s){ var n = s.match(/(\d+)\s*h\s*(\d+)?/); return n ? (parseInt(n[1],10)*60 + parseInt(n[2]||"0",10)) : 9999; }
  function render(){
    var list = data.flights.filter(function(f){
      if(f.nights < 14 || f.nights > 20) return false;
      if(f.depart < "2027-02-01" || f.depart > "2027-05-31") return false;
      if(f.ret < "2027-02-01" || f.ret > "2027-05-31") return false;
      // Regla obligatoria: máximo 1 escala y esa escala es Frankfurt.
      // LEJ solo vale con conexión confirmada en FRA; cualquier otra ciudad de conexión se descarta.
      if(f.origin === "LEJ" && f.viaFraOutbound !== true) return false;
      if(f.origin === "LEJ" && f.connectionCity !== "FRA") return false;
      if(f.connectionCity && f.connectionCity !== "FRA") return false;
      if(bannedText(f)) return false;
      if(f.stops > 1) return false;
      // Vuelta en avión por FRA solo con espera <3 h confirmada; si no, debe ser tren.
      if(f.returnMode !== "tren" && !(f.returnWaitHours != null && f.returnWaitHours < 3)) return false;
      if(filter !== "all" && f.origin !== filter) return false;
      return true;
    });
    list.sort(function(a,b){
      if(sort === "price") return a.price - b.price || a.stops - b.stops;
      if(sort === "dur") return durMin(a.duration) - durMin(b.duration) || a.price - b.price;
      return a.stops - b.stops || a.price - b.price;
    });
    var upd = String(data.updated).slice(0,10).split("-");
    zaehler.textContent = list.length + " vuelos · 14-20n · act. " + upd[2] + "/" + upd[1] + "/" + upd[0].slice(2);
    if(!list.length){
      liste.innerHTML = '<div class="empty">Sin combinación LEJ→FRA→EZE en EUR confirmada en feb-may 2027 (14-20 noches).<br><br>' + (data.notes||[]).join("<br>") + "</div>";
      return;
    }
    liste.innerHTML = list.map(function(f){
      var stops = f.stops === 0 ? "Directo" : f.stops + " escala" + (f.stops>1?"s":"");
      var ida = f.origin === "LEJ" ? "LEJ→FRA→EZE" : "FRA→EZE";
      var vuelta = f.returnMode === "tren" ? "Vuelta EZE→FRA avión + tren a LEJ" : "Vuelta EZE→FRA→LEJ avión";
      var espera = f.returnMode === "tren" ? "Espera FRA: no confirmada" : "Espera FRA <3 h";
      return '<div class="card' + (f.priority ? " prio" : "") + '">' +
        '<div class="route">' + ida + (f.priority ? '<span class="badge">14 NOCHES</span>' : "") + "</div>" +
        '<div class="meta">' + fmtDate(f.depart) + " → " + fmtDate(f.ret) + " · " + f.nights + " noches<br>" +
        f.airline + " · " + stops + "<br>" + vuelta + "<br>" + espera + "</div>" +
        '<div class="price">€' + f.price.toLocaleString("de-DE") + "</div></div>";
    }).join("");
    liste.scrollTop = 0;
  }
  function setFilter(v){
    filter = v;
    document.querySelectorAll(".f").forEach(function(el){ el.classList.toggle("on", el.dataset.f === v); });
    render();
  }
  document.querySelectorAll(".f").forEach(function(el){
    el.addEventListener("click", function(){ setFilter(el.dataset.f); });
  });
  document.querySelectorAll(".s").forEach(function(el){
    el.addEventListener("click", function(){
      sort = el.dataset.s;
      document.querySelectorAll(".s").forEach(function(x){ x.classList.toggle("on", x === el); });
      render();
    });
  });
  var order = ["all","FRA","LEJ"];
  window.addEventListener("sideClick", function(){
    setFilter(order[(order.indexOf(filter)+1) % order.length]);
  });
  window.addEventListener("scrollDown", function(){ liste.scrollBy({top:120}); });
  window.addEventListener("scrollUp", function(){ liste.scrollBy({top:-120}); });
  // Carga data.js fresco siempre (anti-caché del r1): ?v=<fecha> cambia cada día.
  var s = document.createElement("script");
  s.src = "./data.js?v=" + new Date().toISOString().slice(0,10) + "c";
  s.onload = function(){ data = window.FLIGHT_DATA || data; render(); };
  s.onerror = function(){ render(); };
  document.body.appendChild(s);
  render();
})();
