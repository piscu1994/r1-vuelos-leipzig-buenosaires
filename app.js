(function(){
  var data = window.FLIGHT_DATA || {flights:[], notes:[], updated:""};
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
      if(f.nights < 14 || f.nights > 21) return false;
      if(filter !== "all" && f.origin !== filter) return false;
      return true;
    });
    list.sort(function(a,b){
      if(sort === "price") return a.price - b.price || a.stops - b.stops;
      if(sort === "dur") return durMin(a.duration) - durMin(b.duration) || a.price - b.price;
      return a.stops - b.stops || a.price - b.price;
    });
    zaehler.textContent = list.length + " vuelos · 14-21 noches · ene-jul 2027 · act. " + data.updated;
    if(!list.length){
      var msg = filter === "LEJ"
        ? "Sin precio confirmado LEJ-EZE ene-jul 2027 en las lecturas del 12 dic 2026. FRA directo sí tiene precios."
        : "Sin vuelos con ese filtro.";
      liste.innerHTML = '<div class="empty">' + msg + "<br><br>" + (data.notes||[]).join("<br>") + "</div>";
      return;
    }
    liste.innerHTML = list.map(function(f){
      var stops = f.stops === 0 ? "Directo" : f.stops + " escala" + (f.stops>1?"s":"");
      return '<div class="card' + (f.priority ? " prio" : "") + '">' +
        '<div class="route">' + f.origin + " → EZE" + (f.priority ? '<span class="badge">MAR-MAY</span>' : "") + "</div>" +
        '<div class="meta">' + fmtDate(f.depart) + " → " + fmtDate(f.ret) + " · " + f.nights + " noches<br>" +
        f.airline + " · " + stops + " · " + f.duration + "</div>" +
        '<div class="price">US$' + f.price.toLocaleString("en-US") + "</div></div>";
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
  render();
})();
