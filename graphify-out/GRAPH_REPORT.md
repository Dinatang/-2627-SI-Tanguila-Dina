# Graph Report - -2627-SI-Tanguila-Dina  (2026-12-13)

## Corpus Check
- Corpus is ~4,031 words - fits in a single context window. You may not need a graph.

## Summary
- 55 nodes · 90 edges · 6 communities (5 shown, 1 thin omitted)
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.9)
- Token cost: 103,985 input · 0 output

## Community Hubs (Navigation)
- Fundamentos, estándares y riesgos
- Configuración base y Graphify
- Seguridad web y bases de datos
- Guía UEA, ética y entrega final
- Redes LAN/Wi-Fi y monitoreo
- Metodología de 4 entregas

## God Nodes (most connected - your core abstractions)
1. `Entrega 04: Redes LAN/Wi-Fi, tráfico, propuesta integral y cierre` - 11 edges
2. `Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos` - 10 edges
3. `Metodología incremental de entregas` - 8 edges
4. `Entrega 03: Seguridad en bases de datos` - 8 edges
5. `Guía de Prácticas #01: Esquema integral de seguridad informática` - 8 edges
6. `Entrega 02: Seguridad para sistemas web` - 7 edges
7. `Análisis de la guía` - 6 edges
8. `Hoja de ruta: 4 entregas incrementales` - 6 edges
9. `Actividad 2: Fundamentos, modelos y estándares` - 6 edges
10. `Guía paso a paso: configuración base del proyecto` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Hoja de ruta: 4 entregas incrementales` --semantically_similar_to--> `Metodología incremental de entregas`  [INFERRED] [semantically similar]
  README.md → entregas/README.md
- `Graphify como memoria persistente` --semantically_similar_to--> `graphify-out Knowledge Graph`  [INFERRED] [semantically similar]
  guia/INSTRUCCIONES_BASE_ESTUDIANTES.md → CLAUDE.md
- `Reglas éticas importantes` --references--> `Principios éticos: solo entornos controlados y autorizados`  [INFERRED]
  README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf
- `Metodología incremental de entregas` --cites--> `Guía de Prácticas #01: Esquema integral de seguridad informática`  [EXTRACTED]
  entregas/README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf
- `Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos` --implements--> `Actividad 1: Caracterización del entorno organizacional y activos`  [EXTRACTED]
  entregas/entrega-01-fundamentos-y-riesgos/README.md → guia/Guia_Practicas_01_Seguridad_Informatica.pdf

## Hyperedges (group relationships)
- **Las 4 entregas incrementales del proyecto** — entregas_entrega_01_fundamentos_y_riesgos_readme_entrega_01, entregas_entrega_02_seguridad_web_readme_entrega_02, entregas_entrega_03_seguridad_bases_datos_readme_entrega_03, entregas_entrega_04_redes_y_propuesta_final_readme_entrega_04, entregas_readme_metodologia_incremental [EXTRACTED 1.00]
- **Estándares y modelos de seguridad (ISO 27001/27002, NIST CSF)** — guia_guia_practicas_01_seguridad_informatica_iso_iec_27001, guia_guia_practicas_01_seguridad_informatica_iso_iec_27002, guia_guia_practicas_01_seguridad_informatica_nist_csf, guia_guia_practicas_01_seguridad_informatica_act2_fundamentos_estandares [EXTRACTED 1.00]
- **Flujo de configuración base asistido por agente IA (3 prompts)** — guia_instrucciones_base_estudiantes_prompt_1_analizar_guia, guia_instrucciones_base_estudiantes_prompt_2_estructura_entregas, guia_instrucciones_base_estudiantes_prompt_3_graphify, guia_instrucciones_base_estudiantes_guia_paso_a_paso [EXTRACTED 1.00]

## Communities (6 total, 1 thin omitted)

### Community 0 - "Fundamentos, estándares y riesgos"
Cohesion: 0.24
Nodes (12): Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos, Actividad 1: Caracterización del entorno organizacional y activos, Actividad 2: Fundamentos, modelos y estándares, Actividad 3: Gestión del riesgo, amenazas y vulnerabilidades, Actividad 8: Propuesta integral de seguridad informática, ISO/IEC 27001, ISO/IEC 27002, Matriz de riesgos (probabilidad x impacto) (+4 more)

### Community 1 - "Configuración base y Graphify"
Cohesion: 0.18
Nodes (10): graphify-out Knowledge Graph, Graphify Usage Rules (CLAUDE.md), Google Antigravity (agente de IA), Guía paso a paso: configuración base del proyecto, Prompt 1: analizar la guía PDF, Prompt 3: instalar e inicializar Graphify, Guía de la tarea (índice), Decisiones pendientes antes de empezar (+2 more)

### Community 2 - "Seguridad web y bases de datos"
Cohesion: 0.33
Nodes (11): Entrega 02: Seguridad para sistemas web, Entrega 03: Seguridad en bases de datos, Actividad 4: Seguridad para sistemas web, Actividad 5: Seguridad en bases de datos, Consultas preparadas y validación de entradas, Inyección SQL (enfoque preventivo), Laboratorios web controlados (Juice Shop, DVWA, WebGoat), Principio de mínimo privilegio (roles admin/operativo/consulta) (+3 more)

### Community 3 - "Guía UEA, ética y entrega final"
Cohesion: 0.24
Nodes (7): Actividad 9: Presentación final (informe + video 10-15 min), Entrega final semana 16 vía Aula Virtual (Moodle), Formato UEA del informe (Introducción, Desarrollo, Resultados, Conclusiones, Bibliografía APA 7, Anexos), Guía de Prácticas #01: Esquema integral de seguridad informática, Universidad Estatal Amazónica (UEA), Análisis de la guía, Herramientas sugeridas

### Community 4 - "Redes LAN/Wi-Fi y monitoreo"
Cohesion: 0.36
Nodes (8): Entrega 04: Redes LAN/Wi-Fi, tráfico, propuesta integral y cierre, Actividad 6: Seguridad en redes LAN e inalámbricas, Actividad 7: Análisis de tráfico, monitoreo y evidencias técnicas, Controles LAN (VLAN, ACL, port security, hardening), Simuladores de red (Cisco Packet Tracer, GNS3, EVE-NG), Wazuh y revisión de logs, Wi-Fi seguro (WPA2/WPA3, red de invitados), Wireshark (captura ARP, ICMP, DNS, HTTP, TLS, DHCP)

## Knowledge Gaps
- **11 isolated node(s):** `Graphify Usage Rules (CLAUDE.md)`, `Decisiones pendientes antes de empezar`, `Herramientas sugeridas`, `Google Antigravity (agente de IA)`, `Universidad Estatal Amazónica (UEA)` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 11 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Entrega 04: Redes LAN/Wi-Fi, tráfico, propuesta integral y cierre` connect `Redes LAN/Wi-Fi y monitoreo` to `Fundamentos, estándares y riesgos`, `Seguridad web y bases de datos`, `Guía UEA, ética y entrega final`, `Metodología de 4 entregas`?**
  _High betweenness centrality (0.315) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Metodología incremental de entregas` (e.g. with `Prompt 2: estructura de 4 entregas` and `Hoja de ruta: 4 entregas incrementales`) actually correct?**
  _`Metodología incremental de entregas` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Graphify Usage Rules (CLAUDE.md)`, `Decisiones pendientes antes de empezar`, `Herramientas sugeridas` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos` connect `Fundamentos, estándares y riesgos` to `Configuración base y Graphify`, `Seguridad web y bases de datos`, `Guía UEA, ética y entrega final`, `Metodología de 4 entregas`?**
  _High betweenness centrality (0.303) - this node is a cross-community bridge._
- **Why does `Metodología incremental de entregas` connect `Metodología de 4 entregas` to `Fundamentos, estándares y riesgos`, `Seguridad web y bases de datos`, `Guía UEA, ética y entrega final`, `Redes LAN/Wi-Fi y monitoreo`?**
  _High betweenness centrality (0.284) - this node is a cross-community bridge._