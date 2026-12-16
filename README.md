# -2627-SI-Tanguila-Dina

Proyecto de la asignatura **Seguridad Informática (UEA-L-UFPTI-015)**, Universidad Estatal Amazónica: Dina Tanguila.

El proyecto se desarrolla en **cuatro entregas parciales e incrementales**. Cada una parte de lo logrado en la anterior e incluye un documento de avance, un video con su guion y diapositivas.

## Estado del proyecto

| Aspecto | Estado |
|---------|--------|
| Organización del caso de estudio | ✅ **Hospital General Francisco de Orellana** (MSP, El Coca). Datos reales de fuentes públicas; lo no público se proyecta |
| Modalidad | ⏳ Por definir: individual o grupo (máx. 3) |
| Estructura base del repositorio | ✅ Lista |
| Entrega 01 · Fundamentos y riesgos | 🔄 En curso: levantamiento e inventario de activos listos |
| Entrega 02 · Seguridad web | ⏳ No iniciada |
| Entrega 03 · Seguridad en bases de datos | ⏳ No iniciada |
| Entrega 04 · Redes y propuesta final | ⏳ No iniciada |

## Estructura del repositorio

```
.
├── README.md                                  ← análisis de la guía y hoja de ruta
├── guia/
│   ├── Guia_Practicas_01_Seguridad_Informatica.pdf
│   └── INSTRUCCIONES_BASE_ESTUDIANTES.md
└── entregas/
    ├── README.md                              ← metodología incremental
    ├── entrega-01-fundamentos-y-riesgos/      ← secciones 1, 2 y 3
    ├── entrega-02-seguridad-web/              ← acumulado + sección 4
    ├── entrega-03-seguridad-bases-datos/      ← acumulado + sección 5
    └── entrega-04-redes-y-propuesta-final/    ← acumulado + secciones 6, 7, 8 y 9
        ├── README.md
        ├── documento/        informe de avance (formato UEA)
        ├── presentacion/     diapositivas
        ├── guion-video/      guion cronometrado del video
        └── evidencias/       diagramas, matrices, scripts y capturas
```

---

## Análisis de la guía

Fuente: [guia/Guia_Practicas_01_Seguridad_Informatica.pdf](guia/Guia_Practicas_01_Seguridad_Informatica.pdf)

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

### Hoja de ruta: 4 entregas incrementales

La guía solo fija la entrega final (semana 16). Para avanzar de forma ordenada, el trabajo se divide en 4 entregas acumulativas alineadas con los bloques de la guía. Ver [entregas/](entregas/).

| Entrega | Semanas (aprox.) | Secciones | Resultado |
|---------|------------------|-----------|-----------|
| [01 · Fundamentos y riesgos](entregas/entrega-01-fundamentos-y-riesgos/) | 1–4 | 1, 2 y 3 | Organización, activos, diagrama general, estándares, tabla de controles y matriz de riesgos |
| [02 · Seguridad web](entregas/entrega-02-seguridad-web/) | 5–8 | acumulado + 4 | Arquitectura web, análisis OWASP y revisión con ZAP sobre un laboratorio |
| [03 · Bases de datos](entregas/entrega-03-seguridad-bases-datos/) | 9–12 | acumulado + 5 | Roles y privilegios, controles en el SGBD y prevención de inyección SQL |
| [04 · Redes y propuesta final](entregas/entrega-04-redes-y-propuesta-final/) | 13–16 | acumulado + 6, 7, 8 y 9 | Topología LAN/Wi-Fi, análisis de tráfico, propuesta integral, informe final y video de 10–15 min |

### Decisiones pendientes antes de empezar

- [ ] ¿Trabajo individual o en grupo (máximo 3)?
- [x] Organización elegida: Hospital General Francisco de Orellana (sector salud público, 326 servidores, 59 camas).
- [ ] Herramientas concretas: laboratorio web (Juice Shop o DVWA), motor de BD, simulador de red.
- [ ] Confirmar con el docente si hay fechas o entregables intermedios oficiales.
