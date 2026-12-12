// Datos verificados vía Skyscanner DE (EUR) el 2026-12-12 (Europe/Berlin).
// Ventana: salida y regreso entre 2027-02-01 y 2027-05-31. Estadía 14-20 noches.
// LEJ-FRA-EZE todo en avión: precio con conexión en FRA NO confirmado en la fuente leída
// (Skyscanner LEJ-EZE muestra 1 escala pero no nombra la ciudad de conexión).
// Espera en FRA en la vuelta: NO confirmada (<3 h no verificado), por eso la vuelta
// se muestra como EZE-FRA en avión + FRA-LEJ en tren (tren separado, sin precio/horario inventado).
window.FLIGHT_DATA = {
  updated: "2026-12-12 Europe/Berlin",
  source: "Skyscanner DE (EUR)",
  currency: "EUR",
  flights: [
    {id:"fra-2027-02-16-15n", origin:"FRA", dest:"EZE", depart:"2027-02-16", ret:"2027-03-03", nights:15, price:889, airline:"Air Canada", stops:1, duration:"1 escala", priority:false, viaFraOutbound:false, returnMode:"tren", returnWait:"no confirmada"},
    {id:"lej-2027-03-15-14n", origin:"LEJ", dest:"EZE", depart:"2027-03-15", ret:"2027-03-29", nights:14, price:1171, airline:"Austrian / Air Canada", stops:1, duration:"1 escala", priority:true, viaFraOutbound:false, returnMode:"tren", returnWait:"no confirmada"}
  ],
  notes: [
    "LEJ→FRA→EZE todo en avión: sin precio confirmado con conexión en FRA en feb-may 2027 en la fuente leída.",
    "LEJ-EZE €1.171 (15-29 mar, 14 noches): 1 escala, ciudad de conexión no indicada por la fuente.",
    "FRA-EZE €889 (16 feb-3 mar, 15 noches): Air Canada, 1 escala.",
    "Vuelta: espera en FRA no confirmada (<3 h no verificado) → avión EZE-FRA + tren FRA-LEJ, tren no incluido en el precio.",
    "Precios en EUR verificados el 12 dic 2026; pueden cambiar al comprar."
  ]
};
