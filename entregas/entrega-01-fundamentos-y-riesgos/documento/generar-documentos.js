// Genera, con el formato UEA del Anexo 2 (informe de prácticas del componente práctico-experimental):
//   documento/INFORME_AVANCE_01.docx           a partir de documento/informe-avance-entrega-01.md
//   evidencias/<nombre>.docx                    a partir de cada evidencia en Markdown
// Uso: node generar-documentos.js   (requiere los paquetes npm "docx" y "sharp")
// Los PDF se obtienen abriendo cada DOCX en Word: Archivo > Guardar como > PDF
// (en el informe, antes, clic derecho sobre el índice > Actualizar campos).

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, ImageRun, Table, TableRow, TableCell,
  WidthType, ShadingType, AlignmentType, HeadingLevel, PageOrientation, PageBreak, BorderStyle,
  Header, Footer, PageNumber, TableOfContents, LevelFormat, VerticalAlign,
  HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, TextWrappingType,
} = require("docx");

const DOC_DIR = __dirname;
const ENTREGA = path.resolve(DOC_DIR, "..");
const EVID = path.join(ENTREGA, "evidencias");
const REPO_ROOT = path.resolve(ENTREGA, "..", "..");
const GH = "https://github.com/Dinatang/-2627-SI-Tanguila-Dina/blob/main/";

// ---------- Datos de la entrega ----------
const DATOS = {
  estudiante: "Dina Tanguila",
  docente: "Ing. Edwin Gustavo Fernández Sánchez, Mgs.",
  nivel: "Séptimo semestre",
  carrera: "Ingeniería en Telecomunicaciones e Informática",
  asignatura: "Seguridad Informática (UEA-L-UFPTI-015)",
  fecha: "16 de diciembre de 2026",
  practica: "01 · Entrega 01 de la Guía de Prácticas #01",
  titulo: "Fundamentos, entorno organizacional y gestión de riesgos: caso Hospital General Francisco de Orellana (MSP)",
};

// ---------- Estilo: formato UEA con paleta cálida ----------
const BODY_FONT = "Arial";
const UEA_FONT = "Georgia";
const C = {
  terracota: "A0461F",
  ambar: "D9822B",
  marron: "3B2A22",
  arena: "F6DDBF",
  crema: "FDF6EC",
  borde: "D8C3AE",
  gris: "7A6A60",
};
const A4 = { w: 11906, h: 16838 };
const M = { top: 1814, bottom: 1417, left: 1701, right: 1701, header: 300, footer: 600 };
const PORTRAIT_W = A4.w - M.left - M.right;
const LANDSCAPE_M = { top: 1814, bottom: 1134, left: 1134, right: 1134, header: 300, footer: 500 };
const LANDSCAPE_W = A4.h - LANDSCAPE_M.left - LANDSCAPE_M.right;

const LOGO = fs.readFileSync(path.join(DOC_DIR, "plantilla", "uea-encabezado.jpg"));
const SELLO = fs.readFileSync(path.join(DOC_DIR, "plantilla", "uea-sello.jpg"));

// ---------- Texto en línea: **negrita**, *cursiva*, `código`, [enlace](url) ----------
function resolveLink(url, srcDir) {
  if (/^https?:\/\//.test(url) || url.startsWith("mailto:")) return url;
  const abs = path.resolve(srcDir, url.split("#")[0]);
  const rel = path.relative(REPO_ROOT, abs).split(path.sep).join("/");
  const isDir = fs.existsSync(abs) && fs.statSync(abs).isDirectory();
  return (isDir ? GH.replace("/blob/", "/tree/") : GH) + encodeURI(rel);
}

function inline(text, srcDir, base = {}) {
  const runs = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|_([^_]+)_|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;
  let last = 0, m;
  const push = (t, extra = {}) => { if (t) runs.push(new TextRun({ text: t, font: BODY_FONT, ...base, ...extra })); };
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index));
    if (m[2] !== undefined) runs.push(...inline(m[2], srcDir, { ...base, bold: true }));
    else if (m[3] !== undefined) runs.push(...inline(m[3], srcDir, { ...base, italics: true }));
    else if (m[4] !== undefined) runs.push(...inline(m[4], srcDir, { ...base, italics: true }));
    else if (m[5] !== undefined) push(m[5], { font: "Consolas", size: base.size ? base.size - 2 : 18 });
    else if (m[6] !== undefined) {
      runs.push(new ExternalHyperlink({
        link: resolveLink(m[7], srcDir),
        children: [new TextRun({ text: m[6].replace(/\*\*/g, ""), font: BODY_FONT, ...base, color: C.terracota, underline: {} })],
      }));
    }
    last = re.lastIndex;
  }
  push(text.slice(last));
  return runs;
}

// ---------- Tablas ----------
const splitRow = (line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
const plain = (s) => s.replace(/\*\*|`|\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const border = (color = C.borde) => ({ style: BorderStyle.SINGLE, size: 4, color });
const allBorders = (color) => ({ top: border(color), bottom: border(color), left: border(color), right: border(color) });

function buildTable(rows, srcDir, width) {
  const header = rows[0];
  const body = rows.slice(1);
  const n = header.length;
  const size = n >= 7 ? 16 : 18; // medios puntos
  const weights = header.map((h, i) => {
    const lens = [h, ...body.map((r) => r[i] || "")].map((c) => plain(c).length);
    const avg = lens.reduce((a, b) => a + b, 0) / lens.length;
    const max = Math.max(...lens);
    return Math.min(Math.max(Math.sqrt(avg * 0.6 + max * 0.4), 2.2), 9);
  });
  const total = weights.reduce((a, b) => a + b, 0);
  const cols = weights.map((w) => Math.floor((w / total) * width));
  cols[cols.length - 1] += width - cols.reduce((a, b) => a + b, 0);
  const mkCell = (txt, i, isHead, zebra) => new TableCell({
    width: { size: cols[i], type: WidthType.DXA },
    borders: allBorders(),
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 50, bottom: 50, left: 80, right: 80 },
    shading: isHead ? { type: ShadingType.CLEAR, color: "auto", fill: C.terracota }
      : zebra ? { type: ShadingType.CLEAR, color: "auto", fill: C.crema } : undefined,
    children: [new Paragraph({
      spacing: { before: 0, after: 0, line: 240 },
      children: inline(txt || "", srcDir, isHead ? { bold: true, color: "FFFFFF", size } : { size }),
    })],
  });
  return new Table({
    width: { size: width, type: WidthType.DXA },
    columnWidths: cols,
    rows: [
      new TableRow({ tableHeader: true, cantSplit: true, children: header.map((h, i) => mkCell(h, i, true)) }),
      ...body.map((r, ri) => new TableRow({ children: header.map((_, i) => mkCell(r[i], i, false, ri % 2 === 1)) })),
    ],
  });
}

// ---------- Imágenes (SVG → PNG) ----------
async function image(relPath, srcDir, maxW) {
  const abs = path.resolve(srcDir, relPath);
  const meta = await sharp(abs, { density: 200 }).metadata();
  const png = await sharp(abs, { density: 200 }).flatten({ background: "#ffffff" }).png().toBuffer();
  const w = Math.min(Math.round((maxW / 1440) * 96), 820); // px a 96 ppp
  const h = Math.round((w * meta.height) / meta.width);
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
    keepNext: true,
    children: [new ImageRun({ type: "png", data: png, transformation: { width: w, height: h } })],
  });
}

// ---------- Bloques Markdown ----------
const HEADINGS = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3, HeadingLevel.HEADING_4];
let listCounter = 0;

async function mdToBlocks(md, srcDir, { headingOffset = 0, width = PORTRAIT_W, skipH1 = false } = {}) {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || /^---+\s*$/.test(line)) { i++; continue; }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const lvl = h[1].length;
      if (!(skipH1 && lvl === 1)) {
        const idx = Math.min(Math.max(lvl - 1 + headingOffset, 0), 3);
        out.push(new Paragraph({ heading: HEADINGS[idx], children: inline(h[2], srcDir) }));
      }
      i++; continue;
    }
    if (line.startsWith("```")) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      out.push(new Paragraph({
        shading: { type: ShadingType.CLEAR, color: "auto", fill: C.crema },
        spacing: { before: 60, after: 120 },
        children: code.map((c, k) => new TextRun({ text: c, font: "Consolas", size: 16, break: k ? 1 : 0 })),
      }));
      continue;
    }
    if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const isSep = /^[\s|:-]+$/.test(lines[i]) && lines[i].includes("-");
        if (!isSep) rows.push(splitRow(lines[i]));
        i++;
      }
      out.push(buildTable(rows, srcDir, width));
      out.push(new Paragraph({ spacing: { before: 0, after: 120 }, children: [] }));
      continue;
    }
    const img = line.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
    if (img) { out.push(await image(img[2], srcDir, width)); i++; continue; }
    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const inst = ++listCounter;
      while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+\.\s+/.test(lines[i]))) {
        const t = lines[i].replace(/^\s*([-*]|\d+\.)\s+/, "");
        out.push(new Paragraph({
          numbering: { reference: ordered ? "numbers" : "bullets", level: 0, instance: ordered ? inst : undefined },
          children: inline(t, srcDir),
        }));
        i++;
      }
      continue;
    }
    if (line.startsWith(">")) {
      const parts = [];
      while (i < lines.length && lines[i].startsWith(">")) parts.push(lines[i++].replace(/^>\s?/, ""));
      out.push(new Paragraph({
        indent: { left: 360 },
        shading: { type: ShadingType.CLEAR, color: "auto", fill: C.crema },
        border: { left: { style: BorderStyle.SINGLE, size: 18, color: C.ambar, space: 8 } },
        spacing: { before: 60, after: 160 },
        children: inline(parts.join(" "), srcDir, { color: "5A4638", size: 20 }),
      }));
      continue;
    }
    const parts = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||>|```|!\[|\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) parts.push(lines[i++]);
    const runs = [];
    parts.forEach((p, k) => {
      if (k > 0) runs.push(new TextRun({ break: 1 }));
      runs.push(...inline(p, srcDir));
    });
    out.push(new Paragraph({ alignment: parts.length > 1 ? AlignmentType.LEFT : AlignmentType.JUSTIFIED, children: runs }));
  }
  return out;
}

// ---------- Encabezado y pie del formato UEA ----------
function headerFooter(etiqueta, landscape) {
  const pageW = landscape ? A4.h : A4.w;
  const logoW = landscape ? 620 : 680; // px
  const logoH = Math.round((logoW * 222) / 1725);
  return {
    headers: {
      default: new Header({ children: [new Paragraph({ children: [new ImageRun({
        type: "jpg", data: LOGO, transformation: { width: logoW, height: logoH },
        floating: {
          horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: Math.round(((pageW / 1440) * 914400 - logoW * 9525) / 2) },
          verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 250000 },
          wrap: { type: TextWrappingType.NONE },
        },
      })] })] }),
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        border: { top: { style: BorderStyle.SINGLE, size: 6, color: C.ambar, space: 4 } },
        children: [
          new TextRun({ text: `${etiqueta} · `, font: BODY_FONT, size: 16, color: C.gris }),
          new TextRun({ font: BODY_FONT, size: 16, color: C.gris, children: ["Página ", PageNumber.CURRENT, " de ", PageNumber.TOTAL_PAGES] }),
        ],
      })] }),
    },
  };
}

function pageProps(landscape) {
  const mg = landscape ? LANDSCAPE_M : M;
  return {
    page: {
      size: landscape ? { width: A4.w, height: A4.h, orientation: PageOrientation.LANDSCAPE } : { width: A4.w, height: A4.h },
      margin: mg,
    },
  };
}

// ---------- Páginas del Anexo 2 ----------
const center = (text, o = {}) => new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { before: o.before || 0, after: o.after ?? 120 },
  children: Array.isArray(text) ? text : [new TextRun({ text, font: o.font || UEA_FONT, size: o.size || 24, bold: o.bold, color: o.color || C.marron, italics: o.italics })],
});

function portada() {
  return [
    center([new ImageRun({ type: "jpg", data: SELLO, transformation: { width: 400, height: 400 } })], { before: 1400, after: 900 }),
    center("UNIVERSIDAD ESTATAL AMAZÓNICA", { size: 40, bold: true, font: BODY_FONT, color: C.marron, after: 200 }),
    center(DATOS.carrera, { size: 24, color: C.terracota, after: 800 }),
    center("INFORME DE PRÁCTICAS DEL COMPONENTE PRÁCTICO-EXPERIMENTAL", { size: 22, bold: true, color: C.terracota }),
    center("Entrega 01 · Fundamentos, entorno organizacional y gestión de riesgos", { size: 22, color: C.marron }),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

const lbl = (label, value) => [
  new TextRun({ text: `${label} `, font: UEA_FONT, size: 20, bold: true, color: C.marron }),
  new TextRun({ text: value || "", font: BODY_FONT, size: 20, color: C.marron }),
];

function fichaUEA(resumen) {
  const W = PORTRAIT_W;
  const cLabel = 1700, cRight = 2400, cMid = W - cLabel - cRight;
  const cols = [cLabel, cMid, cRight];
  const b = allBorders("8C7B70");
  const cell = (children, span, opts = {}) => new TableCell({
    columnSpan: span, rowSpan: opts.rowSpan, borders: b, verticalAlign: opts.va || VerticalAlign.CENTER,
    width: { size: cols.slice(opts.col || 0, (opts.col || 0) + span).reduce((a, x) => a + x, 0), type: WidthType.DXA },
    shading: opts.fill ? { type: ShadingType.CLEAR, color: "auto", fill: opts.fill } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children,
  });
  const p = (runs, align) => new Paragraph({ alignment: align, spacing: { before: 0, after: 0 }, children: runs });
  const filas = [
    new TableRow({ children: [cell([p([new TextRun({ text: "INFORME DE PRÁCTICAS DEL COMPONENTE PRÁCTICO-EXPERIMENTAL", font: UEA_FONT, size: 20, bold: true, color: C.marron })], AlignmentType.CENTER)], 3, { fill: C.arena })] }),
    new TableRow({ children: [cell([p(lbl("Nombre del Estudiante:", DATOS.estudiante))], 3)] }),
    new TableRow({ children: [
      cell([p(lbl("Asignatura:", DATOS.asignatura))], 2),
      cell([p(lbl("Calificación:", ""))], 1, { rowSpan: 6, va: VerticalAlign.TOP, col: 2 }),
    ] }),
    new TableRow({ children: [cell([p(lbl("Docente:", DATOS.docente))], 2)] }),
    new TableRow({ children: [cell([p(lbl("Nivel:", `${DATOS.nivel} · ${DATOS.carrera}`))], 2)] }),
    new TableRow({ children: [cell([p(lbl("Fecha del informe:", DATOS.fecha))], 2)] }),
    new TableRow({ children: [cell([p(lbl("Nº Práctica:", DATOS.practica))], 2)] }),
    new TableRow({ children: [cell([p(lbl("Título de la Práctica:", DATOS.titulo))], 2)] }),
    ...resumen.map(([titulo, texto]) => new TableRow({ children: [
      cell([p([new TextRun({ text: titulo, font: UEA_FONT, size: 20, bold: true, color: C.marron })], AlignmentType.CENTER)], 1),
      cell([p(inline(texto, DOC_DIR, { size: 18 }), AlignmentType.JUSTIFIED)], 2, { col: 1 }),
    ] })),
  ];
  return [
    center("UNIVERSIDAD ESTATAL AMAZÓNICA", { size: 28, bold: true, after: 60 }),
    center([new TextRun({ text: "Unidad de Organización Curricular: ", font: UEA_FONT, size: 22, bold: true, color: C.marron }), new TextRun({ text: "Profesional", font: UEA_FONT, size: 22, color: C.marron })], { after: 40 }),
    center([new TextRun({ text: "Campo de Estudio: ", font: UEA_FONT, size: 18, bold: true, color: C.marron }), new TextRun({ text: "Profesionalizante", font: UEA_FONT, size: 22, color: C.marron })], { after: 240 }),
    new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: cols, rows: filas }),
    center("", { before: 900, after: 0 }),
    center("_______________________________", { font: BODY_FONT, size: 20, after: 40 }),
    center("Firma del estudiante", { size: 20, bold: true, after: 20 }),
    center(DATOS.estudiante, { font: BODY_FONT, size: 18, color: C.gris }),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

// Ficha corta al inicio de cada evidencia
function fichaEvidencia(anexo, width) {
  const filas = [
    ["Universidad", "Universidad Estatal Amazónica · " + DATOS.carrera],
    ["Asignatura", DATOS.asignatura],
    ["Estudiante", DATOS.estudiante],
    ["Docente", DATOS.docente],
    ["Nivel", DATOS.nivel],
    ["Práctica", "Entrega 01 · Fundamentos, entorno organizacional y gestión de riesgos"],
    ["Evidencia", anexo + " del informe de avance (caso Hospital General Francisco de Orellana)"],
  ];
  const c1 = 2200, c2 = width - c1;
  const b = allBorders(C.borde);
  return [
    new Table({
      width: { size: width, type: WidthType.DXA }, columnWidths: [c1, c2],
      rows: filas.map(([k, v]) => new TableRow({ children: [
        new TableCell({ width: { size: c1, type: WidthType.DXA }, borders: b, shading: { type: ShadingType.CLEAR, color: "auto", fill: C.arena },
          margins: { top: 40, bottom: 40, left: 100, right: 100 },
          children: [new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: k, font: UEA_FONT, size: 18, bold: true, color: C.marron })] })] }),
        new TableCell({ width: { size: c2, type: WidthType.DXA }, borders: b, margins: { top: 40, bottom: 40, left: 100, right: 100 },
          children: [new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: v, font: BODY_FONT, size: 18, color: C.marron })] })] }),
      ] })),
    }),
    new Paragraph({ spacing: { after: 200 }, children: [] }),
  ];
}

// ---------- Documento ----------
function makeDoc(title, sections) {
  return new Document({
    creator: DATOS.estudiante,
    title,
    styles: {
      default: { document: { run: { font: BODY_FONT, size: 22, color: C.marron }, paragraph: { spacing: { after: 120, line: 276 } } } },
      paragraphStyles: [
        { id: "Title", name: "Title", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: UEA_FONT, size: 34, bold: true, color: C.terracota },
          paragraph: { spacing: { before: 0, after: 200 }, keepNext: true } },
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: UEA_FONT, size: 30, bold: true, color: C.terracota },
          paragraph: { spacing: { before: 360, after: 160 }, keepNext: true, outlineLevel: 0,
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: C.ambar, space: 4 } } } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: UEA_FONT, size: 25, bold: true, color: C.marron },
          paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 1 } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: UEA_FONT, size: 23, bold: true, color: C.ambar },
          paragraph: { spacing: { before: 200, after: 100 }, keepNext: true, outlineLevel: 2 } },
        { id: "Heading4", name: "Heading 4", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: UEA_FONT, size: 22, bold: true, italics: true, color: C.marron },
          paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, outlineLevel: 3 } },
      ],
    },
    numbering: {
      config: [
        { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 540, hanging: 270 } }, run: { color: C.ambar } } }] },
        { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 540, hanging: 300 } } } }] },
      ],
    },
    sections,
  });
}

async function informe() {
  const md = fs.readFileSync(path.join(DOC_DIR, "informe-avance-entrega-01.md"), "utf8");
  const body = md.slice(md.indexOf("## Resumen"));
  const nRef = (md.split("## 5. Bibliografía")[1].split("## 6. Anexos")[0].match(/^\S.*\(\d{4}[a-z]?\)\./gm) || []).length;
  const resumen = [
    ["Introducción", "Fundamentación teórica (tríada CID, ISO/IEC 27001 y 27002:2022, NIST CSF 2.0), antecedentes del sector salud en el mundo y en Ecuador, justificación y objetivos. Sección 1."],
    ["Desarrollo o procedimiento", "Práctica de escritorio con información pública (página del MSP y LOTAIP), sin pruebas sobre sistemas reales. Cuatro fases: levantamiento, inventario y clasificación, fundamentos y estándares, y gestión del riesgo. Sección 2."],
    ["Resultados", "52 activos clasificados por confidencialidad, integridad y disponibilidad (28 de criticidad alta); diagrama del entorno; 23 combinaciones activo–amenaza–control con ISO/IEC 27002 y NIST CSF 2.0; 23 riesgos: 12 críticos sin controles y ninguno crítico ni alto con los controles propuestos. Sección 3."],
    ["Conclusiones", "El ransomware (R02) y el phishing dirigido (R09) encabezan los riesgos; los datos de salud son los activos más valiosos; un equipo TIC de dos personas agrava todos los riesgos. Sección 4."],
    ["Bibliografía", `${nRef} referencias en formato APA 7, publicadas entre 2021 y 2026. Sección 5.`],
    ["Anexos", "A–H: levantamiento de información pública, inventario CID, diagrama, tabla activo–amenaza–control, matriz de riesgos, scripts, video y sustento científico, en PDF y Word. Sección 6."],
  ];
  const etiqueta = "Seguridad Informática · Informe de avance, Entrega 01";
  const doc = makeDoc("Informe de avance – Entrega 01", [
    { properties: { ...pageProps(false), titlePage: false }, ...headerFooter(etiqueta, false), children: [
      ...portada(),
      ...fichaUEA(resumen),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: "Índice" })] }),
      new TableOfContents("Índice", { hyperlink: true, headingStyleRange: "1-2" }),
      new Paragraph({ children: [new PageBreak()] }),
      ...(await mdToBlocks(body, DOC_DIR, { headingOffset: -1 })),
    ] },
  ]);
  return doc;
}

const EVIDENCIAS = [
  { file: "levantamiento-informacion-publica.md", anexo: "Anexo A", landscape: false },
  { file: "inventario-activos.md", anexo: "Anexo B", landscape: true },
  { file: "tabla-activo-amenaza-control.md", anexo: "Anexo D", landscape: true },
  { file: "matriz-riesgos.md", anexo: "Anexo E", landscape: true },
  { file: "sustento-cientifico.md", anexo: "Anexo H", landscape: false },
];

async function evidencia(e) {
  const file = path.join(EVID, e.file);
  const md = fs.readFileSync(file, "utf8");
  const h1 = (md.match(/^#\s+(.*)$/m) || [, e.file])[1];
  const width = e.landscape ? LANDSCAPE_W : PORTRAIT_W;
  const blocks = await mdToBlocks(md, EVID, { headingOffset: 0, width, skipH1: true });
  return makeDoc(h1, [{
    properties: pageProps(e.landscape),
    ...headerFooter(`Entrega 01 · ${e.anexo}`, e.landscape),
    children: [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun({ text: h1 })] }),
      ...fichaEvidencia(e.anexo, width),
      ...blocks,
    ],
  }]);
}

async function main() {
  const outDir = process.argv[2]; // opcional: carpeta de salida distinta (pruebas)
  const write = async (doc, dest) => {
    const target = outDir ? path.join(outDir, path.basename(dest)) : dest;
    fs.writeFileSync(target, await Packer.toBuffer(doc));
    console.log("Generado:", target);
  };
  await write(await informe(), path.join(DOC_DIR, "INFORME_AVANCE_01.docx"));
  for (const e of EVIDENCIAS) await write(await evidencia(e), path.join(EVID, e.file.replace(/\.md$/, ".docx")));
}

main().catch((e) => { console.error(e); process.exit(1); });
