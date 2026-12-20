# Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos

> **Estado:** ✅ Completa y alineada con la consigna del EVA · **Cierre:** domingo **20 de diciembre de 2026, 23:59** (Ecuador continental) · **Valor:** 10 puntos.
> **Estudiante:** Dina Maria Tanguila Vargas · Séptimo semestre · Tecnología de la Información · **Docente:** Ing. Edwin Gustavo Fernández Sánchez, Mgs.
> **Caso de estudio:** **Hospital General Francisco de Orellana (HGFO)**, Ministerio de Salud Pública, Orellana, Ecuador. Datos públicos verificados (LOTAIP octubre 2026) y datos internos **proyectados** (ficticios verosímiles), siempre etiquetados.
> **Cubre:** Secciones **1, 2 y 3** de la Guía de Prácticas #01. **No incluye pruebas sobre sistemas**, como pide la consigna.

---

## 🎥 Video del avance (5 a 7 minutos)

| Dato | Detalle |
| :--- | :--- |
| **Enlace al video** | 👉 **[Ver el video de la Entrega 01 (Microsoft Stream, UEA)](https://ueaeduec-my.sharepoint.com/:v:/r/personal/dm_tanguilav_uea_edu_ec/_layouts/15/stream.aspx?id=%2Fpersonal%2Fdm_tanguilav_uea_edu_ec%2FDocuments%2FPresentacion_Entrega_01_Seguridad_Informatica_7min.mp4&share=cQoLj0_-FiK-TKfPlIie7SLXEgUDOKcOYbce-pq4GIAj5CY5Hg&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0)** |
| **Duración** | 6 min 50 s |
| **Qué explica** | El caso (láminas 2–6), el riesgo prioritario (`R02` ransomware por correo, `NR = 20`, lámina 8) y su tratamiento (lámina 9) |
| **Guion** | [PDF](guion-video/GUION_EXPOSICION_AVANCE_01.pdf) · [Word](guion-video/GUION_EXPOSICION_AVANCE_01.docx) · [Markdown](guion-video/GUION_EXPOSICION_AVANCE_01.md) |

> ⚠️ **Antes de enviar:** abre el enlace en una ventana de incógnito y confirma que se reproduce. En SharePoint, comparte el video con el correo del docente o con "Cualquier persona con el vínculo".

---

## 1. Índice de materiales

| Carpeta | Archivo | Descripción |
| :--- | :--- | :--- |
| 📄 `documento/` | [`INFORME_AVANCE_01.pdf`](documento/INFORME_AVANCE_01.pdf) · [`.docx`](documento/INFORME_AVANCE_01.docx) · [`.md`](documento/informe-avance-entrega-01.md) | Informe en formato UEA (Anexo 2): introducción, objetivos, desarrollo, resultados, conclusiones parciales, bibliografía (APA 7) y anexos. |
| 📊 `presentacion/` | [`DIAPOSITIVAS_AVANCE_01.pdf`](presentacion/DIAPOSITIVAS_AVANCE_01.pdf) · [`.pptx`](presentacion/DIAPOSITIVAS_AVANCE_01.pptx) · [`.md`](presentacion/DIAPOSITIVAS_AVANCE_01.md) | 10 diapositivas del avance (PDF listo para proyectar y fuente Marp editable). |
| 🎬 `guion-video/` | [`GUION_EXPOSICION_AVANCE_01.pdf`](guion-video/GUION_EXPOSICION_AVANCE_01.pdf) · [`.docx`](guion-video/GUION_EXPOSICION_AVANCE_01.docx) · [`.md`](guion-video/GUION_EXPOSICION_AVANCE_01.md) | Guion cronometrado lámina por lámina. |
| 🔎 `evidencias/` | [`levantamiento-informacion-publica.pdf`](evidencias/levantamiento-informacion-publica.pdf) · [`.docx`](evidencias/levantamiento-informacion-publica.docx) · [`.md`](evidencias/levantamiento-informacion-publica.md) · [resumen LOTAIP](evidencias/datos-lotaip/resumen-hgfo-2026-10.md) | Levantamiento pasivo de fuentes públicas 🟢 y reglas de etiquetado de los datos. |
| 🗂️ `evidencias/` | [`inventario-activos.pdf`](evidencias/inventario-activos.pdf) · [`.docx`](evidencias/inventario-activos.docx) · [`.md`](evidencias/inventario-activos.md) | **52 activos** en 8 categorías, clasificados por Confidencialidad, Integridad y Disponibilidad. |
| 🗺️ `evidencias/diagramas/` | [`entorno-tecnologico.svg`](evidencias/diagramas/entorno-tecnologico.svg) · [`.drawio`](evidencias/diagramas/entorno-tecnologico.drawio) | Diagrama general del entorno (Draw.io editable), marcado como modelo académico. |
| 🛡️ `evidencias/` | [`tabla-activo-amenaza-control.pdf`](evidencias/tabla-activo-amenaza-control.pdf) · [`.docx`](evidencias/tabla-activo-amenaza-control.docx) · [`.md`](evidencias/tabla-activo-amenaza-control.md) | Conceptos, estándares, medidas físicas y lógicas, y tabla activo–amenaza–vulnerabilidad–impacto–control (23 filas). |
| ⚠️ `evidencias/` | [`matriz-riesgos.pdf`](evidencias/matriz-riesgos.pdf) · [`.docx`](evidencias/matriz-riesgos.docx) · [`.md`](evidencias/matriz-riesgos.md) · [mapa de calor](evidencias/diagramas/mapa-calor-riesgos.svg) | Amenazas, perfiles de atacante, **matriz de riesgos 5×5 (23 escenarios)** y priorización justificada. |
| 📚 `evidencias/` | [`sustento-cientifico.pdf`](evidencias/sustento-cientifico.pdf) · [`.docx`](evidencias/sustento-cientifico.docx) · [`.md`](evidencias/sustento-cientifico.md) | Estudios científicos que respaldan los riesgos y controles prioritarios. |
| ⚙️ `evidencias/scripts/` | [`scripts/`](evidencias/scripts/) | Scripts del levantamiento LOTAIP, del diagrama y de la matriz. |

Los documentos Word se generan con [`generar-documentos.js`](documento/generar-documentos.js).

---

## 2. Cumplimiento de la rúbrica (10 puntos)

| Criterio | Pts | Dónde se cumple | Estado |
| :--- | :-: | :--- | :---: |
| **Organización, activos y diagrama inicial** | 2 | Contexto del HGFO en el informe §3.1; 52 activos con CID en el [inventario](evidencias/inventario-activos.pdf) (informe §3.2); diagrama en el informe §3.3 y en [`.drawio`](evidencias/diagramas/entorno-tecnologico.drawio) | ✅ |
| **Fundamentos, estándares y controles** | 1 | 8 conceptos aplicados al caso; ISO/IEC 27001/27002:2022, NIST CSF 2.0, EGSI, LOPDP y LOTAIP; 14 medidas físicas y lógicas; tabla de 23 filas con control justificado ([tabla](evidencias/tabla-activo-amenaza-control.pdf), informe §3.4) | ✅ |
| **Matriz y priorización de riesgos** | 3 | Activo, amenaza, vulnerabilidad, `P`, `I`, nivel inherente, **tratamiento**, control, tipo de control y riesgo residual; **criterios de priorización** con plazos ([matriz](evidencias/matriz-riesgos.pdf), informe §3.5) | ✅ |
| **Informe y evidencias** | 1 | Informe en formato UEA (PDF y Word) con bibliografía APA 7, resultados, conclusiones parciales y anexos A–H | ✅ |
| **Diapositivas y guion** | 1 | PDF de 10 láminas y guion cronometrado coherente con el video | ✅ |
| **Video grabado (5–7 min)** | 1 | 6 min 50 s; explica el caso, un riesgo prioritario y su tratamiento | ✅ |
| **Repositorio y organización** | 1 | Estructura `documento/`, `presentacion/`, `guion-video/`, `evidencias/` y este README; repositorio público | ✅ |

---

## 3. Convención de datos: público vs. proyectado

Este caso usa una institución real. Para no presentar como real lo que no lo es, **cada dato lleva su procedencia**:

| Etiqueta | Significado |
| :---: | :--- |
| 🟢 **[R]** | **Real, público verificado** (LOTAIP octubre 2026, portal del MSP y del hospital) |
| 🟢🟣 **[I]** | **Inferido**: la existencia es pública o muy probable, la configuración interna es supuesta |
| 🟣 **[P]** | **Proyectado**: ficticio verosímil, creado para completar lo que no es público; **no describe la infraestructura real** |
| ⚪ | **Juicio del analista**: valoración CID, probabilidad e impacto |

Detalle y reglas de generación en el [levantamiento de información pública](evidencias/levantamiento-informacion-publica.pdf) y en el informe §2.2. **No se ejecutó ningún escaneo ni prueba** sobre sistemas reales, y no se incluyen datos personales de pacientes ni de servidores.

---

## 4. Checklist de cumplimiento con la Guía UEA

### Sección 1: Caracterización del entorno organizacional y activos
- [x] **1.1** Selección del entorno organizacional (*Hospital General Francisco de Orellana*).
- [x] **1.2** Contexto general (hospital público 24 h, 326 servidores, 59 camas, 209 653 beneficiarios, solo 2 personas en TIC).
- [x] **1.3** Inventario de 52 activos (19 reales, 12 inferidos, 21 proyectados) en 8 categorías.
- [x] **1.4** Clasificación CID (28 de criticidad alta [54 %], 22 media, 2 baja).
- [x] **1.5** Diagrama general inicial (Draw.io editable y SVG).

### Sección 2: Fundamentos, modelos y estándares de seguridad
- [x] **2.1** Ocho conceptos aplicados al caso (CID, autenticación, autorización, trazabilidad, no repudio y continuidad).
- [x] **2.2** Alineación con ISO/IEC 27001/27002:2022, NIST CSF 2.0 y marco ecuatoriano (EGSI, LOPDP, LOTAIP).
- [x] **2.3** Catorce medidas de seguridad (7 físicas y 7 lógicas).
- [x] **2.4** Tabla `Activo → Amenaza → Vulnerabilidad → Impacto → Control` (23 filas) con función NIST CSF.

### Sección 3: Gestión del riesgo, amenazas y vulnerabilidades
- [x] **3.1** Once amenazas de la guía, internas y externas, aplicadas al hospital.
- [x] **3.2** Nueve perfiles de atacante (los siete de la guía más dos propios del caso).
- [x] **3.3** Matriz `5 × 5` de 23 riesgos (12 críticos, 10 altos, 1 medio) con mapa de calor y riesgo residual.
- [x] **3.4** Priorización justificada con plazos (crítico 0–3 meses, alto 3–6 meses, medio 6–12 meses).

---

## 5. Lista final antes de entregar en el EVA

- [x] Pegué el **enlace del video** en la sección superior de este README y en el Anexo G del informe.
- [x] El repositorio **abre sin iniciar sesión** (público).
- [x] El video **se abre sin iniciar sesión** (probado en ventana de incógnito), así que el docente puede verlo.
- [x] No hay contraseñas, datos personales ni información reservada en ningún archivo.
- [ ] Pegué en el EVA (campo **Texto en línea**) el enlace a esta carpeta: `https://github.com/Dinatang/-2627-SI-Tanguila-Dina/tree/main/entregas/entrega-01-fundamentos-y-riesgos`
- [ ] **Guardé y confirmé** la entrega en el EVA.
