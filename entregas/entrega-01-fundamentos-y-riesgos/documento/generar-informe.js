// Genera documento/INFORME_AVANCE_01.docx a partir del informe en Markdown y de las evidencias.
// Uso: node generar-informe.js   (requiere los paquetes npm "docx" y "sharp")
// El PDF se obtiene abriendo el DOCX en Word y guardándolo como PDF (o con exportar-pdf.ps1).

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, ImageRun, Table, TableRow, TableCell,
  WidthType, ShadingType, AlignmentType, HeadingLevel, PageOrientation, PageBreak, BorderStyle,
  Header, Footer, PageNumber, TableOfContents, LevelFormat, VerticalAlign,
} = require("docx");

const DOC_DIR = __dirname;
const ENTREGA = path.resolve(DOC_DIR, "..");
const REPO_ROOT = path.resolve(ENTREGA, "..", "..");
const GH = "https://github.com/Dinatang/-2627-SI-Tanguila-Dina/blob/main/";
const OUT = process.argv[2] || path.join(DOC_DIR, "INFORME_AVANCE_01.docx");

const FONT = "Arial";
const TEAL = "4F9A96";
const DARK = "263238";
// A4 en DXA, márgenes de 2,5 cm
const A4 = { w: 11906, h: 16838 };
const MARGIN = 1418;
const PORTRAIT_W = A4.w - 2 * MARGIN;
const LANDSCAPE_W = A4.h - 2 * MARGIN;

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
  const push = (t, extra = {}) => { if (t) runs.push(new TextRun({ text: t, font: FONT, ...base, ...extra })); };
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index));
    if (m[2] !== undefined) runs.push(...inline(m[2], srcDir, { ...base, bold: true }));
    else if (m[3] !== undefined) runs.push(...inline(m[3], srcDir, { ...base, italics: true }));
    else if (m[4] !== undefined) runs.push(...inline(m[4], srcDir, { ...base, italics: true }));
    else if (m[5] !== undefined) push(m[5], { font: "Consolas", size: base.size ? base.size - 2 : 18 });
    else if (m[6] !== undefined) {
      runs.push(new ExternalHyperlink({
        link: resolveLink(m[7], srcDir),
        children: [new TextRun({ text: m[6].replace(/\*\*/g, ""), font: FONT, ...base, color: "1F5F9E", underline: {} })],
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

function buildTable(rows, srcDir, width) {
  const header = rows[0];
  const body = rows.slice(1);
  const n = header.length;
  const wide = n >= 7;
  const size = wide ? 16 : 18; // medios puntos
  // ancho proporcional a la longitud del texto, con mínimo y máximo
  const weights = header.map((h, i) => {
    const lens = [h, ...body.map((r) => r[i] || "")].map((c) => plain(c).length);
    const avg = lens.reduce((a, b) => a + b, 0) / lens.length;
    const max = Math.max(...lens);
    return Math.min(Math.max(Math.sqrt(avg * 0.6 + max * 0.4), 2.2), 9);
  });
  const total = weights.reduce((a, b) => a + b, 0);
  const cols = weights.map((w) => Math.floor((w / total) * width));
  cols[cols.length - 1] += width - cols.reduce((a, b) => a + b, 0);
  const border = { style: BorderStyle.SINGLE, size: 4, color: "C9D3D9" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const mkCell = (txt, i, isHead, shade) => new TableCell({
    width: { size: cols[i], type: WidthType.DXA },
    borders,
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 50, bottom: 50, left: 80, right: 80 },
    shading: isHead ? { type: ShadingType.CLEAR, color: "auto", fill: TEAL } : shade ? { type: ShadingType.CLEAR, color: "auto", fill: "F2F6F7" } : undefined,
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
    children: [new ImageRun({ type: "png", data: png, transformation: { width: Math.round(w), height: h } })],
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
        const idx = Math.min(lvl - 1 + headingOffset, 3);
        out.push(new Paragraph({ heading: HEADINGS[Math.max(idx, 0)], children: inline(h[2], srcDir) }));
      }
      i++; continue;
    }
    if (line.startsWith("```")) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      out.push(new Paragraph({
        shading: { type: ShadingType.CLEAR, color: "auto", fill: "F2F4F5" },
        spacing: { before: 60, after: 120 },
        children: code.flatMap((c, k) => [new TextRun({ text: c, font: "Consolas", size: 16, break: k ? 1 : 0 })]),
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
        out.push(new Paragraph({ numbering: { reference: ordered ? "numbers" : "bullets", level: 0, instance: ordered ? inst : undefined }, children: inline(t, srcDir) }));
        i++;
      }
      continue;
    }
    if (line.startsWith(">")) {
      const parts = [];
      while (i < lines.length && lines[i].startsWith(">")) parts.push(lines[i++].replace(/^>\s?/, ""));
      out.push(new Paragraph({
        indent: { left: 360 },
        border: { left: { style: BorderStyle.SINGLE, size: 18, color: TEAL, space: 8 } },
        spacing: { before: 60, after: 160 },
        children: inline(parts.join(" "), srcDir, { color: "4A5A64", size: 20 }),
      }));
      continue;
    }
    // párrafo: cada línea consecutiva se mantiene en una línea propia
    const parts = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||>|```|!\[|\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) parts.push(lines[i++]);
    const runs = [];
    parts.forEach((p, k) => {
      const r = inline(p, srcDir);
      if (k > 0) runs.push(new TextRun({ break: 1 }));
      runs.push(...r);
    });
    out.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: runs }));
  }
  return out;
}

// ---------- Portada y datos informativos ----------
function cover() {
  const c = (text, opts = {}) => new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 0, after: opts.after ?? 120 },
    children: [new TextRun({ text, font: FONT, size: opts.size || 24, bold: opts.bold, color: opts.color || DARK, italics: opts.italics })],
  });
  const datos = [
    ["Universidad", "Universidad Estatal Amazónica"],
    ["Carrera", "Ingeniería en Telecomunicaciones e Informática"],
    ["Asignatura", "Seguridad Informática (UEA-L-UFPTI-015)"],
    ["Guía de Prácticas", "#01 · Diseño, análisis y evaluación de un esquema integral de seguridad informática"],
    ["Entrega", "01 · Fundamentos, entorno organizacional y gestión de riesgos (Secciones 1, 2 y 3)"],
    ["Caso de estudio", "Hospital General Francisco de Orellana (Ministerio de Salud Pública del Ecuador)"],
    ["Estudiante", "Dina Tanguila"],
    ["Modalidad", "Individual"],
    ["Docente", "[nombre del docente]"],
    ["Fecha", "Diciembre de 2026"],
    ["Repositorio", "[github.com/Dinatang/-2627-SI-Tanguila-Dina](https://github.com/Dinatang/-2627-SI-Tanguila-Dina/tree/main/entregas/entrega-01-fundamentos-y-riesgos)"],
  ];
  return [
    c("UNIVERSIDAD ESTATAL AMAZÓNICA", { size: 32, bold: true, color: TEAL, after: 60 }),
    c("Ingeniería en Telecomunicaciones e Informática", { size: 24, after: 600 }),
    c("Seguridad Informática", { size: 26, bold: true, after: 240 }),
    c("Diseño, análisis y evaluación de un esquema integral de seguridad informática para sistemas web, bases de datos y redes LAN e inalámbricas en un entorno organizacional controlado", { size: 24, italics: true, after: 600 }),
    c("INFORME DE AVANCE · ENTREGA 01", { size: 36, bold: true, color: TEAL, after: 120 }),
    c("Fundamentos, entorno organizacional y gestión de riesgos", { size: 28, bold: true, after: 600 }),
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: "Datos informativos", font: FONT })] }),
    buildTable([["Dato", "Detalle"], ...datos], DOC_DIR, PORTRAIT_W),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

function headerFooter() {
  return {
    headers: { default: new Header({ children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "C9D3D9", space: 4 } },
      children: [new TextRun({ text: "Seguridad Informática · Informe de avance, Entrega 01 · HGFO", font: FONT, size: 16, color: "6B7B86" })],
    })] }) },
    footers: { default: new Footer({ children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ font: FONT, size: 16, color: "6B7B86", children: ["Página ", PageNumber.CURRENT, " de ", PageNumber.TOTAL_PAGES] })],
    })] }) },
  };
}

// ---------- Anexos con las evidencias ----------
const ANEXOS = [
  { titulo: "Anexo A. Levantamiento de información pública", file: "evidencias/levantamiento-informacion-publica.md", landscape: false },
  { titulo: "Anexo B. Inventario y clasificación CID de activos", file: "evidencias/inventario-activos.md", landscape: true },
  { titulo: "Anexo D. Fundamentos, estándares y tabla activo–amenaza–vulnerabilidad–impacto–control", file: "evidencias/tabla-activo-amenaza-control.md", landscape: true },
  { titulo: "Anexo E. Amenazas, perfiles de atacante, matriz de riesgos y priorización", file: "evidencias/matriz-riesgos.md", landscape: true },
  { titulo: "Anexo H. Sustento científico de los riesgos y controles", file: "evidencias/sustento-cientifico.md", landscape: false },
];

async function main() {
  const informePath = path.join(DOC_DIR, "informe-avance-entrega-01.md");
  const md = fs.readFileSync(informePath, "utf8");
  // El encabezado del Markdown se reemplaza por la portada y los datos informativos
  const start = md.indexOf("## Resumen");
  const body = md.slice(start).replace("## 6. Anexos\n",
    "## 6. Anexos\n\nLas evidencias de los Anexos A, B, D, E y H se reproducen a continuación de esta tabla, para que el informe pueda leerse sin abrir el repositorio. Cada anexo también está disponible como archivo en [evidencias/](../evidencias/).\n");

  const mainBlocks = await mdToBlocks(body, DOC_DIR, { headingOffset: -1 });
  const pageProps = (landscape) => ({
    page: {
      size: landscape ? { width: A4.w, height: A4.h, orientation: PageOrientation.LANDSCAPE } : { width: A4.w, height: A4.h },
      margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
    },
  });

  const sections = [{
    properties: pageProps(false),
    ...headerFooter(),
    children: [
      ...cover(),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: "Índice", font: FONT })] }),
      new TableOfContents("Índice", { hyperlink: true, headingStyleRange: "1-2" }),
      new Paragraph({ children: [new PageBreak()] }),
      ...mainBlocks,
    ],
  }];

  for (const a of ANEXOS) {
    const file = path.join(ENTREGA, a.file);
    const blocks = await mdToBlocks(fs.readFileSync(file, "utf8"), path.dirname(file), {
      headingOffset: 1, width: a.landscape ? LANDSCAPE_W : PORTRAIT_W, skipH1: true,
    });
    sections.push({
      properties: pageProps(a.landscape),
      ...headerFooter(),
      children: [new Paragraph({ heading: HeadingLevel.HEADING_2, pageBreakBefore: false, children: [new TextRun({ text: a.titulo, font: FONT })] }), ...blocks],
    });
  }

  const doc = new Document({
    creator: "Dina Tanguila",
    title: "Informe de avance – Entrega 01",
    styles: {
      default: { document: { run: { font: FONT, size: 22, color: DARK }, paragraph: { spacing: { after: 120, line: 276 } } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 30, bold: true, color: TEAL },
          paragraph: { spacing: { before: 360, after: 160 }, keepNext: true, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 25, bold: true, color: DARK },
          paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 1 } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 23, bold: true, color: TEAL },
          paragraph: { spacing: { before: 200, after: 100 }, keepNext: true, outlineLevel: 2 } },
        { id: "Heading4", name: "Heading 4", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 22, bold: true, italics: true, color: DARK },
          paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, outlineLevel: 3 } },
      ],
    },
    numbering: {
      config: [
        { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
        { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 540, hanging: 300 } } } }] },
      ],
    },
    sections,
  });

  fs.writeFileSync(OUT, await Packer.toBuffer(doc));
  console.log("Generado:", OUT);
}

main().catch((e) => { console.error(e); process.exit(1); });
