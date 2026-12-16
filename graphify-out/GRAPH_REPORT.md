# Graph Report - -2627-SI-Tanguila-Dina  (2026-12-15)

## Corpus Check
- 21 files · ~40,542 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: (none) 18, .drawio 1, .pptx 1)
- WARNING: 20 of 44 files seen (45%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 226 nodes · 281 edges · 14 communities
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.9)
- Token cost: 103,985 input · 0 output

## Graph Freshness
- Built from commit: `592afb4f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Fundamentos, estándares y riesgos
- Metodología incremental de entregas
- Seguridad web y bases de datos
- Inventario y clasificación de activos: Hospital General Francisco de Orellana
- Guion
- diagrama_entorno.py
- informe-avance-entrega-01.md
- levantamiento_lotaip.py
- Levantamiento de información pública: Hospital General Francisco de Orellana
- Universidad Estatal Amazónica
- Sección 3. Gestión del riesgo, amenazas y vulnerabilidades
- presentacion-entrega-01.md
- 1. Introducción
- generar-presentacion.js

## God Nodes (most connected - your core abstractions)
1. `Inventario y clasificación de activos: Hospital General Francisco de Orellana` - 12 edges
2. `Entrega 04: Redes LAN/Wi-Fi, tráfico, propuesta integral y cierre` - 11 edges
3. `Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos` - 10 edges
4. `Guion` - 9 edges
5. `Universidad Estatal Amazónica` - 9 edges
6. `Guía de Prácticas #01: Esquema integral de seguridad informática` - 8 edges
7. `Metodología incremental de entregas` - 8 edges
8. `Entrega 03: Seguridad en bases de datos` - 8 edges
9. `main()` - 7 edges
10. `Entrega 02: Seguridad para sistemas web` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos` --implements--> `Actividad 1: Caracterización del entorno organizacional y activos`  [EXTRACTED]
  entregas/entrega-01-fundamentos-y-riesgos/README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf
- `Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos` --implements--> `Actividad 3: Gestión del riesgo, amenazas y vulnerabilidades`  [EXTRACTED]
  entregas/entrega-01-fundamentos-y-riesgos/README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf
- `Entrega 04: Redes LAN/Wi-Fi, tráfico, propuesta integral y cierre` --implements--> `Actividad 8: Propuesta integral de seguridad informática`  [EXTRACTED]
  entregas/entrega-04-redes-y-propuesta-final/README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf
- `Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos` --references--> `Formato UEA del informe (Introducción, Desarrollo, Resultados, Conclusiones, Bibliografía APA 7, Anexos)`  [EXTRACTED]
  entregas/entrega-01-fundamentos-y-riesgos/README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf
- `Entrega 04: Redes LAN/Wi-Fi, tráfico, propuesta integral y cierre` --references--> `Simuladores de red (Cisco Packet Tracer, GNS3, EVE-NG)`  [EXTRACTED]
  entregas/entrega-04-redes-y-propuesta-final/README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Las 4 entregas incrementales del proyecto** — entregas_entrega_01_fundamentos_y_riesgos_readme_entrega_01, entregas_entrega_02_seguridad_web_readme_entrega_02, entregas_entrega_03_seguridad_bases_datos_readme_entrega_03, entregas_entrega_04_redes_y_propuesta_final_readme_entrega_04, entregas_readme_metodologia_incremental [EXTRACTED 1.00]
- **Estándares y modelos de seguridad (ISO 27001/27002, NIST CSF)** — guia_guia_practicas_01_seguridad_informatica_iso_iec_27001, guia_guia_practicas_01_seguridad_informatica_iso_iec_27002, guia_guia_practicas_01_seguridad_informatica_nist_csf, guia_guia_practicas_01_seguridad_informatica_act2_fundamentos_estandares [EXTRACTED 1.00]
- **Flujo de configuración base asistido por agente IA (3 prompts)** — guia_instrucciones_base_estudiantes_prompt_1_analizar_guia, guia_instrucciones_base_estudiantes_prompt_2_estructura_entregas, guia_instrucciones_base_estudiantes_prompt_3_graphify, guia_instrucciones_base_estudiantes_guia_paso_a_paso [EXTRACTED 1.00]

## Communities (14 total, 0 thin omitted)

### Community 0 - "Fundamentos, estándares y riesgos"
Cohesion: 0.24
Nodes (12): Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos, Actividad 1: Caracterización del entorno organizacional y activos, Actividad 2: Fundamentos, modelos y estándares, Actividad 3: Gestión del riesgo, amenazas y vulnerabilidades, Actividad 8: Propuesta integral de seguridad informática, ISO/IEC 27001, ISO/IEC 27002, Matriz de riesgos (probabilidad x impacto) (+4 more)

### Community 1 - "Metodología incremental de entregas"
Cohesion: 0.10
Nodes (25): Entrega 04: Redes LAN/Wi-Fi, tráfico, propuesta integral y cierre, Estructura de cada entrega (documento, presentacion, guion-video, evidencias), Actividad 6: Seguridad en redes LAN e inalámbricas, Actividad 7: Análisis de tráfico, monitoreo y evidencias técnicas, Actividad 9: Presentación final (informe + video 10-15 min), Controles LAN (VLAN, ACL, port security, hardening), Entrega final semana 16 vía Aula Virtual (Moodle), Formato UEA del informe (Introducción, Desarrollo, Resultados, Conclusiones, Bibliografía APA 7, Anexos) (+17 more)

### Community 2 - "Seguridad web y bases de datos"
Cohesion: 0.33
Nodes (11): Entrega 02: Seguridad para sistemas web, Entrega 03: Seguridad en bases de datos, Actividad 4: Seguridad para sistemas web, Actividad 5: Seguridad en bases de datos, Consultas preparadas y validación de entradas, Inyección SQL (enfoque preventivo), Laboratorios web controlados (Juice Shop, DVWA, WebGoat), Principio de mínimo privilegio (roles admin/operativo/consulta) (+3 more)

### Community 3 - "Inventario y clasificación de activos: Hospital General Francisco de Orellana"
Cohesion: 0.15
Nodes (13): 1. Información, 2. Aplicaciones y software, 3. Servidores y equipos, 4. Red y comunicaciones, 5. Autenticación e identidades, 6. Nube y servicios de terceros, 7. Infraestructura física de soporte, 8. Personas (+5 more)

### Community 4 - "Guion"
Cohesion: 0.15
Nodes (12): 1. Introducción, 2. Desarrollo, 3. Resultados – Actividad 1, 3. Resultados – Actividad 2, 3. Resultados – Actividad 3, 4. Conclusiones, 5–6. Bibliografía, anexos y cierre, Guion (+4 more)

### Community 5 - "diagrama_entorno.py"
Cohesion: 0.21
Nodes (5): ruta(), svg(), mapa_svg(), markdown(), nivel()

### Community 6 - "informe-avance-entrega-01.md"
Cohesion: 0.12
Nodes (14): Numeral 2: personal por puesto, Numeral 8: contratación pública del hospital, Resumen LOTAIP del Hospital General Francisco de Orellana (10/2026), Anexo H. Sustento científico de los riesgos y controles, Estudios usados, Limitaciones de la evidencia, Relación con los controles propuestos, Relación con los riesgos (+6 more)

### Community 7 - "levantamiento_lotaip.py"
Cohesion: 0.23
Nodes (5): descargar(), filas(), get(), resumir(), texto()

### Community 8 - "Levantamiento de información pública: Hospital General Francisco de Orellana"
Cohesion: 0.22
Nodes (9): 1. Fuentes y método, 2.1 Identificación y capacidad (página del hospital), 2.2 Personal (LOTAIP numeral 2, octubre 2026), 2.3 Contratación pública (LOTAIP numeral 8, 2026), 2. Datos reales obtenidos, 3. Sistemas de uso obligatorio en el MSP (información pública general), 4. Información que se proyectará (ficticia), 5. Siguientes pasos de la Entrega 01 (+1 more)

### Community 9 - "Universidad Estatal Amazónica"
Cohesion: 0.10
Nodes (21): 1.1 Fundamentación teórica, 1.2 Antecedentes, 1.3 Justificación, 1.4 Objetivos, 1. Introducción, 2.1 Escenario y ubicación, 2.2 Consideraciones éticas, 2.3 Procedimiento (+13 more)

### Community 10 - "Sección 3. Gestión del riesgo, amenazas y vulnerabilidades"
Cohesion: 0.22
Nodes (9): 3.1 Amenazas internas y externas, 3.2 Perfiles de atacante, 3.3 Criterios de valoración, 3.4 Matriz de riesgos, 3.5 Priorización, Amenazas que pide la guía (3.1), Conclusión, Justificación de los primeros riesgos (+1 more)

### Community 11 - "presentacion-entrega-01.md"
Cohesion: 0.07
Nodes (28): 1.1–1.2 · Un hospital de 24 horas con solo dos personas en TIC, 1.3 · Se identificaron 52 activos en todas las categorías de la guía, 1.4 · El 54 % de los activos tiene criticidad alta, 1.5 · Diagrama del entorno: red segmentada en seis VLAN, 2.1 · Cada concepto de seguridad tiene un ejemplo concreto en el hospital, 2.2 · El caso se apoya en estándares internacionales y en la normativa ecuatoriana, 2.3 · Medidas de seguridad físicas y lógicas para el caso, 2.4 · Tabla activo–amenaza–vulnerabilidad–impacto–control (extracto de 23) (+20 more)

### Community 12 - "1. Introducción"
Cohesion: 0.22
Nodes (9): 1. Introducción, En Ecuador hay normas, pero falta llevarlas a la práctica, Justificación y objetivos, La seguridad protege tres propiedades y se gestiona por riesgos, Lo que muestran los estudios ecuatorianos, Los hospitales son blanco frecuente, y el factor humano pesa tanto como el técnico, Objetivo general, Objetivos específicos (+1 more)

### Community 13 - "generar-presentacion.js"
Cohesion: 0.11
Nodes (11): fa, iconPng(), main(), circleIcon(), path, pptxgen, React, ReactDOMServer (+3 more)

## Knowledge Gaps
- **10 isolated node(s):** `ISO/IEC 27001`, `ISO/IEC 27002`, `Marco de Ciberseguridad NIST (CSF)`, `Plan básico de respuesta ante incidentes`, `Controles LAN (VLAN, ACL, port security, hardening)` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 122 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Universidad Estatal Amazónica` connect `Universidad Estatal Amazónica` to `informe-avance-entrega-01.md`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `ISO/IEC 27001`, `ISO/IEC 27002`, `Marco de Ciberseguridad NIST (CSF)` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Metodología incremental de entregas` be split into smaller, more focused modules?**
  _Cohesion score 0.09885057471264368 - nodes in this community are weakly interconnected._
- **Why does `Inventario y clasificación de activos: Hospital General Francisco de Orellana` connect `Inventario y clasificación de activos: Hospital General Francisco de Orellana` to `informe-avance-entrega-01.md`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `informe-avance-entrega-01.md` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Why does `Sección 3. Gestión del riesgo, amenazas y vulnerabilidades` connect `Sección 3. Gestión del riesgo, amenazas y vulnerabilidades` to `informe-avance-entrega-01.md`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Universidad Estatal Amazónica` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._