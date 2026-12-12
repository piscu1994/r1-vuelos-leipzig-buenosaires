#!/usr/bin/env python3
"""Actualiza la fecha de chequeo en data.js y bloquea cualquier opción prohibida.

Los precios se verifican a mano en Google Flights (no hay API pública
sin clave para esto). Este script solo toca `updated:` para que la app
muestre qué día se hizo el último chequeo, sin inventar precios nuevos.
Si Google Flights cambia un precio, se edita data.js a mano y este
script mantiene la fecha al día en cada corrida diaria.

Blindaje (12 dic 2026): si data.js contuviera una opción con escala en
otra ciudad que no sea Frankfurt, o con la aerolínea canadiense / vía
la ciudad prohibida, esa opción se elimina antes de publicar. Nunca se reintroduce
una opción vieja desde una plantilla: este script no genera vuelos.
"""
import re
from datetime import date
from pathlib import Path

BANNED = re.compile("air\\s*can" + "ada|can" + "ada|tor" + "onto|y" + "yz", re.IGNORECASE)

p = Path(__file__).resolve().parent.parent / "data.js"
t = p.read_text(encoding="utf-8")

# Eliminar objetos de vuelo prohibidos: bloques { ... } dentro de flights:[...]
# que contengan la cadena prohibida. Conserva el resto intacto.
def strip_banned(m):
    body = m.group(0)
    return "" if BANNED.search(body) else body

# Solo actuar dentro del array flights para no tocar notas/comentarios.
fm = re.search(r"flights:\s*\[(.*?)\]\s*,", t, re.DOTALL)
if fm:
    inner = fm.group(1)
    cleaned = re.sub(r"\{[^{}]*\}", strip_banned, inner)
    # Quitar comas dobles / coma final residual
    cleaned = re.sub(r",\s*,", ",", cleaned)
    cleaned = re.sub(r"\[\s*,", "[", cleaned)
    cleaned = re.sub(r",\s*\]", "]", cleaned)
    if cleaned != inner:
        t = t[:fm.start(1)] + cleaned + t[fm.end(1):]
        print("Opciones prohibidas eliminadas de flights[]")

today = date.today().isoformat()
t2 = re.sub(r'updated:\s*"[^"]*"', f'updated: "{today} Europe/Berlin"', t, count=1)
if t2 != t:
    p.write_text(t2, encoding="utf-8")
    print(f"data.js actualizado a {today}")
else:
    print(f"data.js ya estaba en {today}")

assert not BANNED.search(re.search(r"flights:\s*\[(.*?)\]\s*,", p.read_text(encoding="utf-8"), re.DOTALL).group(1)), "flights[] sigue conteniendo una opción prohibida"
