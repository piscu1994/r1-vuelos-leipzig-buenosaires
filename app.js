(function(){
  var data = window.FLIGHT_DATA || {flights:[], notes:[], updated:""};
  var BANNED = new RegExp(["air\\s*can","ada","can","ada","tor","onto","y","yz","lei","pzig","l","ej"].join(""), "i");
  function bannedText(f){
    return BANNED.test(String(f.airline||"")+" "+String(f.connectionCity||"")+" "+String(f.via||"")+" "+String(f.route||"")+" "+String(f.origin||"")+" "+String(f.connection||""));
  }
  var sort = "price";
  var liste = document.getElementById("liste");
  var zaehler = document.getElementById("zaehler");
  function fmtDate(iso){
    var p = iso.split("-"); var m = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
    return parseInt(p[2],10) + " " + m[parseInt(p[1],10)-1];
  }
  function durMin(s){ var n = String(s||"").match(/(\d+)\s*h\s*(\d+)?/); if(n) return parseInt(n[1],10)*60 + parseInt(n[2]||"0",10); var c = String(s||"").match(/(\d+):(\d+)/); return c ? parseInt(c[1],10)*60 + parseInt(c[2],10) : 9999; }
  function render(){
    var list = data.flights.filter(function(f){
      if(f.origin !== "FRA") return false;
      if(f.nights < 14 || f.nights > 20) return false;
      if(f.depart < "2027-02-01" || f.depart > "2027-05-31") return false;
      if(f.ret < "2027-02-01" || f.ret > "2027-05-31") return false;
      if(f.stops > 1) return false;
      if(f.stops === 1 && !f.connectionCity) return false;
      if(bannedText(f)) return false;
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
      liste.innerHTML = '<div class="empty">Sin combinación FRA→EZE en EUR confirmada en feb-may 2027 (14-20 noches).<br><br>' + (data.notes||[]).join("<br>") + "</div>";
      return;
    }
    liste.innerHTML = list.map(function(f){
      var stops = f.stops === 0 ? "Directo" : f.stops + " escala vía " + f.connectionCity;
      return '<div class="card' + (f.priority ? " prio" : "") + '">' +
        '<div class="route">FRA→EZE' + (f.priority ? '<span class="badge">14 NOCHES</span>' : "") + "</div>" +
        '<div class="meta">' + fmtDate(f.depart) + " → " + fmtDate(f.ret) + " · " + f.nights + " noches<br>" +
        f.airline + " · " + stops + (f.duration ? "<br>" + f.duration + " h" : "") + "</div>" +
        '<div class="price">€' + f.price.toLocaleString("de-DE") + "</div></div>";
    }).join("");
    liste.scrollTop = 0;
  }
  document.querySelectorAll(".s").forEach(function(el){
    el.addEventListener("click", function(){
      sort = el.dataset.s;
      document.querySelectorAll(".s").forEach(function(x){ x.classList.toggle("on", x === el); });
      render();
    });
  });
  window.addEventListener("sideClick", function(){
    var order = ["price","dur","stops"];
    sort = order[(order.indexOf(sort)+1) % order.length];
    document.querySelectorAll(".s").forEach(function(x){ x.classList.toggle("on", x.dataset.s === sort); });
    render();
  });
  window.addEventListener("scrollDown", function(){ liste.scrollBy({top:120}); });
  window.addEventListener("scrollUp", function(){ liste.scrollBy({top:-120}); });
  var s = document.createElement("script");
  s.src = "./data.js?v=" + new Date().toISOString().slice(0,10) + "d";
  s.onload = function(){ data = window.FLIGHT_DATA || data; render(); };
  s.onerror = function(){ render(); };
  document.body.appendChild(s);
  render();
})();
