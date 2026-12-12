// Datos verificados el 2026-12-12 (Europe/Berlin). Fuentes públicas: Skyscanner DE / Google Flights.
// Ventana: salida y regreso entre 2027-02-01 y 2027-05-31. Estadía 14-20 noches, mínimo 14.
// REGLA OBLIGATORIA: máximo 1 escala entre Leipzig y Buenos Aires, y esa única escala debe ser Frankfurt.
// Ida válida: LEJ → FRA → EZE en avión, todo incluido en la combinación.
// Vuelta en avión EZE→FRA→LEJ solo si espera en FRA <3 h confirmada en la fuente;
// si no, EZE→FRA en avión + tren FRA→LEJ (tren separado, sin precio/horario inventado).
// CORRECCIÓN 12 dic 2026: se eliminaron las opciones con escala en otra ciudad. No son válidas.
// Estado al 12 dic 2026: ninguna combinación LEJ→FRA→EZE con precio en EUR y conexión en FRA
// confirmada por nombre en la fuente en feb-may 2027. Skyscanner DE devolvió captcha y
// Google Flights devolvió verificación; las búsquedas no nombraron Frankfurt como conexión.
// Por eso la lista de opciones válidas queda vacía: no se rellena con otra ciudad de conexión.
window.FLIGHT_DATA = {
  updated: "2026-12-12 Europe/Berlin",
  source: "Skyscanner DE / Google Flights (EUR)",
  currency: "EUR",
  flights: [],
  notes: [
    "Regla: máximo 1 escala, y esa escala es Frankfurt. Opciones con escala en otra ciudad eliminadas.",
    "LEJ→FRA→EZE todo en avión: sin precio en EUR confirmado con conexión en FRA en feb-may 2027 en la fuente leída el 12 dic 2026.",
    "No se muestra ninguna opción con escala en otra ciudad. Una tarifa de 1 escala sin ciudad nombrada no cuenta como vía Frankfurt.",
    "Vuelta: solo EZE→FRA→LEJ en avión si la espera en FRA es <3 h y está confirmada; si no, avión EZE→FRA + tren FRA→LEJ, tren no incluido en el precio.",
    "Si aparece una combinación LEJ-FRA-EZE confirmada en EUR (14-20 noches, feb-may 2027), se agrega acá. Precios pueden cambiar al comprar."
  ]
};
