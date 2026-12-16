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
- [x] Documento de avance: [informe-avance-entrega-01.md](documento/informe-avance-entrega-01.md)
- [x] Presentación: [presentacion-entrega-01.pptx](presentacion/presentacion-entrega-01.pptx) (PowerPoint, 31 diapositivas con estructura UEA y notas del orador; se genera con [generar-presentacion.js](presentacion/generar-presentacion.js)). Versión Marp: [presentacion-entrega-01.md](presentacion/presentacion-entrega-01.md)
- [x] Guion: [guion-video-entrega-01.md](guion-video/guion-video-entrega-01.md) (10 min)
- [ ] Grabar el video y agregar el enlace al Anexo G del informe
