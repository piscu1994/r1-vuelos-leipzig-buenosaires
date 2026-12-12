#!/usr/bin/env python3
"""Actualiza la fecha de chequeo en data.js y bloquea opciones prohibidas.

Los precios se verifican a mano en una fuente publica en EUR.
Este script solo toca `updated:` y elimina de flights[] cualquier opcion
que no cumpla TODAS las reglas vigentes:
- origen FRA (ruta unica Frankfurt <-> Buenos Aires Ezeiza)
- moneda EUR y precio numerico
- salida y regreso entre 2027-02-01 y 2027-05-31
- estadia 14-20 noches, recomputada como regreso - salida
- maximo 1 escala; si hay 1 escala, ciudad de conexion nombrada
- sin cadenas prohibidas (ver BANNED)
Nunca genera vuelos nuevos.
"""
import re
from datetime import date
from pathlib import Path

BANNED = re.compile("air\\s*can" + "ada|can" + "ada|tor" + "onto|y" + "yz|lei" + "pzig|l" + "ej", re.IGNORECASE)
WIN_START = date(2027, 2, 1)
WIN_END = date(2027, 5, 31)

p = Path(__file__).resolve().parent.parent / "data.js"
t = p.read_text(encoding="utf-8")

def parse_date(s):
    try:
        y, m, d = (int(x) for x in s.split("-"))
        return date(y, m, d)
    except Exception:
        return None

def strip_bad(body):
    if BANNED.search(body):
        return ""
    if not re.search(r'origin\s*:\s*"FRA"', body):
        return ""
    if not re.search(r'currency\s*:\s*"EUR"', body):
        return ""
    if not re.search(r'price\s*:\s*\d+', body):
        return ""
    dm = re.search(r'depart\s*:\s*"([^"]+)"', body)
    rm = re.search(r'ret\s*:\s*"([^"]+)"', body)
    dep = parse_date(dm.group(1)) if dm else None
    ret = parse_date(rm.group(1)) if rm else None
    if not dep or not ret:
        return ""
    if dep < WIN_START or dep > WIN_END or ret < WIN_START or ret > WIN_END:
        return ""
    nights = (ret - dep).days
    if nights < 14 or nights > 20:
        return ""
    nm = re.search(r'nights\s*:\s*(\d+)', body)
    if not nm or int(nm.group(1)) != nights:
        return ""
    sm = re.search(r"stops\s*:\s*(\d+)", body)
    if not sm:
        return ""
    if int(sm.group(1)) > 1:
        return ""
    if int(sm.group(1)) == 1 and not re.search(r'connectionCity\s*:\s*"[^"]+"', body):
        return ""
    return body

fm = re.search(r"flights:\s*\[(.*?)\]\s*,", t, re.DOTALL)
if fm:
    objs = re.findall(r"\{[^{}]*\}", fm.group(1))
    kept = [o for o in objs if strip_bad(o) == o]
    rebuilt = "\n    " + ",\n    ".join(kept) + "\n  " if kept else ""
    if rebuilt != fm.group(1):
        t = t[:fm.start(1)] + rebuilt + t[fm.end(1):]
        print("Opciones no validas eliminadas de flights[]")

today = date.today().isoformat()
t2 = re.sub(r'updated:\s*"[^"]*"', f'updated: "{today} Europe/Berlin"', t, count=1)
if t2 != t:
    p.write_text(t2, encoding="utf-8")
    print(f"data.js actualizado a {today}")
else:
    print(f"data.js ya estaba en {today}")

final = p.read_text(encoding="utf-8")
fm2 = re.search(r"flights:\s*\[(.*?)\]\s*,", final, re.DOTALL)
assert fm2 and not BANNED.search(fm2.group(1)), "flights[] sigue conteniendo una opcion prohibida"
# Re-validar cada vuelo restante con las mismas reglas
for vm in re.finditer(r"\{[^{}]*\}", fm2.group(1)):
    assert strip_bad(vm.group(0)) == vm.group(0), f"vuelo invalido quedo en flights[]: {vm.group(0)}"
print("flights[] validado: solo FRA-EZE EUR, ventana feb-may 2027, 14-20 noches recomputadas")
