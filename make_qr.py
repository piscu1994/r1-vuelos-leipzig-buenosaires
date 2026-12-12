import json, sys
# Uso: python3 make_qr.py <url-publicada> [salida.png]
url = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else "qr-vuelos-buenosaires.png"
payload = json.dumps({"title":"Vuelos a Buenos Aires","url":url,"description":"Vuelos Frankfurt/Leipzig a Buenos Aires, ene-jul 2027, 14-21 noches. Precios verificados en Google Flights.","iconUrl":"","themeColor":"#FE5000"}, ensure_ascii=False, separators=(",",":"))
print(payload)
try:
    import qrcode
except ImportError:
    import subprocess; subprocess.check_call([sys.executable,"-m","pip","install","-q","qrcode","pillow"]); import qrcode
qrcode.make(payload, box_size=12, border=4).save(out)
print("QR guardado en", out)
