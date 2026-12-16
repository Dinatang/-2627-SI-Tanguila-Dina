// Genera presentacion-entrega-01.pptx (PowerPoint) con la estructura UEA.
// Uso: node generar-presentacion.js   (requiere pptxgenjs, react, react-dom, react-icons y sharp)
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");

const DIR = __dirname;
const OUT = process.argv[2] || path.join(DIR, "presentacion-entrega-01.pptx");
const SVG_DIAGRAMA = path.join(DIR, "..", "evidencias", "diagramas", "entorno-tecnologico.svg");

const THEME = {
  name: "UEA Seguridad",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1D2B2E", lt1: "FFFFFF", dk2: "12343B", lt2: "EAF4F2",
    accent1: "2A8C82", accent2: "C0392B", accent3: "E67E22",
    accent4: "F2C94C", accent5: "4CAF7A", accent6: "6B7B86",
    hlink: "2A8C82", folHlink: "6B7B86",
  },
};
const HEX = THEME.colors;

const W = 13.333, M = 0.6, CW = W - 2 * M;

async function iconPng(name, color = "FFFFFF") {
  const Icon = fa[name];
  if (!Icon) throw new Error("Icono no encontrado: " + name);
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Icon, { color: "#" + color, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.author = "Dina Tanguila";
  pres.title = "Entrega 01 – Hospital General Francisco de Orellana";
  const C = pres.SchemeColor;
  const S = pres.shapes;

  // ---------- Layouts ----------
  const PIE = "Universidad Estatal Amazónica · Seguridad Informática · Entrega 01 · Hospital General Francisco de Orellana";
  pres.defineSlideMaster({
    title: "CONTENIDO",
    background: { color: C.background1 },
    objects: [
      { placeholder: { options: { name: "kicker", type: "body", x: M, y: 0.32, w: CW, h: 0.3, fontSize: 12, bold: true, color: C.accent1, charSpacing: 1.5, margin: 0, valign: "middle" }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: M, y: 0.62, w: CW, h: 0.75, fontSize: 32, bold: true, color: C.text2, margin: 0, valign: "middle", align: "left" }, text: "" } },
      { text: { text: PIE, options: { x: M, y: 7.0, w: 10.5, h: 0.3, fontSize: 10, color: C.accent6, margin: 0, valign: "middle" } } },
    ],
    slideNumber: { x: 12.23, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: "6B7B86", align: "right" },
  });
  pres.defineSlideMaster({
    title: "SECCION",
    background: { color: C.accent1 },
    objects: [
      { placeholder: { options: { name: "num", type: "body", x: M, y: 1.4, w: 4, h: 1.6, fontSize: 96, bold: true, color: C.background2, margin: 0, valign: "bottom", align: "left" }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: M, y: 3.1, w: CW, h: 1.1, fontSize: 48, bold: true, color: C.background1, margin: 0, valign: "top", align: "left" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: M, y: 4.3, w: CW, h: 0.8, fontSize: 20, color: C.background2, margin: 0, valign: "top", align: "left" }, text: "" } },
    ],
    slideNumber: { x: 12.23, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: "EAF4F2", align: "right" },
  });
  pres.defineSlideMaster({
    title: "PORTADA",
    background: { color: C.text2 },
    objects: [],
  });

  // ---------- Helpers ----------
  const box = (s, x, y, w, h, fill = C.background2, extra = {}) =>
    s.addShape(S.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill, ...(extra.transparency != null ? { transparency: extra.transparency } : {}) }, line: { type: "none" }, objectName: extra.name });
  const txt = (s, runs, x, y, w, h, o = {}) =>
    s.addText(runs, { x, y, w, h, isTextBox: true, margin: 0, valign: "top", fontSize: 14, color: C.text1, ...o });
  const icons = {};
  async function circleIcon(s, name, x, y, d, fill = C.accent1, iconColor = "FFFFFF") {
    s.addShape(S.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" } });
    const key = name + iconColor;
    if (!icons[key]) icons[key] = await iconPng(name, iconColor);
    const p = d * 0.25;
    s.addImage({ data: icons[key], x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, altText: name });
  }
  const numCircle = (s, n, x, y, d, fill = C.accent1, color = C.background1, size = 18) =>
    s.addText(String(n), { shape: S.OVAL, x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" }, color, bold: true, fontSize: size, align: "center", valign: "middle", margin: 0, fontFace: THEME.headFontFace });
  const source = (s, t, y = 6.55) => txt(s, t, M, y, CW, 0.3, { fontSize: 11, color: C.accent6, italic: true, valign: "middle" });
  const run = (text, o = {}) => ({ text, options: o });
  const br = (text, o = {}) => ({ text, options: { ...o, breakLine: true } });

  function content(section, kicker, title) {
    const s = pres.addSlide({ masterName: "CONTENIDO", sectionTitle: section });
    s.addText(kicker, { placeholder: "kicker" });
    s.addText(title, { placeholder: "title" });
    return s;
  }
  function divider(section, num, title, sub) {
    pres.addSection({ title: section });
    const s = pres.addSlide({ masterName: "SECCION", sectionTitle: section });
    s.addText(num, { placeholder: "num" });
    s.addText(title, { placeholder: "title" });
    s.addText(sub, { placeholder: "body" });
    return s;
  }
  const tableHead = (cells) => cells.map((t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 } } }));

  // =====================================================================
  // 1. Portada
  pres.addSection({ title: "Portada" });
  let s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "Portada" });
  await circleIcon(s, "FaShieldAlt", 10.2, 1.0, 2.3, C.accent1);
  txt(s, "UNIVERSIDAD ESTATAL AMAZÓNICA · SEGURIDAD INFORMÁTICA", M, 0.8, 9, 0.35, { fontSize: 13, bold: true, color: C.accent1, charSpacing: 1.5 });
  txt(s, "Diseño, análisis y evaluación de un esquema integral de seguridad informática", M, 1.35, 9.2, 1.9, { fontSize: 38, bold: true, color: C.background1, fontFace: THEME.headFontFace, valign: "top" });
  txt(s, "Entrega 01 · Fundamentos, entorno organizacional y gestión de riesgos", M, 3.35, 9.2, 0.5, { fontSize: 20, color: C.background2 });
  txt(s, [br("Caso de estudio", { bold: true, color: C.accent1, fontSize: 13 }), run("Hospital General Francisco de Orellana (MSP) · El Coca, Orellana", { color: C.background1, fontSize: 18 })], M, 4.3, 9.2, 0.8);
  txt(s, [
    br("Dina Tanguila", { bold: true, fontSize: 16, color: C.background1 }),
    br("Ingeniería en Telecomunicaciones e Informática · UEA-L-UFPTI-015", { fontSize: 13, color: C.background2 }),
    run("Docente: [nombre del docente] · Diciembre 2026", { fontSize: 13, color: C.background2 }),
  ], M, 5.55, 9.2, 1.1);
  s.addNotes("Hola, soy Dina Tanguila, estudiante de Ingeniería en Telecomunicaciones e Informática de la Universidad Estatal Amazónica. Presento la primera entrega de la Guía de Prácticas número uno de Seguridad Informática: fundamentos, entorno organizacional y gestión de riesgos. El caso de estudio es el Hospital General Francisco de Orellana.");

  // 2. Estructura
  s = content("Portada", "ESTRUCTURA", "La presentación sigue el formato UEA");
  const agenda = [
    ["Introducción", "Fundamentación teórica, antecedentes, justificación y objetivos"],
    ["Desarrollo", "Escenario, ubicación, ética y procedimiento"],
    ["Resultados", "Actividad 1: entorno y activos · Actividad 2: estándares · Actividad 3: riesgos"],
    ["Conclusiones", "Hallazgos según cada objetivo"],
    ["Bibliografía", "APA 7, fuentes de 2021 a 2026"],
    ["Anexos", "Matrices, diagramas, scripts y evidencias"],
  ];
  agenda.forEach(([t, d], i) => {
    const x = M + (i % 3) * 4.14, y = 1.7 + Math.floor(i / 3) * 2.5, w = 3.85, h = 2.2;
    box(s, x, y, w, h, i === 2 ? C.text2 : C.background2);
    numCircle(s, i + 1, x + 0.3, y + 0.3, 0.7, i === 2 ? C.accent1 : C.accent1);
    txt(s, [br(t, { bold: true, fontSize: 20, color: i === 2 ? C.background1 : C.text2, fontFace: THEME.headFontFace }), run(d, { fontSize: 14, color: i === 2 ? C.background2 : C.text1 })], x + 0.3, y + 1.1, w - 0.6, h - 1.2);
  });
  s.addNotes("La presentación sigue el formato de la UEA: introducción, desarrollo, resultados, conclusiones, bibliografía y anexos. Los resultados los presento actividad por actividad, con la numeración de la guía.");

  // =====================================================================
  // 3. Sección Introducción
  s = divider("1. Introducción", "1", "Introducción", "Fundamentación teórica · Antecedentes · Justificación · Objetivos");
  s.addNotes("Empiezo con la introducción.");

  // 4. Fundamentación
  s = content("1. Introducción", "1. INTRODUCCIÓN · FUNDAMENTACIÓN TEÓRICA", "La seguridad se gestiona por riesgos");
  [["Confiden-\ncialidad", 1.75, 1.6, C.accent1], ["Integridad", 0.75, 3.3, C.text2], ["Disponi-\nbilidad", 2.75, 3.3, C.accent3]].forEach(([t, x, y, col]) => {
    s.addText(t, { shape: S.OVAL, x, y, w: 1.9, h: 1.9, fill: { color: col, transparency: 10 }, line: { color: C.background1, width: 2 }, color: C.background1, bold: true, fontSize: 15, align: "center", valign: "middle", margin: 0 });
  });
  txt(s, "Tríada CIA", 0.75, 5.25, 3.9, 0.3, { fontSize: 13, bold: true, color: C.accent6, align: "center" });
  box(s, M, 5.65, 4.4, 0.8, C.text2);
  txt(s, [br("Riesgo = Probabilidad × Impacto", { bold: true, fontSize: 16, color: C.background1 }), run("Tratamiento: mitigar, transferir, aceptar o evitar", { fontSize: 12, color: C.background2 })], M + 0.2, 5.72, 4.1, 0.7, { valign: "middle" });
  const marcos = [
    ["FaSitemap", "ISO/IEC 27001:2022", "Sistema de gestión (SGSI): identificar activos, analizar riesgos y elegir controles"],
    ["FaListAlt", "ISO/IEC 27002:2022", "93 controles en 4 temas: organizacionales, de personas, físicos y tecnológicos"],
    ["FaCompass", "NIST CSF 2.0", "6 funciones: Gobernar, Identificar, Proteger, Detectar, Responder, Recuperar"],
  ];
  for (const [i, [ic, t, d]] of marcos.entries()) {
    const y = 1.6 + i * 1.6;
    box(s, 5.5, y, 7.23, 1.4);
    await circleIcon(s, ic, 5.75, y + 0.3, 0.8);
    txt(s, [br(t, { bold: true, fontSize: 18, color: C.text2 }), run(d, { fontSize: 14 })], 6.8, y + 0.22, 5.75, 1.0, { valign: "middle" });
  }
  source(s, "Fuentes: ISO (2022a, 2022b); NIST (2024).");
  s.addNotes("La seguridad de la información protege tres propiedades: confidencialidad, integridad y disponibilidad. Para gestionarla usamos la norma ISO 27001, que pide identificar activos, analizar riesgos y elegir controles; la ISO 27002, que detalla esos controles, y el marco NIST 2.0, con sus seis funciones. El riesgo es probabilidad por impacto, y de ahí sale la priorización.");

  // 5. Antecedentes
  s = content("1. Introducción", "1. INTRODUCCIÓN · ANTECEDENTES INTERNACIONALES", "Los hospitales son un blanco frecuente");
  const stats = [
    ["N.º 1", "El ransomware es la principal amenaza para el sector salud en Europa", "ENISA (2023)"],
    ["Mayoría", "de los registros de salud expuestos en EE. UU. (2015–2020) se debió a fallas humanas; el phishing fue la causa que más expuso", "Yeo y Banfield (2022)"],
    ["97,6 %", "del personal de salud encuestado en España usa solo contraseña", "Herrera Montano et al. (2025)"],
    ["38 %", "resistió un correo de phishing personalizado en un hospital italiano", "Rizzoni et al. (2022)"],
  ];
  stats.forEach(([n, d, src], i) => {
    const x = M + i * 3.11, w = 2.85;
    box(s, x, 1.65, w, 3.85);
    txt(s, n, x + 0.25, 1.85, w - 0.5, 0.9, { fontSize: 40, bold: true, color: C.accent2, fontFace: THEME.headFontFace, valign: "middle" });
    txt(s, d, x + 0.25, 2.85, w - 0.5, 2.0, { fontSize: 17 });
    txt(s, src, x + 0.25, 4.95, w - 0.5, 0.35, { fontSize: 11, italic: true, color: C.accent6 });
  });
  box(s, M, 5.75, CW, 0.75, C.text2);
  txt(s, "Kumar et al. (2026): la mayoría de los ataques a hospitales de 2016 a 2021 fueron ransomware que entró por phishing o por sistemas sin parches.", M + 0.3, 5.75, CW - 0.6, 0.75, { fontSize: 14, color: C.background1, valign: "middle" });
  s.addNotes("¿Por qué un hospital? Porque es un blanco frecuente. El ransomware es la principal amenaza para el sector salud en Europa. En Estados Unidos, la mayoría de los registros de salud expuestos se debió a fallas humanas, y el phishing fue la causa que más registros expuso. En España, casi el noventa y ocho por ciento del personal de salud encuestado usa solo contraseña. Y en un hospital italiano, solo el treinta y ocho por ciento resistió un correo de phishing personalizado.");

  // 6. Ecuador
  s = content("1. Introducción", "1. INTRODUCCIÓN · ANTECEDENTES EN ECUADOR", "En Ecuador hay normas, falta aplicarlas");
  txt(s, "Marco normativo", M, 1.6, 5.9, 0.4, { fontSize: 18, bold: true, color: C.accent1 });
  txt(s, "Lo que muestran los estudios ecuatorianos", 6.83, 1.6, 5.9, 0.4, { fontSize: 18, bold: true, color: C.accent2 });
  const leyes = [
    ["FaUserLock", "LOPDP (2021)", "Los datos de salud son categoría especial"],
    ["FaShieldAlt", "EGSI v3 (MINTEL, 2024)", "Seguridad de la información obligatoria en el sector público, basada en ISO 27001"],
    ["FaBalanceScale", "LOTAIP (2023)", "Obliga a publicar información, como el directorio del personal"],
  ];
  const estudios = [
    ["Brecha entre la normativa y su aplicación en instituciones públicas", "Ávila-Coello (2024)"],
    ["Mal uso de usuarios y contraseñas en historias clínicas digitales", "Ortega y Martínez (2024)"],
    ["En un hospital público, ningún aspecto de la privacidad supera el 50 % de aprobación", "Valdospin Sánchez et al. (2024)"],
  ];
  for (const [i, [ic, t, d]] of leyes.entries()) {
    const y = 2.15 + i * 1.45;
    box(s, M, y, 5.9, 1.25);
    await circleIcon(s, ic, M + 0.25, y + 0.25, 0.75);
    txt(s, [br(t, { bold: true, fontSize: 16, color: C.text2 }), run(d, { fontSize: 14 })], M + 1.2, y + 0.12, 4.55, 1.0, { valign: "middle" });
  }
  for (const [i, [d, src]] of estudios.entries()) {
    const y = 2.15 + i * 1.45;
    box(s, 6.83, y, 5.9, 1.25, C.accent2, { transparency: 90 });
    await circleIcon(s, "FaExclamationTriangle", 7.08, y + 0.25, 0.75, C.accent2);
    txt(s, [br(d, { fontSize: 14 }), run(src, { fontSize: 11, italic: true, color: C.accent6 })], 8.03, y + 0.12, 4.55, 1.0, { valign: "middle" });
  }
  s.addNotes("En Ecuador hay normas: la Ley de Protección de Datos trata los datos de salud como categoría especial, el EGSI es obligatorio en el sector público y la LOTAIP obliga a publicar información. Pero los estudios ecuatorianos muestran que falta llevarlas a la práctica, sobre todo en el manejo de contraseñas y de accesos a las historias clínicas.");

  // 7. Justificación y objetivos
  s = content("1. Introducción", "1. INTRODUCCIÓN · JUSTIFICACIÓN Y OBJETIVOS", "¿Por qué el Hospital Francisco de Orellana?");
  const porque = [
    ["FaHospital", "Relevancia", "Atiende las 24 horas a 209 653 beneficiarios"],
    ["FaFileAlt", "Datos públicos", "Publica información por la LOTAIP"],
    ["FaUsers", "Condiciones particulares", "2 personas de TIC, dependencia del MSP, clima amazónico"],
  ];
  for (const [i, [ic, t, d]] of porque.entries()) {
    const y = 1.7 + i * 1.55;
    await circleIcon(s, ic, M, y, 0.85);
    txt(s, [br(t, { bold: true, fontSize: 17, color: C.text2 }), run(d, { fontSize: 14 })], M + 1.1, y - 0.05, 4.0, 1.0, { valign: "middle" });
  }
  box(s, 6.2, 1.6, 6.53, 1.55, C.text2);
  txt(s, [br("OBJETIVO GENERAL", { bold: true, fontSize: 12, color: C.accent1, charSpacing: 1 }), run("Caracterizar el entorno tecnológico del HGFO y analizar sus riesgos de seguridad de la información, como base para un esquema integral de seguridad.", { fontSize: 15, color: C.background1 })], 6.45, 1.72, 6.05, 1.35);
  const objs = [
    ["Describir la organización e inventariar y clasificar sus activos (CIA)", "Actividad 1"],
    ["Relacionar activos, amenazas, vulnerabilidades y controles con ISO 27001/27002 y NIST CSF", "Actividad 2"],
    ["Construir y priorizar una matriz de riesgos", "Actividad 3"],
  ];
  objs.forEach(([d, a], i) => {
    const y = 3.4 + i * 1.05;
    box(s, 6.2, y, 6.53, 0.9);
    numCircle(s, i + 1, 6.4, y + 0.17, 0.56, C.accent1, C.background1, 16);
    txt(s, [br(d, { fontSize: 14 }), run(a, { fontSize: 11, bold: true, color: C.accent1 })], 7.15, y + 0.08, 5.45, 0.76, { valign: "middle" });
  });
  s.addNotes("Elegí este hospital porque atiende las veinticuatro horas a más de doscientos mil beneficiarios, publica datos por transparencia y tiene condiciones particulares. El objetivo es caracterizar su entorno tecnológico y analizar sus riesgos. Los tres objetivos específicos corresponden a las actividades uno, dos y tres.");

  // =====================================================================
  // 8. Sección Desarrollo
  s = divider("2. Desarrollo", "2", "Desarrollo", "Escenario · Ubicación · Procedimiento");
  s.addNotes("Paso al desarrollo.");

  // 9. Escenario y ética
  s = content("2. Desarrollo", "2. DESARROLLO · ESCENARIO Y UBICACIÓN", "Práctica de escritorio con datos públicos");
  const esc = [
    ["FaLaptop", "Escenario", "Escritorio (fuentes secundarias), sin acceso físico ni a sistemas"],
    ["FaMapMarkerAlt", "Ubicación del caso", "El Coca, cantón y provincia de Orellana"],
    ["FaDownload", "Fuentes", "Página del hospital (MSP) y Portal Nacional de Transparencia (LOTAIP, octubre 2026)"],
    ["FaTools", "Herramientas", "Python, Markdown, draw.io y SVG, Git y GitHub"],
  ];
  for (const [i, [ic, t, d]] of esc.entries()) {
    const x = M + (i % 2) * 3.85, y = 1.6 + Math.floor(i / 2) * 2.15, w = 3.6, h = 1.95;
    box(s, x, y, w, h);
    await circleIcon(s, ic, x + 0.25, y + 0.25, 0.6);
    txt(s, [br(t, { bold: true, fontSize: 16, color: C.text2 }), run(d, { fontSize: 13 })], x + 0.25, y + 0.95, w - 0.5, 0.95);
  }
  box(s, 8.4, 1.6, 4.33, 4.1, C.accent2, { transparency: 90 });
  await circleIcon(s, "FaUserShield", 8.65, 1.85, 0.75, C.accent2);
  txt(s, [
    br("Límites éticos", { bold: true, fontSize: 18, color: C.accent2 }),
    br("Sin escaneos ni pruebas sobre sistemas reales", { bullet: true, fontSize: 14, paraSpaceAfter: 6 }),
    br("Datos del personal usados solo como conteos, sin nombres", { bullet: true, fontSize: 14, paraSpaceAfter: 6 }),
    run("Lo que no es público se proyecta de forma ficticia", { bullet: true, fontSize: 14 }),
  ], 8.65, 2.8, 3.85, 2.8);
  txt(s, "Origen de cada dato:", M, 6.0, 2.3, 0.45, { fontSize: 14, bold: true, valign: "middle" });
  [["R", "real", C.accent1, 2.85], ["I", "inferido de plataformas del MSP", C.accent3, 4.6], ["P", "proyectado, ficticio", C.accent6, 8.4]].forEach(([k, d, col, x]) => {
    numCircle(s, k, x, 6.0, 0.45, col, C.background1, 14);
    txt(s, d, x + 0.55, 6.0, 2.7, 0.45, { fontSize: 14, valign: "middle" });
  });
  s.addNotes("Es una práctica de escritorio. Usé solo información pública: la página del hospital y los datos de transparencia de octubre de 2026. No hice ningún escaneo ni prueba sobre sistemas reales, y los datos del personal los usé solo como conteos. Cada dato lleva una marca: R si es real, I si es inferido y P si es proyectado de forma ficticia.");

  // 10. Procedimiento
  s = content("2. Desarrollo", "2. DESARROLLO · PROCEDIMIENTO", "El procedimiento tuvo cuatro fases");
  const fases = [
    ["FaDownload", "Levantamiento", "Descarga de los CSV de la LOTAIP con un script, filtrando el hospital", "Datos de personal y compras"],
    ["FaServer", "Actividad 1", "Caracterización, inventario, valoración CIA y diagrama", "52 activos y diagrama"],
    ["FaBook", "Actividad 2", "Conceptos, estándares, medidas y tabla de controles", "23 combinaciones activo–control"],
    ["FaChartBar", "Actividad 3", "Amenazas, perfiles, matriz de riesgos y priorización", "23 riesgos priorizados"],
  ];
  for (const [i, [ic, t, d, p]] of fases.entries()) {
    const w = 2.73, x = M + i * (w + 0.4), y = 1.65, h = 3.9;
    box(s, x, y, w, h);
    await circleIcon(s, ic, x + 0.25, y + 0.25, 0.75);
    txt(s, `Fase ${i + 1}`, x + 1.15, y + 0.3, 1.4, 0.3, { fontSize: 12, bold: true, color: C.accent1 });
    txt(s, t, x + 1.15, y + 0.58, 1.5, 0.4, { fontSize: 17, bold: true, color: C.text2 });
    txt(s, d, x + 0.25, y + 1.3, w - 0.5, 1.4, { fontSize: 14 });
    box(s, x + 0.2, y + h - 1.0, w - 0.4, 0.8, C.text2);
    txt(s, p, x + 0.35, y + h - 1.0, w - 0.7, 0.8, { fontSize: 13, bold: true, color: C.background1, valign: "middle" });
    if (i < 3) s.addShape(S.RIGHT_ARROW, { x: x + w + 0.08, y: y + h / 2 - 0.15, w: 0.24, h: 0.3, fill: { color: C.accent1 }, line: { type: "none" } });
  }
  source(s, "Método similar al de Emmanuel et al. (2024) y Alfitrah y Leegowo (2026) en hospitales públicos.", 5.85);
  s.addNotes("Trabajé en cuatro fases. Primero descargué con un script los archivos de transparencia y filtré los del hospital. Luego hice el inventario y el diagrama, después la tabla de controles y, al final, la matriz de riesgos. Es el mismo método que usan estudios recientes en hospitales públicos.");

  // =====================================================================
  // 11. Sección Resultados Actividad 1
  s = divider("3. Resultados · Actividad 1", "3", "Resultados · Actividad 1", "Caracterización del entorno organizacional y activos");
  s.addNotes("Resultados de la actividad uno: entorno y activos.");

  // 12. 1.1–1.2
  s = content("3. Resultados · Actividad 1", "1.1–1.2 · CONTEXTO Y CARACTERIZACIÓN", "Un hospital de 24 horas con dos personas en TIC");
  const tiles = [
    ["326", "servidores públicos [R]", C.background2, C.text2],
    ["2", "personas en TIC [R]", C.accent2, C.background1],
    ["209 653", "beneficiarios [R]", C.background2, C.text2],
    ["59", "camas de hospitalización [R]", C.background2, C.text2],
    ["18", "camas de emergencia [R]", C.background2, C.text2],
    ["14 · 2", "consultorios · quirófanos [R]", C.background2, C.text2],
  ];
  tiles.forEach(([n, d, fill, col], i) => {
    const x = M + (i % 2) * 2.85, y = 1.6 + Math.floor(i / 2) * 1.62, w = 2.65, h = 1.45;
    box(s, x, y, w, h, fill);
    txt(s, n, x + 0.2, y + 0.12, w - 0.4, 0.75, { fontSize: 32, bold: true, color: fill === C.accent2 ? C.background1 : C.accent1, fontFace: THEME.headFontFace, valign: "middle" });
    txt(s, d, x + 0.2, y + 0.88, w - 0.4, 0.45, { fontSize: 13, color: col });
  });
  const car = [
    ["Actividad principal", "Atención hospitalaria pública, 24 horas [R]"],
    ["Áreas", "Emergencia, hospitalización, consulta externa, quirófanos, laboratorio, imagenología, admisiones, administración [R]"],
    ["Servicios tecnológicos", "Correo hfo.gob.ec [R]; Wi-Fi, telefonía e impresión [P]"],
    ["Sistemas principales", "PRAS, Quipux, eSIGEF, Compras Públicas, agendamiento 171 [I]; LIS y PACS [P]"],
    ["Conectividad", "Internet y WAN al MSP, con enlace de respaldo [P]"],
    ["Necesidades de protección", "Datos de salud y continuidad de la emergencia"],
  ];
  s.addTable([tableHead(["Elemento (guía 1.2)", "En el hospital"]), ...car.map(([a, b]) => [{ text: a, options: { bold: true, color: C.text2 } }, b])], {
    x: 6.4, y: 1.6, w: 6.33, colW: [1.95, 4.38], fontSize: 13, color: C.text1, valign: "middle",
    border: { type: "solid", pt: 0.75, color: "DCE7E5" }, margin: 0.06,
  });
  s.addNotes("El hospital atiende las veinticuatro horas, con dieciocho camas de emergencia, cincuenta y nueve de hospitalización, catorce consultorios y dos quirófanos. Trabajan trescientos veintiséis servidores. Usa plataformas del Ministerio como PRAS y Quipux. Y un dato clave del directorio público: en tecnologías de la información hay solo dos personas.");

  // 13. 1.3 Activos
  s = content("3. Resultados · Actividad 1", "1.3 · IDENTIFICACIÓN DE ACTIVOS", "52 activos en las nueve categorías de la guía");
  const cats = [
    ["FaDesktop", "Equipos informáticos", "~90 estaciones, laptops, impresoras, tokens de firma"],
    ["FaServer", "Servidores", "Dominio y archivos, LIS y PACS, NAS de respaldos"],
    ["FaDatabase", "Bases de datos", "Historias clínicas, resultados de laboratorio, imágenes"],
    ["FaGlobe", "Aplicaciones web", "PRAS, Quipux, eSIGEF, SERCOP, agendamiento 171"],
    ["FaKey", "Autenticación", "Cuentas de dominio y correo, credenciales MSP, privilegiadas"],
    ["FaFileMedical", "Información sensible", "Datos de admisión, transfusiones, primera acogida"],
    ["FaNetworkWired", "Redes LAN e inalámbricas", "Firewall, switches, VLAN, Wi-Fi de personal e invitados"],
    ["FaMobileAlt", "Dispositivos móviles", "Tablets y móviles del personal"],
    ["FaCloud", "Servicios en la nube", "Plataformas del MSP, rastreo satelital, proveedores"],
  ];
  for (const [i, [ic, t, d]] of cats.entries()) {
    const w = 3.91, x = M + (i % 3) * (w + 0.2), y = 1.6 + Math.floor(i / 3) * 1.5, h = 1.35;
    box(s, x, y, w, h);
    await circleIcon(s, ic, x + 0.2, y + 0.3, 0.72);
    txt(s, [br(t, { bold: true, fontSize: 15, color: C.text2 }), run(d, { fontSize: 13 })], x + 1.1, y + 0.1, w - 1.25, h - 0.2, { valign: "middle" });
  }
  txt(s, "Origen:", M, 6.2, 0.9, 0.4, { fontSize: 14, bold: true, valign: "middle" });
  [["19", "reales [R]", C.accent1], ["12", "inferidos [I]", C.accent3], ["21", "proyectados [P]", C.accent6]].forEach(([n, d, col], i) => {
    const x = 1.5 + i * 2.6;
    numCircle(s, n, x, 6.15, 0.5, col, C.background1, 14);
    txt(s, d, x + 0.6, 6.15, 1.9, 0.5, { fontSize: 14, valign: "middle" });
  });
  txt(s, "Inventario completo en el Anexo B", 9.3, 6.15, 3.43, 0.5, { fontSize: 12, italic: true, color: C.accent6, align: "right", valign: "middle" });
  s.addNotes("Identifiqué cincuenta y dos activos en las nueve categorías que pide la guía: equipos, servidores, bases de datos, aplicaciones web, autenticación, información sensible, redes, móviles y servicios en la nube.");

  // 14. 1.4 Clasificación
  s = content("3. Resultados · Actividad 1", "1.4 · CLASIFICACIÓN CIA", "El 54 % de los activos tiene criticidad alta");
  const catL = ["Información", "Aplicaciones", "Servidores y equipos", "Red y comunicaciones", "Autenticación", "Nube y terceros", "Infraestructura física", "Personas"];
  s.addChart(pres.charts.BAR, [
    { name: "Alta", labels: catL, values: [7, 4, 8, 2, 3, 1, 1, 2] },
    { name: "Media", labels: catL, values: [5, 6, 2, 4, 0, 2, 3, 0] },
    { name: "Baja", labels: catL, values: [1, 0, 1, 0, 0, 0, 0, 0] },
  ], {
    x: M, y: 1.55, w: 7.7, h: 5.0, barDir: "bar", barGrouping: "stacked", barGapWidthPct: 45,
    chartColors: [HEX.accent2, HEX.accent3, HEX.accent5],
    showValue: true, dataLabelPosition: "ctr", dataLabelColor: "FFFFFF", dataLabelFontSize: 12, dataLabelFontBold: true, dataLabelFormatCode: "#;;", dataLabelFontFace: "+mn-lt",
    catAxisOrientation: "maxMin", catAxisLabelFontSize: 13, catAxisLabelColor: HEX.dk1, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false,
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "t", legendFontSize: 13, legendFontFace: "+mn-lt", legendColor: HEX.dk1,
    showTitle: true, title: "Activos por categoría y criticidad", titleFontSize: 14, titleColor: HEX.dk2, titleFontFace: "+mn-lt",
  });
  box(s, 8.65, 1.6, 4.08, 2.3, C.accent2);
  txt(s, [br("54 %", { fontSize: 54, bold: true, color: C.background1, fontFace: THEME.headFontFace }), run("28 de 52 activos con criticidad alta", { fontSize: 15, color: C.background1 })], 8.9, 1.75, 3.6, 2.0, { valign: "middle" });
  box(s, 8.65, 4.1, 4.08, 2.45);
  txt(s, [
    br("Cómo se valoró", { bold: true, fontSize: 15, color: C.text2 }),
    br("C, I y D de 1 a 3; criticidad = C + I + D", { fontSize: 13, paraSpaceAfter: 4 }),
    br("Alta 8–9 · Media 6–7 · Baja 3–5", { fontSize: 13, paraSpaceAfter: 8 }),
    br("Valor máximo (9)", { bold: true, fontSize: 13, color: C.accent2 }),
    run("Datos de salud, respaldos, PRAS, LIS, servidores, firewall, cuentas privilegiadas y equipo TIC", { fontSize: 13 }),
  ], 8.9, 4.25, 3.6, 2.2);
  s.addNotes("Cada activo se valoró de uno a tres en confidencialidad, integridad y disponibilidad. Veintiocho, el cincuenta y cuatro por ciento, quedaron con criticidad alta. Los de valor máximo son los datos de salud, los respaldos y los sistemas clínicos.");

  // 15. 1.5 Diagrama
  s = content("3. Resultados · Actividad 1", "1.5 · DIAGRAMA DEL ENTORNO TECNOLÓGICO", "Red segmentada en seis VLAN");
  const diag = await sharp(SVG_DIAGRAMA, { density: 150 }).flatten({ background: "#ffffff" }).resize({ width: 2600 }).png().toBuffer();
  const dh = 5.35, dw = dh * 1700 / 965;
  s.addImage({ data: "image/png;base64," + diag.toString("base64"), x: (W - dw) / 2, y: 1.5, w: dw, h: dh, altText: "Diagrama del entorno tecnológico del hospital: zona externa, dos enlaces de Internet, cuarto de equipos y seis VLAN" });
  s.addNotes("Arriba, las plataformas del Ministerio y los terceros. Luego dos enlaces de Internet y el cuarto de equipos, con el firewall, el switch de núcleo y los servidores. Abajo, seis VLAN. Destaco la biomédica, aislada porque esos equipos suelen tener sistemas antiguos, y la de invitados, que solo sale a Internet. (Recorrer con el puntero de arriba hacia abajo.)");

  // =====================================================================
  // 16. Sección Actividad 2
  s = divider("3. Resultados · Actividad 2", "3", "Resultados · Actividad 2", "Fundamentos, modelos y estándares de seguridad");
  s.addNotes("Actividad dos: fundamentos y estándares.");

  // 17. 2.1 Conceptos
  s = content("3. Resultados · Actividad 2", "2.1 · CONCEPTOS FUNDAMENTALES", "Cada concepto, con un ejemplo del hospital");
  const conceptos = [
    ["FaEyeSlash", "Confidencialidad", "Solo quien atiende al paciente ve su historia clínica"],
    ["FaCheckDouble", "Integridad", "Un grupo sanguíneo mal registrado causa una transfusión equivocada"],
    ["FaClock", "Disponibilidad", "Sin PRAS o sin Internet, emergencia no registra atenciones"],
    ["FaFingerprint", "Autenticación", "Una cuenta por persona, sin usuarios compartidos"],
    ["FaUserCheck", "Autorización", "Admisiones registra pacientes, pero no ve resultados"],
    ["FaHistory", "Trazabilidad", "Registro de quién validó o cambió cada resultado"],
    ["FaPenNib", "No repudio", "Firma electrónica de recetas y certificados"],
    ["FaSyncAlt", "Continuidad", "Formularios en papel cuando cae el sistema"],
  ];
  for (const [i, [ic, t, d]] of conceptos.entries()) {
    const w = 2.88, x = M + (i % 4) * (w + 0.2), y = 1.6 + Math.floor(i / 4) * 2.5, h = 2.3;
    box(s, x, y, w, h);
    await circleIcon(s, ic, x + 0.25, y + 0.25, 0.65);
    txt(s, [br(t, { bold: true, fontSize: 17, color: C.text2 }), run(d, { fontSize: 14 })], x + 0.25, y + 1.05, w - 0.5, 1.15);
  }
  s.addNotes("Cada concepto tiene un ejemplo en el hospital. Integridad: un grupo sanguíneo mal registrado puede causar una transfusión equivocada. No repudio: la firma electrónica de recetas. Continuidad: formularios en papel cuando cae el sistema.");

  // 18. 2.2 Estándares
  s = content("3. Resultados · Actividad 2", "2.2 · ESTÁNDARES Y BUENAS PRÁCTICAS", "Estándares y normativa aplicados al caso");
  const est = [
    ["ISO/IEC 27001:2022", "SGSI y gestión del riesgo; base del EGSI"],
    ["ISO/IEC 27002:2022", "Código de control en cada fila de la tabla 2.4"],
    ["NIST CSF 2.0", "Las 6 funciones cubiertas; Detectar y Recuperar son las más débiles"],
    ["Buenas prácticas de riesgo", "Matriz de probabilidad × impacto, con riesgo inherente y residual"],
    ["Políticas internas", "Uso aceptable, contraseñas, respaldo y clasificación [P]; se detallan en la Entrega 04"],
    ["Normativa nacional", "EGSI v3, LOPDP (datos de salud = categoría especial), LOTAIP"],
  ];
  s.addTable([tableHead(["Marco (guía 2.2)", "Aplicación al hospital"]), ...est.map(([a, b]) => [{ text: a, options: { bold: true, color: C.text2 } }, b])], {
    x: M, y: 1.6, w: 8.0, colW: [2.6, 5.4], fontSize: 14, color: C.text1, valign: "middle", rowH: 0.58,
    border: { type: "solid", pt: 0.75, color: "DCE7E5" }, margin: 0.08,
  });
  box(s, 8.95, 1.6, 3.78, 4.65, C.accent3, { transparency: 85 });
  await circleIcon(s, "FaBalanceScale", 9.2, 1.85, 0.75, C.accent3);
  txt(s, [
    br("La paradoja de la LOTAIP", { bold: true, fontSize: 17, color: C.text2 }),
    run("La ley obliga a publicar el directorio con los correos del personal. Esa misma lista le sirve a un atacante para preparar phishing dirigido.", { fontSize: 14 }),
  ], 9.2, 2.8, 3.3, 3.3);
  s.addNotes("Relacioné el caso con ISO 27001 y 27002, con NIST 2.0, con las buenas prácticas de gestión del riesgo y con la normativa nacional. Hay una paradoja: la LOTAIP obliga a publicar los correos del personal, y eso también le sirve a un atacante.");

  // 19. 2.3 Medidas
  s = content("3. Resultados · Actividad 2", "2.3 · MEDIDAS DE SEGURIDAD", "Diez medidas físicas y lógicas para el caso");
  const medidas = [
    ["FaDoorClosed", "Control de acceso físico", "Cerradura con registro y cámara en el cuarto de equipos", "Física"],
    ["FaBolt", "Protección de equipos", "UPS y generador, climatización, racks elevados por lluvias", "Física"],
    ["FaHdd", "Copias de seguridad", "Regla 3-2-1 con copia fuera de línea y prueba trimestral", "Lógica"],
    ["FaVirus", "Antivirus o EDR", "EDR en estaciones y servidores", "Lógica"],
    ["FaSyncAlt", "Actualización de sistemas", "Parches mensuales; inventario de versiones biomédicas", "Lógica"],
    ["FaKey", "Gestión de contraseñas", "Contraseña robusta y MFA en accesos remotos y privilegiados", "Lógica"],
    ["FaUserCog", "Políticas de usuarios", "Cuentas personales; sin administrador local", "Lógica"],
    ["FaClipboardList", "Registro de eventos", "Logs y revisión de accesos a datos sensibles", "Lógica"],
    ["FaProjectDiagram", "Segmentación de red", "VLAN clínica, administrativa, biomédica e invitados", "Lógica"],
    ["FaLock", "Cifrado de información", "Discos de laptops, respaldos y carpeta de primera acogida", "Lógica"],
  ];
  for (const [i, [ic, t, d, tipo]] of medidas.entries()) {
    const w = 5.96, x = M + (i % 2) * (w + 0.21), y = 1.55 + Math.floor(i / 2) * 1.0, h = 0.88;
    const fis = tipo === "Física";
    box(s, x, y, w, h, fis ? C.accent3 : C.background2, fis ? { transparency: 85 } : {});
    await circleIcon(s, ic, x + 0.15, y + 0.16, 0.56, fis ? C.accent3 : C.accent1);
    txt(s, [br(t, { bold: true, fontSize: 14, color: C.text2 }), run(d, { fontSize: 13 })], x + 0.85, y + 0.06, w - 1.95, h - 0.12, { valign: "middle" });
    txt(s, tipo, x + w - 1.0, y + 0.06, 0.85, h - 0.12, { fontSize: 11, bold: true, color: fis ? C.accent3 : C.accent1, align: "right", valign: "middle" });
  }
  s.addNotes("Propuse las diez medidas que pide la guía, adaptadas al hospital. Por ejemplo: control de acceso al cuarto de equipos, respaldos tres-dos-uno con una copia fuera de línea, autenticación multifactor, segmentación en VLAN y cifrado de laptops y respaldos.");

  // 20. 2.4 Tabla
  s = content("3. Resultados · Actividad 2", "2.4 · TABLA ACTIVO–AMENAZA–CONTROL (EXTRACTO DE 23 FILAS)", "Activo, amenaza, vulnerabilidad y control");
  const filas = [
    ["Historias clínicas", "Acceso indebido interno", "Cuentas compartidas, sesión abierta", "Violación de privacidad, sanción LOPDP", "Cuenta personal, bloqueo de pantalla, revisión de accesos", "5.15, 8.5 · PR.AA"],
    ["Estaciones y servidor", "Ransomware", "Admin local, sin parches", "Paraliza la atención", "EDR, parches, capacitación", "8.7, 8.8 · PR.PS"],
    ["Credenciales", "Phishing dirigido", "Correos públicos [R], sin MFA", "Acceso a correo y PRAS", "MFA, simulacros", "8.5, 6.3 · PR.AA"],
    ["Respaldos", "Cifrado o falla", "NAS en la misma red, sin pruebas", "No se recuperan sistemas", "3-2-1, copia inmutable", "8.13 · RC.RP"],
    ["Equipos biomédicos", "Malware", "SO sin soporte, red plana", "Equipo fuera de servicio", "VLAN biomédica aislada", "8.22 · PR.IR"],
    ["Medicina transfusional", "Caída del sistema", "Sin contingencia manual", "Riesgo para la vida", "Procedimiento en papel, UPS", "5.29 · RC.RP"],
    ["Equipo TIC", "Incidente nocturno", "2 personas [R]", "Respuesta tardía", "Procedimientos, guardia, apoyo zonal", "5.24 · RS.MA"],
  ];
  s.addTable([tableHead(["Activo", "Amenaza", "Vulnerabilidad", "Impacto", "Control", "ISO 27002 · NIST"]), ...filas.map((r) => r.map((c, j) => (j === 0 ? { text: c, options: { bold: true, color: C.text2 } } : j === 4 ? { text: c, options: { color: C.accent1, bold: true } } : c)))], {
    x: M, y: 1.55, w: CW, colW: [1.75, 1.75, 2.3, 2.2, 2.6, 1.53], fontSize: 12, color: C.text1, valign: "middle",
    border: { type: "solid", pt: 0.75, color: "DCE7E5" }, margin: 0.05,
  });
  source(s, "Vulnerabilidades supuestas para el caso de estudio, no hallazgos sobre el hospital real. Tabla completa (23 filas) en el Anexo D.");
  s.addNotes("La tabla tiene veintitrés filas; aquí hay un extracto. Por ejemplo, las credenciales: la amenaza es el phishing dirigido; la vulnerabilidad, que los correos son públicos y no hay autenticación multifactor; el impacto, el acceso al correo y a PRAS; y el control, autenticación multifactor y simulacros, con su código ISO y su función NIST. Las vulnerabilidades son supuestas para el caso.");

  // =====================================================================
  // 21. Sección Actividad 3
  s = divider("3. Resultados · Actividad 3", "3", "Resultados · Actividad 3", "Gestión del riesgo, amenazas y vulnerabilidades");
  s.addNotes("Actividad tres: gestión del riesgo.");

  // 22. 3.1 Amenazas
  s = content("3. Resultados · Actividad 3", "3.1 · AMENAZAS DE LA GUÍA", "Las 11 amenazas de la guía, en el hospital");
  const amen = [
    ["FaVirus", "Malware", "Externa", "Ransomware en estaciones, servidores y biomédicos", "R02 R03 R06"],
    ["FaFish", "Phishing", "Externa", "Correos dirigidos al personal (correos públicos)", "R09"],
    ["FaUserSecret", "Accesos no autorizados", "Int./ext.", "Historias ajenas, cuarto de equipos, red", "R01 R14–R16"],
    ["FaTrashAlt", "Pérdida de información", "Int./ext.", "Respaldos fallidos, USB, robo de laptops", "R03 R08 R23"],
    ["FaKey", "Robo de credenciales", "Externa", "Phishing, contraseñas compartidas", "R09 R10"],
    ["FaPhoneAlt", "Ingeniería social", "Externa", "Llamadas o correos que piden datos", "R09 R22"],
    ["FaUserTimes", "Errores humanos", "Interna", "Datos mal registrados, envíos por error", "R04 R22"],
    ["FaCogs", "Fallas de configuración", "Interna", "Firewall permisivo, puertos activos", "R13 R15"],
    ["FaGlobe", "Ataques a servicios web", "Externa", "Correo, VPN, interfaces del LIS y PACS", "R13 R19"],
    ["FaDatabase", "Ataques a bases de datos", "Ext./int.", "Bases del LIS y del PACS", "R04 R06"],
    ["FaWifi", "Interceptación inalámbrica", "Externa", "Wi-Fi sin aislar o con clave compartida", "R14"],
  ];
  for (const [i, [ic, t, tipo, d, r]] of amen.entries()) {
    const w = 2.88, x = M + (i % 4) * (w + 0.2), y = 1.55 + Math.floor(i / 4) * 1.65, h = 1.5;
    box(s, x, y, w, h);
    await circleIcon(s, ic, x + 0.15, y + 0.15, 0.5, C.accent2);
    txt(s, [br(t, { bold: true, fontSize: 13, color: C.text2 }), run(`${tipo} · ${r}`, { fontSize: 11, color: C.accent1, bold: true })], x + 0.75, y + 0.1, w - 0.85, 0.6, { valign: "middle" });
    txt(s, d, x + 0.15, y + 0.78, w - 0.3, 0.65, { fontSize: 13 });
  }
  { const w = 2.88, x = M + 3 * (w + 0.2), y = 1.55 + 2 * 1.65; box(s, x, y, w, 1.5, C.text2);
    txt(s, [br("Se profundizan después", { bold: true, fontSize: 14, color: C.background1 }), br("Web → Entrega 02", { fontSize: 13, color: C.background2 }), br("Bases de datos → Entrega 03", { fontSize: 13, color: C.background2 }), run("Inalámbrica → Entrega 04", { fontSize: 13, color: C.background2 })], x + 0.2, y + 0.12, w - 0.4, 1.3, { valign: "middle" }); }
  s.addNotes("Las once amenazas que lista la guía están presentes en el hospital, desde el malware y el phishing hasta los errores humanos. Los ataques web, a bases de datos y a redes inalámbricas se profundizarán en las entregas dos, tres y cuatro.");

  // 23. 3.2 Perfiles
  s = content("3. Resultados · Actividad 3", "3.2 · PERFILES DE ATACANTE", "Siete perfiles de atacante");
  const perf = [
    ["FaUser", "Usuario interno negligente", "Descuido o prisa", "Comparte su contraseña, deja la sesión abierta, cae en phishing", "Más frecuente"],
    ["FaUserNinja", "Usuario interno malintencionado", "Curiosidad, venganza, dinero", "Mira, copia o altera historias clínicas con su acceso", ""],
    ["FaUserSecret", "Atacante externo", "Entrar a la red", "Usa el Wi-Fi, un puerto libre o una regla mal configurada", ""],
    ["FaSkullCrossbones", "Ciberdelincuente", "Dinero", "Phishing → ransomware → cifra equipos y respaldos → extorsión", "Más peligroso"],
    ["FaRobot", "Bot automatizado", "Víctimas fáciles a gran escala", "Escanea servicios expuestos y prueba contraseñas comunes", ""],
    ["FaBriefcase", "Competidor desleal", "Ventaja comercial", "Poco aplicable: un proveedor que busca información de compras", ""],
    ["FaWalking", "Actor oportunista", "Robo, red gratis", "Roba una laptop o entra al Wi-Fi de invitados", ""],
  ];
  txt(s, [run("Perfil", { bold: true })], M + 0.75, 1.5, 3.2, 0.3, { fontSize: 12, color: C.accent6 });
  txt(s, "Motivación", 4.65, 1.5, 2.6, 0.3, { fontSize: 12, bold: true, color: C.accent6 });
  txt(s, "Cómo actuaría contra el hospital", 7.35, 1.5, 4.0, 0.3, { fontSize: 12, bold: true, color: C.accent6 });
  for (const [i, [ic, t, mot, act, tag]] of perf.entries()) {
    const y = 1.85 + i * 0.66, h = 0.58;
    const fill = tag === "Más peligroso" ? C.accent2 : tag === "Más frecuente" ? C.accent3 : C.background2;
    box(s, M, y, CW, h, fill, tag ? { transparency: 85 } : {});
    await circleIcon(s, ic, M + 0.12, y + 0.07, 0.44, tag === "Más peligroso" ? C.accent2 : tag === "Más frecuente" ? C.accent3 : C.text2);
    txt(s, t, M + 0.75, y, 3.25, h, { fontSize: 14, bold: true, color: C.text2, valign: "middle" });
    txt(s, mot, 4.65, y, 2.6, h, { fontSize: 13, valign: "middle" });
    txt(s, act, 7.35, y, tag ? 4.0 : 5.3, h, { fontSize: 13, valign: "middle" });
    if (tag) txt(s, tag, 11.4, y, 1.2, h, { fontSize: 11, bold: true, color: tag === "Más peligroso" ? C.accent2 : C.accent3, align: "right", valign: "middle" });
  }
  source(s, "Además: hacktivista y amenazas no humanas (cortes eléctricos, calor, inundación). Detalle en el Anexo E.");
  s.addNotes("Caractericé los siete perfiles de la guía. El más peligroso es el ciberdelincuente, que busca dinero con ransomware. El más frecuente es el usuario interno negligente, que comparte su contraseña o cae en phishing. El competidor desleal casi no aplica a un hospital público.");

  // 24. 3.3 Mapa de calor (nativo)
  s = content("3. Resultados · Actividad 3", "3.3 · MATRIZ DE RIESGOS Y MAPA DE CALOR", "12 de 23 riesgos son críticos sin controles");
  const inh = { "5,3": "R22", "5,4": "R09", "4,4": "R01 R12\nR17 R21", "4,5": "R02", "3,4": "R08 R11 R14\nR19 R20 R23", "3,5": "R03 R05 R06\nR10 R13", "2,4": "R15", "2,5": "R04 R07\nR16 R18" };
  const res = { "3,2": "R19 R22", "3,3": "R09 R21", "2,2": "R23", "2,3": "R05 R12\nR17", "2,4": "R01 R02 R06\nR08 R11 R13", "1,4": "R14 R15\nR18 R20", "1,5": "R03 R04 R07\nR10 R16" };
  const lvl = (v) => (v >= 15 ? C.accent2 : v >= 10 ? C.accent3 : v >= 5 ? C.accent4 : C.accent5);
  function heat(x0, title, data) {
    const cw = 1.02, ch = 0.74, gx = x0 + 0.55, gy = 2.0;
    txt(s, title, gx, 1.5, cw * 5, 0.4, { fontSize: 16, bold: true, color: C.text2, align: "center", valign: "middle" });
    txt(s, "Probabilidad", x0 - 0.2, gy + 1.2, 0.35, 1.3, { fontSize: 11, bold: true, color: C.accent6, vert: "vert270", align: "center", valign: "middle" });
    for (let p = 5; p >= 1; p--) {
      const y = gy + (5 - p) * ch;
      txt(s, String(p), x0 + 0.2, y, 0.3, ch, { fontSize: 12, bold: true, color: C.accent6, align: "center", valign: "middle" });
      for (let im = 1; im <= 5; im++) {
        const x = gx + (im - 1) * cw, v = p * im, ids = data[`${p},${im}`];
        s.addShape(S.RECTANGLE, { x, y, w: cw - 0.04, h: ch - 0.04, fill: { color: lvl(v), transparency: ids ? 0 : 55 }, line: { type: "none" } });
        txt(s, String(v), x + cw - 0.4, y + 0.02, 0.32, 0.2, { fontSize: 9, color: C.text1, align: "right" });
        if (ids) txt(s, ids, x + 0.02, y + 0.16, cw - 0.08, ch - 0.22, { fontSize: 10, bold: true, color: C.text1, align: "center", valign: "middle" });
      }
    }
    for (let im = 1; im <= 5; im++) txt(s, String(im), gx + (im - 1) * cw, gy + 5 * ch, cw, 0.25, { fontSize: 12, bold: true, color: C.accent6, align: "center" });
    txt(s, "Impacto", gx, gy + 5 * ch + 0.25, cw * 5, 0.25, { fontSize: 11, bold: true, color: C.accent6, align: "center" });
  }
  heat(M + 0.05, "Riesgo inherente (sin controles)", inh);
  heat(6.95, "Riesgo residual (con controles)", res);
  [["Bajo 1–4", C.accent5], ["Medio 5–9", C.accent4], ["Alto 10–14", C.accent3], ["Crítico 15–25", C.accent2]].forEach(([t, col], i) => {
    const x = 1.2 + i * 1.75;
    s.addShape(S.RECTANGLE, { x, y: 6.35, w: 0.25, h: 0.25, fill: { color: col }, line: { type: "none" } });
    txt(s, t, x + 0.35, 6.3, 1.6, 0.35, { fontSize: 12, valign: "middle" });
  });
  txt(s, "Riesgo = P × I · Matriz completa en el Anexo E", 9.2, 6.3, 3.53, 0.35, { fontSize: 11, italic: true, color: C.accent6, align: "right", valign: "middle" });
  s.addNotes("La matriz valora cada riesgo por probabilidad e impacto, de uno a cinco. (Señalar el mapa izquierdo.) Sin controles, doce de veintitrés riesgos son críticos; los más altos, con veinte puntos, son el ransomware y el phishing. (Señalar el derecho.) Con los controles propuestos, todos bajan a la zona amarilla o verde.");

  // 25. 3.4 Priorización
  s = content("3. Resultados · Actividad 3", "3.4 · PRIORIZACIÓN Y TIPO DE CONTROL", "Qué atender primero y con qué control");
  const hor = [
    ["Inmediato · 0–3 meses", "12 críticos", "R02, R09 (20) · R01, R12, R17, R21 (16) · R03, R05, R06, R10, R13, R22 (15)", "Ransomware, phishing, accesos indebidos, Internet, energía, equipo TIC", C.accent2, C.background1],
    ["Corto plazo · 3–6 meses", "10 altos", "R04, R07, R08, R11, R14, R16, R18, R19, R20, R23", "Fuga por USB, firma, Wi-Fi, cuarto de equipos", C.accent3, C.background1],
    ["Planificado · 6–12 meses", "1 medio", "R15", "Puertos de red libres", C.accent4, C.text1],
  ];
  hor.forEach(([t, n, ids, ej, fill, col], i) => {
    const w = 3.91, x = M + i * (w + 0.2), y = 1.55, h = 2.6;
    box(s, x, y, w, h, fill);
    txt(s, [br(t, { fontSize: 14, bold: true, color: col }), br(n, { fontSize: 30, bold: true, color: col, fontFace: THEME.headFontFace }), br(ids, { fontSize: 14, color: col, paraSpaceAfter: 8 }), run(ej, { fontSize: 14, italic: true, color: col })], x + 0.25, y + 0.15, w - 0.5, h - 0.3);
  });
  const tipos = [
    ["FaShieldAlt", "Preventivo", "MFA, EDR y parches, VLAN y firewall, capacitación"],
    ["FaFirstAid", "Correctivo", "Respaldos 3-2-1, contingencia en papel, enlace de respaldo"],
    ["FaEye", "De monitoreo", "Revisión de accesos, registro de cuentas privilegiadas, sensores y alertas"],
  ];
  for (const [i, [ic, t, d]] of tipos.entries()) {
    const w = 3.91, x = M + i * (w + 0.2), y = 4.4, h = 1.95;
    box(s, x, y, w, h);
    await circleIcon(s, ic, x + 0.25, y + 0.25, 0.65);
    txt(s, t, x + 1.05, y + 0.25, w - 1.3, 0.65, { fontSize: 17, bold: true, color: C.text2, valign: "middle" });
    txt(s, d, x + 0.25, y + 1.0, w - 0.5, 0.85, { fontSize: 15 });
  }
  s.addNotes("Los doce riesgos críticos requieren atención inmediata, en los próximos tres meses: ransomware, phishing, acceso indebido a historias, caída de Internet, energía y el equipo de TI. Los diez altos van a corto plazo. Los controles se combinan: preventivos como la autenticación multifactor, correctivos como los respaldos y de monitoreo como la revisión de accesos.");

  // 26. Antes y después
  s = content("3. Resultados · Actividad 3", "3.4 · RIESGO INHERENTE FRENTE A RESIDUAL", "Con controles, ningún riesgo queda crítico");
  s.addChart(pres.charts.BAR, [
    { name: "Inherente (sin controles)", labels: ["Crítico", "Alto", "Medio", "Bajo"], values: [12, 10, 1, 0] },
    { name: "Residual (con controles)", labels: ["Crítico", "Alto", "Medio", "Bajo"], values: [0, 0, 18, 5] },
  ], {
    x: M, y: 1.55, w: 7.3, h: 4.95, barDir: "col", barGapWidthPct: 60,
    chartColors: [HEX.accent2, HEX.accent1],
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: HEX.dk1, dataLabelFontSize: 13, dataLabelFontBold: true, dataLabelFontFace: "+mn-lt",
    catAxisLabelFontSize: 14, catAxisLabelColor: HEX.dk1, catAxisLabelFontFace: "+mn-lt",
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "t", legendFontSize: 13, legendFontFace: "+mn-lt", legendColor: HEX.dk1,
    showTitle: true, title: "Número de riesgos por nivel (23 riesgos)", titleFontSize: 14, titleColor: HEX.dk2, titleFontFace: "+mn-lt",
  });
  [["12 → 0", "riesgos críticos", C.accent2], ["10 → 0", "riesgos altos", C.accent3]].forEach(([n, d, col], i) => {
    const y = 1.6 + i * 1.55;
    box(s, 8.3, y, 4.43, 1.35);
    txt(s, n, 8.55, y + 0.1, 2.3, 1.15, { fontSize: 34, bold: true, color: col, fontFace: THEME.headFontFace, valign: "middle" });
    txt(s, d, 10.85, y + 0.1, 1.8, 1.15, { fontSize: 16, valign: "middle" });
  });
  box(s, 8.3, 4.7, 4.43, 1.8, C.text2);
  txt(s, [br("Lo que queda", { bold: true, fontSize: 15, color: C.accent1 }), run("Los residuales más altos, R09 phishing y R21 equipo TIC (9), dependen de las personas: requieren monitoreo continuo.", { fontSize: 14, color: C.background1 })], 8.55, 4.82, 3.95, 1.6);
  s.addNotes("En números: de doce riesgos críticos pasamos a cero, y de diez altos también a cero. Los que siguen en nivel medio dependen de las personas y de terceros, por eso necesitan monitoreo continuo.");

  // =====================================================================
  // 27. Sección Conclusiones
  s = divider("4. Conclusiones", "4", "Conclusiones", "Hallazgos según los objetivos");
  s.addNotes("Paso a las conclusiones.");

  // 28. Conclusiones
  s = content("4. Conclusiones", "4. CONCLUSIONES", "Conclusiones según los objetivos");
  const concl = [
    ["Objetivo 1 · Entorno y activos", "El 54 % de los 52 activos es de criticidad alta; los datos de salud son los más valiosos, y el hospital depende de plataformas del MSP que no controla."],
    ["Objetivo 2 · Estándares y controles", "ISO 27002 y NIST CSF 2.0 permitieron asignar un control a cada amenaza; Detectar y Recuperar son las funciones más débiles."],
    ["Objetivo 3 · Riesgos", "De 12 riesgos críticos se pasa a 0. Ransomware y phishing encabezan, como reporta la literatura (ENISA, 2023; Yeo y Banfield, 2022)."],
    ["Hallazgo transversal", "Dos personas de TIC para un hospital de 24 horas agravan todos los riesgos: ningún control funciona sin personas que lo operen."],
  ];
  concl.forEach(([t, d], i) => {
    const w = 5.96, x = M + (i % 2) * (w + 0.21), y = 1.6 + Math.floor(i / 2) * 2.45, h = 2.25;
    const last = i === 3;
    box(s, x, y, w, h, last ? C.text2 : C.background2);
    numCircle(s, i + 1, x + 0.25, y + 0.25, 0.65, last ? C.accent2 : C.accent1);
    txt(s, t, x + 1.1, y + 0.25, w - 1.35, 0.65, { fontSize: 17, bold: true, color: last ? C.background1 : C.text2, valign: "middle" });
    txt(s, d, x + 0.25, y + 1.05, w - 0.5, 1.1, { fontSize: 14, color: last ? C.background1 : C.text1 });
  });
  s.addNotes("Uno: más de la mitad de los activos es de criticidad alta, y los datos de salud son los más valiosos. Dos: los estándares permitieron asignar un control a cada amenaza, pero la detección y la recuperación son lo más débil. Tres: los riesgos críticos bajan de doce a cero, y el ransomware y el phishing encabezan, como reporta la literatura. Y cuatro: dos personas de TI para un hospital de veinticuatro horas agravan todos los riesgos, porque ningún control funciona sin personas que lo operen.");

  // 29. Bibliografía
  pres.addSection({ title: "5–6. Bibliografía y anexos" });
  s = content("5–6. Bibliografía y anexos", "5. BIBLIOGRAFÍA (APA 7, SELECCIÓN)", "Bibliografía");
  const refs = [
    "Ahouanmenou, S., Van Looy, A., & Poels, G. (2022). Information security and privacy in hospitals. Informatics for Health and Social Care. https://doi.org/10.1080/17538157.2022.2049274",
    "Alfitrah, D. A., & Leegowo, N. (2026). Risk assessment of healthcare information systems in Indonesian regional government hospitals using ISO 27001:2022. Journal of Computer Science. https://doi.org/10.3844/jcssp.2026.778.786",
    "Asamblea Nacional del Ecuador. (2021). Ley Orgánica de Protección de Datos Personales. Registro Oficial Suplemento 459.",
    "Ávila-Coello, A. A. (2024). Seguridad de la información en instituciones públicas: Desafíos y buenas prácticas en el contexto ecuatoriano. JESSR, 4(2). https://doi.org/10.55813/gaea/jessr/v4/n2/96",
    "European Union Agency for Cybersecurity. (2023). ENISA threat landscape: Health sector.",
    "Herrera Montano, I., et al. (2025). Security practices and insider threats in Spanish healthcare centers. International Journal of Medical Informatics. https://doi.org/10.1016/j.ijmedinf.2025.106107",
    "International Organization for Standardization. (2022a, 2022b). ISO/IEC 27001:2022 e ISO/IEC 27002:2022.",
    "National Institute of Standards and Technology. (2024). The NIST Cybersecurity Framework (CSF) 2.0. https://doi.org/10.6028/NIST.CSWP.29",
    "Ortega, F., & Martínez, J. A. (2024). Confidencialidad en las historias clínicas digitales. Resistances, 5(10). https://doi.org/10.46652/resistances.v5i10.179",
    "Rizzoni, F., et al. (2022). Phishing simulation exercise in a large hospital: A case study. Digital Health, 8. https://doi.org/10.1177/20552076221081716",
    "Yeo, L. H., & Banfield, J. (2022). Human factors in electronic health records cybersecurity breach. Perspectives in Health Information Management, 19(Spring), 1i.",
  ];
  const col = (arr) => arr.map((r, i) => ({ text: r, options: { breakLine: i < arr.length - 1, paraSpaceAfter: 7, indentLevel: 0 } }));
  txt(s, col(refs.slice(0, 6)), M, 1.55, 5.95, 4.9, { fontSize: 12 });
  txt(s, col(refs.slice(6)), 6.78, 1.55, 5.95, 4.9, { fontSize: 12 });
  source(s, "Lista completa (25 referencias, 2021–2026) en el informe de avance.");
  s.addNotes("Todas las fuentes son de los últimos cinco años y están en formato APA 7. La lista completa está en el informe.");

  // 30. Anexos
  s = content("5–6. Bibliografía y anexos", "6. ANEXOS", "Anexos del informe");
  const anexos = [
    ["A", "Levantamiento de información pública (LOTAIP)"],
    ["B", "Inventario y clasificación CIA de 52 activos"],
    ["C", "Diagrama del entorno tecnológico (draw.io editable)"],
    ["D", "Conceptos, estándares, medidas y tabla activo–amenaza–control"],
    ["E", "Amenazas, perfiles, matriz de riesgos y mapa de calor"],
    ["F", "Scripts de levantamiento, diagrama y matriz"],
    ["G", "Enlace al video de la entrega"],
    ["H", "Sustento científico de riesgos y controles (13 estudios)"],
  ];
  anexos.forEach(([k, d], i) => {
    const w = 2.88, x = M + (i % 4) * (w + 0.2), y = 1.6 + Math.floor(i / 4) * 2.35, h = 2.15;
    box(s, x, y, w, h);
    numCircle(s, k, x + 0.25, y + 0.25, 0.7, C.text2, C.background1, 22);
    txt(s, d, x + 0.25, y + 1.1, w - 0.5, 0.95, { fontSize: 14 });
  });
  source(s, "Repositorio: entregas/entrega-01-fundamentos-y-riesgos/", 6.45);
  s.addNotes("Las matrices, los diagramas, los scripts y el sustento científico están en los anexos y en el repositorio.");

  // 31. Gracias
  s = pres.addSlide({ masterName: "PORTADA", sectionTitle: "5–6. Bibliografía y anexos" });
  await circleIcon(s, "FaShieldAlt", 10.2, 2.4, 2.3, C.accent1);
  txt(s, "Gracias", M, 2.2, 9, 1.3, { fontSize: 60, bold: true, color: C.background1, fontFace: THEME.headFontFace, valign: "middle" });
  txt(s, [br("Próxima entrega", { fontSize: 14, bold: true, color: C.accent1 }), run("Seguridad del sistema web (OWASP) en un laboratorio controlado", { fontSize: 20, color: C.background2 })], M, 3.7, 9, 1.0);
  txt(s, "Dina Tanguila · Seguridad Informática · Universidad Estatal Amazónica", M, 5.6, 9, 0.4, { fontSize: 14, color: C.background2 });
  s.addNotes("En la próxima entrega analizaré la seguridad del sistema web con OWASP. Gracias por su atención.");

  await pres.writeFile({ fileName: OUT });
  const { applyTheme } = require(process.env.APPLY_THEME);
  await applyTheme(OUT, THEME);
  console.log("OK", OUT);
}

main().catch((e) => { console.error(e); process.exit(1); });
