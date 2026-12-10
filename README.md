# -2627-SI-Tanguila-Dina

Proyecto de la asignatura **Seguridad Informática (UEA-L-UFPTI-015)**, Universidad Estatal Amazónica: Dina Tanguila.

El proyecto se desarrolla en **cuatro entregas parciales e incrementales**. Cada una parte de lo logrado en la anterior e incluye un documento de avance, un video con su guion y diapositivas.

## Estructura del repositorio

```
.
├── README.md              ← este archivo (incluye el análisis de la guía)
├── Guia/                  ← PDF con la guía de la tarea
└── Entregas/
    ├── Entrega-01/        ← Act. 1–2: organización, activos y estándares
    ├── Entrega-02/        ← Act. 3–4: riesgos y seguridad web
    ├── Entrega-03/        ← Act. 5–6: bases de datos y redes LAN / Wi-Fi
    └── Entrega-04/        ← Act. 7–9: tráfico, propuesta integral e informe final
        ├── README.md          qué se hace en la etapa
        ├── documento-avance/
        ├── video/
        ├── diapositivas/
        └── evidencias/
```

Cada carpeta de entrega tiene un README con lo que se hará en esa etapa. Ver [Entregas/](Entregas/).

---

## Análisis de la guía

Fuente: [Guia/guia_practica_UEA-L-UFPTI-015_1_Seguridad Informática.pdf](Guia/)

### Datos generales

| Campo | Valor |
|-------|-------|
| Práctica | Guía de Prácticas #01 |
| Título | Diseño, análisis y evaluación de un esquema integral de seguridad informática para sistemas web, bases de datos y redes LAN e inalámbricas en un entorno organizacional controlado |
| Tipo | Prácticas experimentales de escritorio |
| Duración | 32 horas |
| Modalidad | Individual o en grupo (máximo 3 personas) |
| Calendario | Actividades de la semana 1 a la 15; **video e informe final al terminar la semana 16**, por el Aula Virtual (Moodle) |

### Qué pide la práctica, en resumen

Elegir una **organización ficticia o realista** (escuela, clínica, cooperativa, pequeña empresa…) y, sobre ella, construir paso a paso un **esquema integral de seguridad**: identificar sus activos, analizar riesgos, revisar la seguridad de su aplicación web, su base de datos y su red LAN e inalámbrica, observar tráfico de red y terminar con una **propuesta de seguridad** completa, un **informe** y un **video**.

La misma organización se usa en todas las actividades: cada una se apoya en la anterior.

### Las 9 actividades

| # | Actividad | Productos principales |
|---|-----------|------------------------|
| 1 | Caracterización del entorno organizacional y activos de información | Descripción de la organización, inventario de activos, clasificación por confidencialidad/integridad/disponibilidad, **diagrama general** del entorno (Draw.io, Lucidchart, Visio…) |
| 2 | Fundamentos, modelos y estándares | Conceptos de seguridad aplicados al caso, relación con **ISO/IEC 27001, 27002 y NIST CSF**, medidas físicas y lógicas, **tabla activo–amenaza–vulnerabilidad–impacto–control** |
| 3 | Gestión del riesgo, amenazas y vulnerabilidades | Amenazas internas y externas, perfiles de atacantes, **matriz de riesgos** (probabilidad × impacto) y priorización justificada |
| 4 | Seguridad para sistemas web | Escenario y arquitectura web, superficie de ataque, análisis según **OWASP**, revisión con **OWASP ZAP / Burp** sobre un laboratorio (Juice Shop, DVWA, WebGoat) con capturas, controles de desarrollo seguro |
| 5 | Seguridad en bases de datos | Activos y riesgos de la BD, esquema de **roles y mínimo privilegio**, controles en MySQL/PostgreSQL (usuarios, privilegios, respaldo, restauración, auditoría), análisis preventivo de **inyección SQL**, controles avanzados |
| 6 | Seguridad en redes LAN e inalámbricas | **Topología en Packet Tracer / GNS3** (router, switch, servidor, AP, VLAN, firewall), amenazas LAN, controles (VLAN, ACL, port security), diseño Wi-Fi seguro (WPA2/WPA3, red de invitados), comparación de configuraciones seguras e inseguras |
| 7 | Análisis de tráfico, monitoreo y evidencias | Captura con **Wireshark** o el simulador (ARP, ICMP, DNS, HTTP, TLS, DHCP), interpretación de origen/destino/protocolo/puerto/riesgo, revisión de logs (Wazuh u otros) |
| 8 | Propuesta integral de seguridad | Documento que integra todo: activos, matriz de riesgos, controles por área, políticas, monitoreo, respaldo, **plan de respuesta a incidentes**, **diagrama final** y justificación frente a la tríada CIA, la trazabilidad y la continuidad |
| 9 | Presentación final | **Informe** en formato UEA, **video de 10 a 15 min** y anexos |

### Formato del informe (formato UEA)

1. **Introducción**: fundamentación teórica, antecedentes y justificación, con citas de autores de **no más de 5 años**.
2. **Desarrollo**: actividades realizadas, escenarios (escritorio/virtual), ubicación y procedimientos.
3. **Resultados**: lo obtenido en cada actividad.
4. **Conclusiones**: hallazgos más relevantes, redactados a partir del objetivo.
5. **Bibliografía**: **APA 7.ª edición**.
6. **Anexos**: diagramas, capturas, matrices de riesgo, tablas de controles, evidencias de simuladores y herramientas, **enlace al video con acceso habilitado**.

### Video final (10–15 min): debe mostrar

Escenario organizacional · activos identificados · matriz de riesgos · análisis web · análisis de base de datos · diseño LAN e inalámbrico · evidencias de herramientas · propuesta integral · conclusiones.

### Herramientas sugeridas

| Área | Herramientas |
|------|--------------|
| Diagramas y presentación | Draw.io, Lucidchart, Visio, PowerPoint, Canva |
| Redes | Cisco Packet Tracer, GNS3, EVE-NG |
| Web | OWASP Juice Shop, DVWA, WebGoat, OWASP ZAP, Burp Suite Community |
| Bases de datos | MySQL, PostgreSQL, MariaDB, SQLite, phpMyAdmin |
| Tráfico y monitoreo | Wireshark, Wazuh, logs del sistema |
| Entorno | Kali Linux o equivalente, máquinas virtuales |

### Reglas éticas importantes

- Todas las pruebas se hacen **solo en entornos propios, simulados o autorizados** (laboratorios como Juice Shop/DVWA, simuladores, máquinas virtuales propias).
- **Prohibido** escanear, probar o acceder a sistemas reales sin autorización expresa.
- La inyección SQL se analiza **de forma conceptual y preventiva**.

### Plan de entregas propuesto

La guía no fija entregas intermedias: indica que las actividades se hacen de la semana 1 a la 15 y que todo se presenta en la semana 16. Esta división en cuatro entregas es una propuesta para avanzar de forma ordenada:

| Entrega | Semanas (aprox.) | Actividades | Resultado |
|---------|------------------|-------------|-----------|
| [1](Entregas/Entrega-01/) | 1–4 | 1 y 2 | Organización definida, activos, diagrama general, estándares y tabla de controles |
| [2](Entregas/Entrega-02/) | 5–8 | 3 y 4 | Matriz de riesgos y análisis de seguridad web con laboratorio y ZAP |
| [3](Entregas/Entrega-03/) | 9–12 | 5 y 6 | Seguridad de la base de datos y topología LAN/Wi-Fi segura |
| [4](Entregas/Entrega-04/) | 13–16 | 7, 8 y 9 | Análisis de tráfico, propuesta integral, informe final y video de 10–15 min |

### Decisiones pendientes antes de empezar

- [ ] ¿Trabajo individual o en grupo (máximo 3)?
- [ ] Organización elegida (nombre ficticio, sector, tamaño).
- [ ] Herramientas concretas: laboratorio web (Juice Shop o DVWA), motor de BD, simulador de red.
- [ ] Confirmar con el docente si hay fechas o entregables intermedios oficiales.
