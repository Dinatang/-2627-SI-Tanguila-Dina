# Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos

**Semanas (aprox.):** 1–4 · **Secciones de la guía:** 1, 2 y 3

Es el punto de partida: aquí se elige la organización que se usará en todo el proyecto.

## Qué cubriremos en esta etapa

### Sección 1. Caracterización del entorno organizacional y activos
- Elegir la organización (real o ficticia) y describirla: actividad, usuarios, áreas, servicios, sistemas, conectividad y necesidades de protección.
- Inventariar los activos: equipos, servidores, BD, aplicaciones web, autenticación, información sensible, redes, móviles y nube.
- Clasificar los activos según confidencialidad, integridad y disponibilidad.
- Diagrama general del entorno tecnológico (Draw.io u otro).

### Sección 2. Fundamentos, modelos y estándares
- Conceptos aplicados al caso: CIA, autenticación, autorización, trazabilidad, no repudio y continuidad.
- Relación con ISO/IEC 27001, ISO/IEC 27002, NIST CSF y políticas internas.
- Medidas de seguridad físicas y lógicas.
- Tabla activo–amenaza–vulnerabilidad–impacto–control.

### Sección 3. Gestión del riesgo, amenazas y vulnerabilidades
- Amenazas internas y externas, y perfiles de atacantes.
- Matriz de riesgos: activo, amenaza, vulnerabilidad, probabilidad, impacto, nivel y tratamiento.
- Priorización de riesgos y tipo de control (preventivo, correctivo o de monitoreo).

> Detalle completo en la [guía](../../guia/Guia_Practicas_01_Seguridad_Informatica.pdf) y su análisis en el [README principal](../../README.md).

## Qué se entrega

| Carpeta | Contenido |
|---------|-----------|
| [documento/](documento/) | Informe de avance en formato UEA: introducción, desarrollo, resultados, conclusiones, bibliografía (APA 7) y anexos. |
| [presentacion/](presentacion/) | Diapositivas de apoyo para exponer. |
| [guion-video/](guion-video/) | Guion cronometrado para grabar el video. |
| [evidencias/](evidencias/) | Diagramas, matrices, scripts y capturas. |

## Estado

- [x] Organización elegida: **Hospital General Francisco de Orellana** (MSP), ver [levantamiento de información pública](evidencias/levantamiento-informacion-publica.md)
- [x] Inventario y clasificación de activos: [inventario-activos.md](evidencias/inventario-activos.md)
- [x] Diagrama general del entorno tecnológico: [SVG](evidencias/diagramas/entorno-tecnologico.svg) · [editable draw.io](evidencias/diagramas/entorno-tecnologico.drawio)
- [x] Sección 2: conceptos, estándares, medidas y tabla activo–amenaza–vulnerabilidad–impacto–control ([ver](evidencias/tabla-activo-amenaza-control.md))
- [x] Sección 3: amenazas, perfiles de atacante, matriz de riesgos y priorización ([ver](evidencias/matriz-riesgos.md), [mapa de calor](evidencias/diagramas/mapa-calor-riesgos.svg))
- [x] Informe de avance: [INFORME_AVANCE_01.pdf](documento/INFORME_AVANCE_01.pdf) · [INFORME_AVANCE_01.docx](documento/INFORME_AVANCE_01.docx) (38 páginas: datos informativos, introducción, desarrollo, resultados, conclusiones parciales, bibliografía APA 7 y anexos con las evidencias). Fuente: [informe-avance-entrega-01.md](documento/informe-avance-entrega-01.md); el DOCX se genera con [generar-informe.js](documento/generar-informe.js)
- [x] Diapositivas: [DIAPOSITIVAS_AVANCE_01.pdf](presentacion/DIAPOSITIVAS_AVANCE_01.pdf) (10 láminas 16:9: portada, contexto, hallazgos, activos CID, arquitectura, estándares, matriz de riesgos, riesgo prioritario, plan de tratamiento y conclusiones). Fuente Marp: [DIAPOSITIVAS_AVANCE_01.md](presentacion/DIAPOSITIVAS_AVANCE_01.md) · copia en [PowerPoint](presentacion/DIAPOSITIVAS_AVANCE_01.pptx)
- [x] Guion cronometrado: [GUION_EXPOSICION_AVANCE_01.md](guion-video/GUION_EXPOSICION_AVANCE_01.md) (6 min 15 s, lámina por lámina; explica el caso, el riesgo prioritario R02 ransomware y su tratamiento)
- [ ] Grabar el video y agregar el enlace al Anexo G del informe
