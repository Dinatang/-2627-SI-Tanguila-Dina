"""Genera el diagrama general del entorno tecnológico del HGFO.

Salidas (en evidencias/diagramas/):
- entorno-tecnologico.drawio  -> editable en https://app.diagrams.net o draw.io
- entorno-tecnologico.svg     -> imagen para el informe y la presentación

Los códigos (INF-01, SRV-02, ...) son los de inventario-activos.md.
Origen del dato: [R] real, [I] inferido, [P] proyectado (ficticio).
Borde: continuo = R, punteado = I, discontinuo = P.

Uso: python diagrama_entorno.py
"""
from pathlib import Path
from xml.sax.saxutils import escape

SALIDA = Path(__file__).resolve().parent.parent / "diagramas"

ESTILOS = {  # relleno, borde
    "zona": ("#f8f9fb", "#8a94a6"),
    "ext": ("#dae8fc", "#6c8ebf"),
    "terc": ("#e1d5e7", "#9673a6"),
    "inet": ("#ffffff", "#6c8ebf"),
    "red": ("#fff2cc", "#d6b656"),
    "fw": ("#f8cecc", "#b85450"),
    "srv": ("#d5e8d4", "#82b366"),
    "fis": ("#ffe6cc", "#d79b00"),
    "vlan": ("#f5f5f5", "#666666"),
    "inv": ("#fde2e2", "#b85450"),
}
TRAZO = {"R": None, "I": "2 3", "P": "6 4"}

# id: (x, y, w, h, tipo, origen, [líneas]) ; la primera línea va en negrita
NODOS = {
    "z_ext": (20, 50, 1660, 220, "zona", "R", ["ZONA EXTERNA: Internet y red del Estado"]),
    "msp": (40, 85, 370, 165, "ext", "I", [
        "NUB-01 Centros de datos MSP / Estado [I]",
        "APP-01 PRAS (registro de atención)",
        "APP-05 Quipux · APP-06 eSIGEF/eSByE",
        "APP-08 Agendamiento 171",
        "APP-07 SERCOP · APP-09 Firma electrónica",
        "APP-04 Correo hfo.gob.ec [R]"]),
    "inet": (640, 100, 260, 110, "inet", "R", ["Internet"]),
    "terc": (1000, 85, 330, 75, "terc", "R", [
        "Servicios de terceros [R]",
        "NUB-02 Rastreo satelital de la flota",
        "NUB-03 Mantenimiento biomédico y clima"]),
    "usr": (1000, 175, 330, 75, "ext", "R", [
        "Usuarios externos",
        "Pacientes, familiares y ciudadanía",
        "(171, portal LOTAIP)"]),
    "isp1": (510, 290, 220, 60, "red", "P", ["RED-01 ISP principal [P]", "Fibra óptica"]),
    "isp2": (830, 290, 220, 60, "red", "P", ["RED-01 ISP de respaldo [P]", "Radioenlace"]),
    "z_cpd": (20, 380, 1660, 250, "zona", "P", ["FIS-01 CUARTO DE EQUIPOS [P]"]),
    "fw": (670, 410, 220, 70, "fw", "P", ["RED-02 Firewall perimetral [P]", "Filtrado, IPS y VPN"]),
    "core": (670, 520, 220, 70, "red", "P", ["RED-03 Switch de núcleo L3 [P]", "Enruta VLAN y aplica ACL"]),
    "srv1": (40, 420, 190, 95, "srv", "P", ["SRV-01 [P]", "Dominio y archivos", "AUT-01 cuentas", "AUT-03 privilegiadas"]),
    "srv2": (245, 420, 190, 95, "srv", "P", ["SRV-02 [P]", "APP-02 LIS", "APP-03 PACS/RIS", "INF-03, INF-04"]),
    "srv3": (450, 420, 190, 95, "srv", "P", ["SRV-03 [P]", "NAS de respaldos", "INF-13"]),
    "mgmt": (990, 405, 320, 60, "vlan", "R", ["VLAN 99 Gestión", "PER-02 Equipo TIC: 2 personas [R]"]),
    "ups": (990, 480, 320, 60, "fis", "P", ["FIS-02 UPS y generador [P]", "Respaldo eléctrico"]),
    "clima": (990, 555, 320, 60, "fis", "R", ["FIS-03 Climatización [R]", "Mantenimiento contratado 2026"]),
    "tel": (1330, 405, 330, 95, "red", "R", ["RED-05 Central telefónica [R]", "Número público 06 286 1521", "Extensiones en VLAN 60 [P]"]),
    "cctv": (1330, 515, 330, 100, "fis", "P", ["FIS-04 Seguridad física [P]", "Grabador de CCTV", "Control de acceso al cuarto", "de equipos y farmacia"]),
    "v10": (20, 680, 260, 215, "vlan", "P", [
        "VLAN 10 Clínica [P]",
        "Consultorios (14) [R]",
        "Emergencia: 18 camas [R]",
        "Hospitalización: 59 camas [R]",
        "Quirófanos (2), c. obstétrico [R]",
        "",
        "HW-01 ~60 estaciones [P]",
        "HW-03 impresoras [P]",
        "Uso de PRAS (APP-01)",
        "INF-01 historias clínicas",
        "INF-05 medicina transfusional",
        "INF-06 primera acogida"]),
    "v20": (300, 680, 260, 215, "vlan", "P", [
        "VLAN 20 Administrativa [P]",
        "Admisiones, talento humano,",
        "financiero, adquisiciones,",
        "gerencia [R]",
        "",
        "HW-01 ~30 estaciones [P]",
        "HW-07 tokens de firma [I]",
        "Quipux, eSIGEF, SERCOP",
        "INF-02 admisión de pacientes",
        "INF-08 datos del personal",
        "INF-10 finanzas y bienes"]),
    "v30": (580, 680, 260, 215, "vlan", "P", [
        "VLAN 30 Biomédica [P]",
        "Aislada: solo habla con SRV-02",
        "",
        "HW-04 Tomógrafo, rayos X,",
        "mamógrafo, ecógrafos [R]",
        "HW-06 Analizadores de",
        "laboratorio [R]",
        "HW-05 Monitores, ventiladores,",
        "incubadoras (2026) [R]",
        "",
        "Acceso remoto de NUB-03",
        "solo por VPN y con permiso"]),
    "v40": (860, 680, 260, 215, "vlan", "P", [
        "VLAN 40 Wi-Fi personal [P]",
        "WPA2/WPA3-Enterprise",
        "Inicio de sesión con la",
        "cuenta del dominio",
        "",
        "RED-04 Puntos de acceso",
        "en todos los pisos",
        "HW-02 laptops y tablets"]),
    "v50": (1140, 680, 260, 215, "vlan", "P", [
        "VLAN 50 Wi-Fi invitados [P]",
        "Pacientes y familiares",
        "Solo salida a Internet",
        "Aislada de la red interna",
        "Portal cautivo",
        "",
        "HW-08 móviles personales"]),
    "v60": (1420, 680, 260, 215, "vlan", "P", [
        "VLAN 60 Voz y seguridad [P]",
        "Teléfonos IP (RED-05)",
        "Cámaras CCTV (FIS-04)",
        "Lectores de control de acceso",
        "",
        "RED-06 Cableado estructurado",
        "y switches de acceso por piso"]),
}

# (origen, destino, ruta, etiqueta) ; ruta: v (vertical), h (horizontal), hb (horizontal y sube)
ARISTAS = [
    ("msp", "inet", "h", "HTTPS / VPN del MSP"),
    ("terc", "inet", "h", ""),
    ("usr", "inet", "h", ""),
    ("inet", "isp1", "v", ""),
    ("inet", "isp2", "v", ""),
    ("isp1", "fw", "v", ""),
    ("isp2", "fw", "v", ""),
    ("fw", "core", "v", ""),
    ("core", "srv1", "hb", "VLAN 100 Servidores"),
    ("core", "srv2", "hb", ""),
    ("core", "srv3", "hb", ""),
    ("core", "mgmt", "h", ""),
    ("core", "v10", "v", ""),
    ("core", "v20", "v", ""),
    ("core", "v30", "v", ""),
    ("core", "v40", "v", ""),
    ("core", "v50", "v", ""),
    ("core", "v60", "v", ""),
]

TITULO = "Diagrama general del entorno tecnológico: Hospital General Francisco de Orellana (MSP)"
NOTA = ("Diagrama lógico. [R] dato real de fuentes públicas · [I] inferido (plataformas obligatorias del MSP) · "
        "[P] proyectado, ficticio para el caso de estudio. Borde continuo = R, punteado = I, discontinuo = P.")
ANCHO, ALTO = 1700, 965


def centro(n):
    x, y, w, h = NODOS[n][:4]
    return x + w / 2, y + h / 2


def ruta(a, b, tipo):
    ax, ay, aw, ah = NODOS[a][:4]
    bx, by, bw, bh = NODOS[b][:4]
    if tipo == "v":
        x1, y1, x2, y2 = ax + aw / 2, ay + ah, bx + bw / 2, by
        m = (y1 + y2) / 2
        return [(x1, y1), (x1, m), (x2, m), (x2, y2)]
    derecha = bx > ax
    x1 = ax + aw if derecha else ax
    y1 = ay + ah / 2
    if tipo == "hb":
        x2 = bx + bw / 2
        return [(x1, y1), (x2, y1), (x2, by + bh)]
    x2 = bx if derecha else bx + bw
    y2 = by + bh / 2
    m = (x1 + x2) / 2
    return [(x1, y1), (m, y1), (m, y2), (x2, y2)]


# ---------------------------------------------------------------- SVG
def svg():
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{ANCHO}" height="{ALTO}" '
           f'viewBox="0 0 {ANCHO} {ALTO}" font-family="Segoe UI, Arial, sans-serif">',
           '<defs><marker id="f" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">'
           '<path d="M0,0 L8,4 L0,8 z" fill="#555"/></marker></defs>',
           f'<rect width="{ANCHO}" height="{ALTO}" fill="#ffffff"/>',
           f'<text x="20" y="32" font-size="20" font-weight="bold" fill="#1f2d3d">{escape(TITULO)}</text>']
    for nid, (x, y, w, h, tipo, origen, lineas) in NODOS.items():
        fill, stroke = ESTILOS[tipo]
        dash = f' stroke-dasharray="{TRAZO[origen]}"' if TRAZO[origen] else ""
        if tipo == "inet":
            out.append(f'<ellipse cx="{x+w/2}" cy="{y+h/2}" rx="{w/2}" ry="{h/2}" fill="{fill}" '
                       f'stroke="{stroke}" stroke-width="2"/>')
        else:
            out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}" '
                       f'stroke="{stroke}" stroke-width="{1.5 if tipo == "zona" else 2}"{dash}/>')
        if tipo == "zona":
            out.append(f'<text x="{x+12}" y="{y+20}" font-size="13" font-weight="bold" fill="#4a5568">'
                       f'{escape(lineas[0])}</text>')
            continue
        lh = 16
        y0 = y + h / 2 - (len(lineas) - 1) * lh / 2 + 5 if tipo == "inet" or len(lineas) <= 4 else y + 22
        for i, l in enumerate(lineas):
            peso = ' font-weight="bold"' if i == 0 else ""
            tam = 15 if tipo == "inet" else 12.5
            out.append(f'<text x="{x+w/2}" y="{y0+i*lh}" font-size="{tam}" text-anchor="middle" '
                       f'fill="#1a202c"{peso}>{escape(l)}</text>')
    for a, b, tipo, etiqueta in ARISTAS:
        pts = ruta(a, b, tipo)
        d = " ".join(f"{px},{py}" for px, py in pts)
        out.append(f'<polyline points="{d}" fill="none" stroke="#555" stroke-width="1.6" marker-end="url(#f)"/>')
        if etiqueta:
            (px1, py1), (px2, py2) = pts[0], pts[1]
            out.append(f'<text x="{(px1+px2)/2}" y="{py1-6}" font-size="11" text-anchor="middle" '
                       f'fill="#444" font-style="italic">{escape(etiqueta)}</text>')
    out.append(f'<text x="20" y="{ALTO-40}" font-size="12" fill="#4a5568">{escape(NOTA)}</text>')
    out.append(f'<text x="20" y="{ALTO-20}" font-size="12" fill="#4a5568">Códigos de activo según '
               f'inventario-activos.md · Elaboración propia, diciembre 2026.</text>')
    out.append("</svg>")
    return "\n".join(out)


# ---------------------------------------------------------------- draw.io
def drawio():
    celdas = ['<mxCell id="0"/>', '<mxCell id="1" parent="0"/>',
              f'<mxCell id="titulo" value="{escape(TITULO)}" style="text;fontSize=20;fontStyle=1;align=left;" '
              f'vertex="1" parent="1"><mxGeometry x="20" y="10" width="1200" height="30" as="geometry"/></mxCell>']
    for nid, (x, y, w, h, tipo, origen, lineas) in NODOS.items():
        fill, stroke = ESTILOS[tipo]
        html = "<b>" + escape(lineas[0]) + "</b>" + "".join("<br>" + escape(l) for l in lineas[1:])
        estilo = f"rounded=1;arcSize=4;whiteSpace=wrap;html=1;fillColor={fill};strokeColor={stroke};strokeWidth=2;fontSize=12;"
        if tipo == "inet":
            estilo = f"ellipse;shape=cloud;whiteSpace=wrap;html=1;fillColor={fill};strokeColor={stroke};strokeWidth=2;fontSize=15;"
        if tipo == "zona":
            estilo += "verticalAlign=top;align=left;spacingLeft=10;fontColor=#4a5568;"
        if TRAZO[origen]:
            estilo += f"dashed=1;dashPattern={TRAZO[origen]};"
        if tipo in ("vlan",) and len(lineas) > 4:
            estilo += "verticalAlign=top;"
        celdas.append(f'<mxCell id="{nid}" value="{escape(html, {chr(34): "&quot;"})}" style="{estilo}" vertex="1" parent="1">'
                      f'<mxGeometry x="{x}" y="{y}" width="{w}" height="{h}" as="geometry"/></mxCell>')
    puertos = {"v": "exitX=0.5;exitY=1;entryX=0.5;entryY=0;",
               "hb": "exitX=0;exitY=0.5;entryX=0.5;entryY=1;"}
    for i, (a, b, tipo, etiqueta) in enumerate(ARISTAS):
        p = puertos.get(tipo)
        if p is None:
            der = NODOS[b][0] > NODOS[a][0]
            p = f"exitX={1 if der else 0};exitY=0.5;entryX={0 if der else 1};entryY=0.5;"
        celdas.append(f'<mxCell id="e{i}" value="{escape(etiqueta)}" style="edgeStyle=orthogonalEdgeStyle;rounded=0;'
                      f'html=1;endArrow=block;strokeColor=#555555;fontSize=11;fontStyle=2;{p}" edge="1" parent="1" '
                      f'source="{a}" target="{b}"><mxGeometry relative="1" as="geometry"/></mxCell>')
    celdas.append(f'<mxCell id="nota" value="{escape(NOTA)}" style="text;fontSize=12;align=left;fontColor=#4a5568;" '
                  f'vertex="1" parent="1"><mxGeometry x="20" y="{ALTO-55}" width="1660" height="30" as="geometry"/></mxCell>')
    return ('<mxfile host="app.diagrams.net"><diagram id="hgfo" name="Entorno tecnológico HGFO">'
            f'<mxGraphModel dx="1700" dy="1040" grid="1" gridSize="10" page="1" pageWidth="{ANCHO}" pageHeight="{ALTO}">'
            "<root>" + "".join(celdas) + "</root></mxGraphModel></diagram></mxfile>")


if __name__ == "__main__":
    SALIDA.mkdir(parents=True, exist_ok=True)
    (SALIDA / "entorno-tecnologico.svg").write_text(svg(), encoding="utf-8")
    (SALIDA / "entorno-tecnologico.drawio").write_text(drawio(), encoding="utf-8")
    print("Diagramas generados en", SALIDA)
