// Datos verificados el 2026-12-12 (Europe/Berlin). Fuente pública: Direktflug.de (EUR).
// Ventana: salida y regreso entre 2027-02-01 y 2027-05-31. Estadía 14-20 noches, mínimo 14.
// Ruta única: Frankfurt (FRA) <-> Buenos Aires Ezeiza (EZE). Directo preferido.
// Si hay 1 escala, la ciudad de conexión debe estar nombrada en la fuente; si no se nombra, no se incluye.
// Precios hallados en las fechas indicadas por la fuente; pueden cambiar al comprar.
window.FLIGHT_DATA = {
  updated: "2026-12-23 Europe/Berlin",
  source: "Direktflug.de (EUR)",
  currency: "EUR",
  flights: [
    {origin:"FRA", depart:"2027-02-01", ret:"2027-02-15", nights:14, price:1140, currency:"EUR", airline:"Lufthansa", stops:0, duration:"13:50", found:"2026-10-30"},
    {origin:"FRA", depart:"2027-03-29", ret:"2027-04-15", nights:17, price:1193, currency:"EUR", airline:"Lufthansa", stops:0, duration:"13:45", found:"2026-11-05"},
    {origin:"FRA", depart:"2027-05-03", ret:"2027-05-20", nights:17, price:1046, currency:"EUR", airline:"Lufthansa", stops:0, duration:"13:45", found:"2026-11-08"},
    {origin:"FRA", depart:"2027-04-28", ret:"2027-05-12", nights:14, price:1051, currency:"EUR", airline:"Lufthansa", stops:0},
    {origin:"FRA", depart:"2027-05-10", ret:"2027-05-26", nights:16, price:1048, currency:"EUR", airline:"Lufthansa", stops:0}
  ],
  notes: [
    "Solo Frankfurt (FRA) <-> Buenos Aires Ezeiza (EZE). Directo preferido.",
    "Si hay 1 escala, la ciudad debe estar nombrada en la fuente; sin nombre no se incluye.",
    "Precios en EUR hallados por Direktflug.de en las fechas indicadas; pueden cambiar al comprar.",
    "Ventana feb-may 2027, estadía 14-20 noches. Noches recomputadas regreso-salida."
  ]
};
