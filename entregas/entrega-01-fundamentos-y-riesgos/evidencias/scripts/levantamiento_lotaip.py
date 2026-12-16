"""Levantamiento de información pública (LOTAIP) del Hospital General Francisco de Orellana.

Fuente: Portal Nacional de Transparencia de la Defensoría del Pueblo
(https://transparencia.dpe.gob.ec/entidades/31). El portal www.salud.gob.ec/transparencia/
redirige ahí. Su frontend consume una API REST pública; este script hace
exactamente la misma consulta pública que hace la página al elegir mes y año:

    GET /backend/v1/transparency/transparency/active/public?month=M&year=A&establishment_id=31

La respuesta lista los numerales del Art. 19 de la LOTAIP. Cada numeral trae tres CSV
(conjunto de datos, metadatos y diccionario) en /backend/v1/transparency/media/...

Reglas éticas:
- Solo se consultan rutas que usa el portal público, sin autenticación.
- Una petición por segundo como máximo; sin fuerza bruta, enumeración ni escaneos.
- Los CSV originales (incluyen nombres de servidores públicos) se guardan en datos-lotaip/raw/,
  que está excluido de Git. Al repositorio solo van resúmenes agregados, sin nombres.

Uso:  python levantamiento_lotaip.py [mes] [año]      (por defecto: 10 2026)
"""
import csv
import collections
import io
import json
import sys
import time
import urllib.request
from pathlib import Path

BASE = "https://transparencia.dpe.gob.ec/backend/v1/transparency"
ENTIDAD_MSP = 31
NUMERALES = {
    "Numeral 1.1": "Estructura orgánica",
    "Numeral 2": "Directorio y distributivo de personal",
    "Numeral 5-22": "Servicios, formularios y trámites",
    "Numeral 6": "Presupuesto",
    "Numeral 7": "Auditorías",
    "Numeral 8": "Procesos de contratación pública",
    "Numeral 20": "Activos de información frecuente",
}
FILTRO = "francisco de orellana"
HEADERS = {"User-Agent": "UEA-SI-practica-academica", "Accept": "application/json"}

AQUI = Path(__file__).resolve().parent
DATOS = AQUI.parent / "datos-lotaip"
RAW = DATOS / "raw"


def get(url: str) -> bytes:
    time.sleep(1)  # respetar el servidor
    with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=90) as r:
        return r.read()


def texto(b: bytes) -> str:
    try:
        return b.decode("utf-8")
    except UnicodeDecodeError:
        return b.decode("cp1252")


def descargar(mes: int, anio: int) -> dict[str, Path]:
    RAW.mkdir(parents=True, exist_ok=True)
    url = f"{BASE}/transparency/active/public?month={mes}&year={anio}&establishment_id={ENTIDAD_MSP}"
    publicaciones = json.loads(get(url))
    rutas = {}
    for pub in publicaciones:
        nombre = pub["numeral"]["name"]
        if nombre not in NUMERALES:
            continue
        for f in pub["files"]:
            if "conjunto" not in f["name"].lower():
                continue
            destino = RAW / f"{anio}-{mes:02d} {nombre}.csv"
            destino.write_bytes(get(BASE + f["url_download"]))
            rutas[nombre] = destino
            print(f"descargado {nombre} ({NUMERALES[nombre]})")
    return rutas


def filas(ruta: Path) -> list[list[str]]:
    return list(csv.reader(io.StringIO(texto(ruta.read_bytes())), delimiter=";"))


def resumir(rutas: dict[str, Path], mes: int, anio: int) -> None:
    salida = DATOS / f"resumen-hgfo-{anio}-{mes:02d}.md"
    out = [f"# Resumen LOTAIP del Hospital General Francisco de Orellana ({mes:02d}/{anio})", "",
           "Generado por `scripts/levantamiento_lotaip.py`. Datos agregados, sin nombres de personas.", ""]

    if "Numeral 2" in rutas:
        personal = [r for r in filas(rutas["Numeral 2"])[1:] if len(r) > 8 and FILTRO in r[3].lower()]
        puestos = collections.Counter(" ".join(r[2].split()).title() for r in personal)
        dominios = collections.Counter(r[8].split("@")[-1].strip().lower() for r in personal if "@" in r[8])
        out += ["## Numeral 2: personal por puesto", "", f"Total de servidores: **{len(personal)}**", "",
                "| Puesto | Cantidad |", "|---|---|"]
        out += [f"| {p} | {n} |" for p, n in puestos.most_common()]
        out += ["", "Dominios de correo institucional: " +
                ", ".join(f"`{d}` ({n})" for d, n in dominios.most_common(3)), ""]

    if "Numeral 8" in rutas:
        procesos = [r for r in filas(rutas["Numeral 8"])[1:] if len(r) > 6 and FILTRO in r[3].lower()]
        vistos = set()
        out += ["## Numeral 8: contratación pública del hospital", "",
                "| Fecha | Tipo | Objeto | Monto USD |", "|---|---|---|---|"]
        for r in procesos:
            clave = (r[0], r[3])
            if clave in vistos:
                continue
            vistos.add(clave)
            out.append(f"| {r[0]} | {r[2]} | {' '.join(r[3].split())} | {r[6]} |")
        out.append("")

    salida.write_text("\n".join(out), encoding="utf-8")
    print(f"resumen escrito en {salida}")


if __name__ == "__main__":
    mes = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    anio = int(sys.argv[2]) if len(sys.argv) > 2 else 2026
    resumir(descargar(mes, anio), mes, anio)
