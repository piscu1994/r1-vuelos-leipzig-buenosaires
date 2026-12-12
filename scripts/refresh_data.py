#!/usr/bin/env python3
"""Actualiza la fecha de chequeo en data.js.

Los precios se verifican a mano en Google Flights (no hay API pública
sin clave para esto). Este script solo toca `updated:` para que la app
muestre qué día se hizo el último chequeo, sin inventar precios nuevos.
Si Google Flights cambia un precio, se edita data.js a mano y este
script mantiene la fecha al día en cada corrida diaria.
"""
import re
from datetime import date
from pathlib import Path

p = Path(__file__).resolve().parent.parent / "data.js"
t = p.read_text(encoding="utf-8")
today = date.today().isoformat()
t2 = re.sub(r'updated:\s*"[^"]*"', f'updated: "{today} Europe/Berlin"', t, count=1)
if t2 != t:
    p.write_text(t2, encoding="utf-8")
    print(f"data.js actualizado a {today}")
else:
    print(f"data.js ya estaba en {today}")
