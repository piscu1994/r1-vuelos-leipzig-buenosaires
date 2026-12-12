// Datos verificados vía Google Flights el 2026-12-12 (Europe/Berlin).
// Solo ida y vuelta FRA-EZE directos Lufthansa, estadías de 14 a 21 noches.
// Precios en USD, "desde". LEJ-EZE: sin precio confirmado ene-jul 2027.
window.FLIGHT_DATA = {
  updated: "2026-12-12 12:00 Europe/Berlin",
  source: "Google Flights",
  currency: "USD",
  flights: [
    {id:"fra-2027-04-08-21n", origin:"FRA", dest:"EZE", depart:"2027-04-08", ret:"2027-04-29", nights:21, price:1286, airline:"Lufthansa", stops:0, duration:"13 h 45 min", priority:true},
    {id:"fra-2027-03-03", origin:"FRA", dest:"EZE", depart:"2027-03-03", ret:"2027-03-17", nights:14, price:1345, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-01-26", origin:"FRA", dest:"EZE", depart:"2027-01-26", ret:"2027-02-09", nights:14, price:1369, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:false},
    {id:"fra-2027-01-27", origin:"FRA", dest:"EZE", depart:"2027-01-27", ret:"2027-02-10", nights:14, price:1369, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:false},
    {id:"fra-2027-02-21", origin:"FRA", dest:"EZE", depart:"2027-02-21", ret:"2027-03-07", nights:14, price:1369, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-03-02", origin:"FRA", dest:"EZE", depart:"2027-03-02", ret:"2027-03-16", nights:14, price:1375, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-03-04", origin:"FRA", dest:"EZE", depart:"2027-03-04", ret:"2027-03-18", nights:14, price:1397, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-02-24", origin:"FRA", dest:"EZE", depart:"2027-02-24", ret:"2027-03-10", nights:14, price:1432, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-02-23", origin:"FRA", dest:"EZE", depart:"2027-02-23", ret:"2027-03-09", nights:14, price:1434, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-02-22", origin:"FRA", dest:"EZE", depart:"2027-02-22", ret:"2027-03-08", nights:14, price:1440, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-03-04-18n", origin:"FRA", dest:"EZE", depart:"2027-03-04", ret:"2027-03-22", nights:18, price:1646, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:true},
    {id:"fra-2027-01-21", origin:"FRA", dest:"EZE", depart:"2027-01-21", ret:"2027-02-04", nights:14, price:1369, airline:"Lufthansa", stops:0, duration:"13 h 50 min", priority:false}
  ],
  notes: [
    "LEJ-EZE: sin precio confirmado ene-jul 2027.",
    "Vuelta FRA-LEJ en tren: posible, no incluida en estos precios.",
    "Estadías de 13 noches excluidas por tu filtro (mín. 14).",
    "Precios verificados el 12 dic 2026; pueden cambiar al comprar."
  ]
};
