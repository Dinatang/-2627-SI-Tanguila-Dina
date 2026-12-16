# Universidad Estatal Amazónica

**Carrera:** _[nombre de la carrera]_
**Asignatura:** Seguridad Informática (UEA-L-UFPTI-015)
**Guía de Prácticas #01:** Diseño, análisis y evaluación de un esquema integral de seguridad informática para sistemas web, bases de datos y redes LAN e inalámbricas en un entorno organizacional controlado

## Informe de avance – Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos

**Caso de estudio:** Hospital General Francisco de Orellana (Ministerio de Salud Pública del Ecuador)
**Estudiante:** Dina Tanguila
**Docente:** _[nombre del docente]_
**Fecha:** diciembre de 2026

---

## Resumen

Este informe presenta la primera de cuatro entregas incrementales de la Guía de Prácticas #01. El caso de estudio es el Hospital General Francisco de Orellana (HGFO), un hospital público de 24 horas en El Coca, provincia de Orellana. Con información pública (página institucional y datos de la Ley Orgánica de Transparencia y Acceso a la Información Pública, LOTAIP) se caracterizó la organización: 326 servidores, 59 camas de hospitalización, 14 consultorios y un equipo de tecnologías de la información de solo dos personas. Lo que no es público se proyectó de forma ficticia y está marcado como tal. Se inventariaron 52 activos de información, valorados según confidencialidad, integridad y disponibilidad. Se relacionaron con ISO/IEC 27001:2022, ISO/IEC 27002:2022 y NIST CSF 2.0, y se analizaron 23 riesgos. Sin controles, 12 riesgos son críticos. Con los controles propuestos, ninguno queda en nivel crítico ni alto.

**Palabras clave:** seguridad de la información, gestión de riesgos, sector salud, ISO/IEC 27001, NIST CSF.

---

## 1. Introducción

### 1.1 Fundamentación teórica

La seguridad de la información busca proteger tres propiedades: la **confidencialidad** (solo accede quien está autorizado), la **integridad** (la información es exacta y completa) y la **disponibilidad** (está accesible cuando se necesita). Estas tres propiedades forman la llamada tríada CIA, y sobre ellas se construyen los sistemas de gestión de seguridad de la información (SGSI) definidos en la norma ISO/IEC 27001:2022 (International Organization for Standardization [ISO], 2022a). Esta norma exige identificar los activos, analizar sus riesgos y elegir controles. La norma ISO/IEC 27002:2022 orienta cómo aplicar esos controles, agrupados en cuatro temas: organizacionales, de personas, físicos y tecnológicos (ISO, 2022b).

El Marco de Ciberseguridad del NIST, versión 2.0, complementa este enfoque. Organiza las actividades en seis funciones: gobernar, identificar, proteger, detectar, responder y recuperar (National Institute of Standards and Technology [NIST], 2024). Su versión 2.0 añadió la función de **gobernar**, que pone la ciberseguridad en el nivel de decisión de la organización y destaca el riesgo de la cadena de suministro.

La **gestión del riesgo** combina dos factores: la probabilidad de que una amenaza aproveche una vulnerabilidad y el impacto que eso causaría sobre un activo. El resultado permite priorizar y decidir el tratamiento: mitigar, transferir, aceptar o evitar (ISO, 2022a).

### 1.2 Antecedentes

El sector salud es uno de los más atacados. La Agencia de la Unión Europea para la Ciberseguridad identificó el ransomware como la principal amenaza para hospitales y servicios de salud, por encima de las fugas de datos y de los ataques a la cadena de suministro (European Union Agency for Cybersecurity [ENISA], 2023). El informe de Verizon (2024) también señala que en el sector salud muchas brechas se originan en el propio personal, ya sea por errores o por mal uso de privilegios. La guía del Departamento de Salud de los Estados Unidos sobre buenas prácticas de ciberseguridad para el sector salud coincide en que el phishing, el ransomware y la pérdida de equipos son las amenazas más frecuentes (Health Sector Coordinating Council & U.S. Department of Health and Human Services [HHS], 2023).

En Ecuador, la **Ley Orgánica de Protección de Datos Personales** trata los datos de salud como categoría especial. Exige medidas de seguridad adecuadas y la notificación de las vulneraciones (Asamblea Nacional del Ecuador, 2021). Las entidades públicas, entre ellas los hospitales del Ministerio de Salud Pública (MSP), deben además aplicar el **Esquema Gubernamental de Seguridad de la Información (EGSI)**, basado en ISO/IEC 27001 (Ministerio de Telecomunicaciones y de la Sociedad de la Información [MINTEL], 2024).

### 1.3 Justificación

Se eligió el Hospital General Francisco de Orellana por tres razones:

1. **Relevancia.** Es un hospital de referencia en la Amazonía, que atiende las 24 horas a más de 209 000 beneficiarios (Ministerio de Salud Pública [MSP], 2026). Una falla de seguridad puede afectar directamente la vida de los pacientes.
2. **Información disponible.** Como entidad pública, publica por la LOTAIP datos sobre su personal, sus compras y su estructura (Defensoría del Pueblo, 2026). Esto permite un análisis realista sin intervenir sus sistemas.
3. **Condiciones particulares.** Tiene un equipo TIC muy pequeño, depende de plataformas centrales del MSP y está en una zona con cortes eléctricos y lluvias intensas. Estas condiciones hacen el caso interesante para el análisis de riesgos.

### 1.4 Objetivos

**Objetivo general:** Caracterizar el entorno tecnológico del Hospital General Francisco de Orellana y analizar sus riesgos de seguridad de la información, como base para un esquema integral de seguridad.

**Objetivos específicos:**

1. Describir la organización e inventariar sus activos de información, clasificándolos según confidencialidad, integridad y disponibilidad.
2. Relacionar los activos con amenazas, vulnerabilidades y controles basados en ISO/IEC 27001/27002 y NIST CSF 2.0.
3. Construir una matriz de riesgos que permita priorizar el tratamiento.

---

## 2. Desarrollo

### 2.1 Escenario y ubicación

La práctica es de **escritorio**. El trabajo se hizo sobre fuentes públicas y documentación. No hubo acceso físico al hospital ni a sus sistemas.

| Aspecto | Detalle |
|---|---|
| Organización | Hospital General Francisco de Orellana, MSP |
| Ubicación | Parroquia Puerto Francisco de Orellana (El Coca), cantón y provincia de Orellana |
| Período de datos | Información LOTAIP de octubre de 2026 |
| Herramientas | Python (descarga y análisis de datos públicos), Markdown, SVG y draw.io (diagramas), Git y GitHub (control de versiones) |

### 2.2 Consideraciones éticas

Se siguieron las reglas éticas de la guía:

- Solo se usó **información pública**: la página institucional del hospital, el portal de transparencia del MSP y el Portal Nacional de Transparencia de la Defensoría del Pueblo.
- **No se escanearon, probaron ni accedieron** redes, servidores ni sistemas del hospital ni de otras entidades.
- Los datos del personal se procesaron **de forma agregada**: se contaron puestos sin registrar nombres. Los archivos originales, que contienen nombres, no se publicaron.
- Lo que no se pudo conocer con fuentes públicas se **proyectó** de forma ficticia y está marcado en cada tabla con **[P]**. Los datos reales se marcan con **[R]** y los inferidos con **[I]**.
- Las vulnerabilidades analizadas son **supuestas** para el caso de estudio. No son hallazgos sobre los sistemas reales del hospital.

### 2.3 Procedimiento

**Fase 1: levantamiento de información pública.** Se revisó la página del hospital en el portal del MSP, de donde se obtuvieron la cartera de servicios, las camas y los beneficiarios. Los enlaces de transparencia del MSP llevan al Portal Nacional de Transparencia. Allí, la propia página pública consulta un servicio que devuelve, para cada numeral del Art. 19 de la LOTAIP, archivos CSV con los datos, los metadatos y un diccionario. Con un script en Python se repitió esa misma consulta para octubre de 2026, con una pausa de un segundo entre peticiones. Luego se filtraron los registros del hospital (Anexo A):

- **Numeral 2 (directorio y distributivo):** personal del hospital por puesto.
- **Numeral 8 (contratación pública):** compras que revelan activos, como equipos biomédicos, seguros de equipo electrónico, climatización y rastreo satelital.

**Fase 2: caracterización e inventario (Actividad 1).** Con los datos reales, las plataformas obligatorias del MSP (inferidas) y la infraestructura proyectada se construyó un inventario de activos en ocho categorías. Cada activo se valoró de 1 a 3 en confidencialidad, integridad y disponibilidad (Anexo B). Después se elaboró el diagrama general del entorno tecnológico (Anexo C).

**Fase 3: fundamentos y estándares (Actividad 2).** Se aplicaron al hospital los conceptos de seguridad y se relacionaron los activos con amenazas, vulnerabilidades, impactos y controles. Cada control se vinculó con su código de ISO/IEC 27002:2022 y su función de NIST CSF 2.0 (Anexo D).

**Fase 4: gestión del riesgo (Actividad 3).** Se identificaron amenazas internas y externas y perfiles de atacante. Cada riesgo se valoró en una escala de 1 a 5 de probabilidad y de impacto. Se calcularon el riesgo inherente y el residual y se priorizó el tratamiento (Anexo E).

---

## 3. Resultados

### 3.1 Caracterización de la organización

| Característica | Valor | Origen |
|---|---|---|
| Tipo | Hospital general público del MSP, atención 24 horas | R |
| Beneficiarios | 155 453 directos y 54 200 indirectos (209 653 en total) | R |
| Capacidad | 59 camas de hospitalización, 18 de observación en emergencia, 14 consultorios, 2 quirófanos, centro obstétrico | R |
| Servicios de apoyo | Laboratorio 24 h, medicina transfusional 24 h, imagenología (rayos X, ecografía, tomografía, mamografía, eco-doppler), sala de primera acogida | R |
| Personal | 326 servidores: 83 enfermeros/as, 43 auxiliares de enfermería, 61 médicos generales y unos 40 especialistas, además de personal técnico y administrativo | R |
| **Equipo TIC** | **2 personas**: 1 analista de TIC y 1 asistente de soporte técnico | R |
| Correo institucional | Dominio `hfo.gob.ec` | R |
| Sistemas | PRAS, Quipux, eSIGEF/eSByE, Compras Públicas, agendamiento 171 y firma electrónica | I |
| Infraestructura local | Servidores de dominio, LIS/PACS y respaldos; red segmentada en VLAN; Wi-Fi para el personal y para invitados | P |

**Necesidades de protección:** los datos de salud (historias clínicas, resultados, transfusiones e imágenes) y la continuidad de la atención de emergencia son lo que más debe protegerse.

### 3.2 Inventario y clasificación de activos

Se identificaron **52 activos**: 19 reales, 12 inferidos y 21 proyectados.

| Categoría | Activos | Criticidad Alta | Media | Baja |
|---|---|---|---|---|
| Información | 13 | 7 | 5 | 1 |
| Aplicaciones | 10 | 4 | 6 | 0 |
| Servidores y equipos | 11 | 8 | 2 | 1 |
| Red y comunicaciones | 6 | 2 | 4 | 0 |
| Autenticación | 3 | 3 | 0 | 0 |
| Nube y terceros | 3 | 1 | 2 | 0 |
| Infraestructura física | 4 | 1 | 3 | 0 |
| Personas | 2 | 2 | 0 | 0 |
| **Total** | **52** | **28** | **22** | **2** |

Los activos más críticos (valor 9 de 9) son las historias clínicas, los resultados de laboratorio, los registros de medicina transfusional, los respaldos, PRAS, el sistema de laboratorio, los servidores de dominio y de aplicaciones, los equipos de imagenología y laboratorio, el firewall, las cuentas privilegiadas, las plataformas del MSP, el cuarto de equipos y el equipo TIC.

### 3.3 Diagrama general del entorno tecnológico

![Diagrama general del entorno tecnológico del HGFO](../evidencias/diagramas/entorno-tecnologico.svg)

*Figura 1.* Diagrama lógico del entorno tecnológico del HGFO. Elaboración propia.

El diagrama muestra tres niveles:

1. **Zona externa:** plataformas del MSP, servicios de terceros y usuarios.
2. **Cuarto de equipos:** firewall, switch de núcleo, servidores en la VLAN 100 y VLAN 99 de gestión.
3. **Seis VLAN de acceso:** clínica, administrativa, biomédica aislada, Wi-Fi del personal, Wi-Fi de invitados aislada, y voz y seguridad.

### 3.4 Fundamentos, estándares y controles

Los conceptos de seguridad se aplicaron a situaciones concretas del hospital. Por ejemplo, el **no repudio** se garantiza con la firma electrónica de recetas y certificados, y la **continuidad** con procedimientos en papel cuando PRAS no está disponible. Los activos se relacionaron con ISO/IEC 27001/27002:2022, NIST CSF 2.0, el EGSI, la LOPDP y la LOTAIP.

Se construyó una tabla de **23 combinaciones** de activo, amenaza, vulnerabilidad, impacto y control. Cubre todos los activos de criticidad alta, y sus controles incluyen las seis funciones de NIST CSF 2.0. Predominan los controles de la función **Proteger**. **Detectar** y **Recuperar** son las más débiles y se reforzarán en las siguientes entregas.

Un hallazgo surge de la propia transparencia: el directorio que exige la LOTAIP publica los correos institucionales de los 326 servidores. Es información que la ley obliga a publicar, pero un atacante puede usarla para preparar campañas de phishing dirigido. Por eso la autenticación multifactor y la capacitación son controles prioritarios.

### 3.5 Matriz de riesgos y priorización

Se valoraron 23 riesgos en una escala de 1 a 5 de probabilidad y de impacto.

| Nivel | Rango | Riesgo inherente | Riesgo residual |
|---|---|---|---|
| Crítico | 15–25 | 12 | 0 |
| Alto | 10–14 | 10 | 0 |
| Medio | 5–9 | 1 | 18 |
| Bajo | 1–4 | 0 | 5 |

![Mapa de calor de riesgos](../evidencias/diagramas/mapa-calor-riesgos.svg)

*Figura 2.* Mapa de calor del riesgo inherente y residual. Elaboración propia.

**Los diez riesgos prioritarios:**

| Prioridad | Riesgo | Nivel inherente | Tratamiento |
|---|---|---|---|
| 1 | R02 Ransomware por correo | 20 Crítico | Mitigar: EDR, parches, sin administrador local, filtrado de correo |
| 2 | R09 Robo de credenciales por phishing dirigido | 20 Crítico | Mitigar: MFA, política de contraseñas, simulacros |
| 3 | R01 Acceso indebido a historias clínicas | 16 Crítico | Mitigar: cuentas personales, bloqueo de pantalla, revisión de accesos |
| 4 | R12 Caída del enlace de Internet | 16 Crítico | Mitigar: enlace de respaldo probado, acuerdo de servicio |
| 5 | R17 Cortes eléctricos y sobrecalentamiento | 16 Crítico | Mitigar: mantenimiento de UPS y generador, sensores |
| 6 | R21 Equipo TIC insuficiente (2 personas) | 16 Crítico | Mitigar: procedimientos, guardia, apoyo zonal del MSP |
| 7 | R03 Pérdida o cifrado de respaldos | 15 Crítico | Mitigar: regla 3-2-1, copia inmutable, pruebas |
| 8 | R05 Caída del sistema durante una transfusión | 15 Crítico | Mitigar: contingencia manual, doble verificación |
| 9 | R06 Malware en equipos biomédicos y PACS | 15 Crítico | Mitigar: VLAN biomédica aislada |
| 10 | R10 Abuso de la cuenta de administrador | 15 Crítico | Mitigar: cuentas nominales con MFA, registro |

La matriz completa, con los 23 riesgos, la justificación de las prioridades y los perfiles de atacante, está en el Anexo E.

---

## 4. Conclusiones

1. **Sobre la caracterización y el inventario.** Se caracterizó el hospital con información pública y se identificaron 52 activos. El 54 % tiene criticidad alta. Los más valiosos son los datos de salud, por el daño que causa su divulgación o alteración y por las exigencias de la LOPDP. El hospital depende mucho de plataformas del MSP que no controla, lo que convierte sus cuentas de acceso y sus equipos en el punto que debe proteger.
2. **Sobre fundamentos y estándares.** ISO/IEC 27002:2022 y NIST CSF 2.0 permitieron proponer un control concreto para cada amenaza y comprobar que los controles cubren las seis funciones del marco. Las funciones de detección y recuperación son las más débiles, por lo que el monitoreo y la respuesta a incidentes deben reforzarse en las siguientes entregas.
3. **Sobre la gestión del riesgo.** El análisis encontró 12 riesgos críticos. Los de mayor nivel son el ransomware y el phishing dirigido, favorecido este último por la publicación obligatoria de correos institucionales. Con los controles propuestos ningún riesgo queda crítico ni alto. Las medidas que reducen varios riesgos a la vez son las más eficientes: autenticación multifactor, capacitación, segmentación de la red, respaldos probados y fortalecimiento del equipo TIC.
4. **Sobre el equipo TIC.** Que solo haya dos personas de TIC para un hospital de 24 horas, un dato real, es una debilidad organizacional que agrava todos los demás riesgos. Ningún control técnico compensa la falta de personas que lo operen.

---

## 5. Bibliografía

Asamblea Nacional del Ecuador. (2021). *Ley Orgánica de Protección de Datos Personales*. Registro Oficial Suplemento 459, 26 de mayo de 2021.

Asamblea Nacional del Ecuador. (2023). *Ley Orgánica de Transparencia y Acceso a la Información Pública*. Registro Oficial Suplemento 245, 7 de febrero de 2023.

Defensoría del Pueblo del Ecuador. (2026). *Portal Nacional de Transparencia: Ministerio de Salud Pública*. https://transparencia.dpe.gob.ec/entidades/31

European Union Agency for Cybersecurity. (2023). *ENISA threat landscape: Health sector*. https://www.enisa.europa.eu/publications/health-threat-landscape

Health Sector Coordinating Council & U.S. Department of Health and Human Services. (2023). *Health industry cybersecurity practices: Managing threats and protecting patients* (2023 ed.). https://405d.hhs.gov/

International Organization for Standardization. (2022a). *Information security, cybersecurity and privacy protection — Information security management systems — Requirements* (ISO/IEC 27001:2022).

International Organization for Standardization. (2022b). *Information security, cybersecurity and privacy protection — Information security controls* (ISO/IEC 27002:2022).

Ministerio de Salud Pública del Ecuador. (2026). *Hospital General Francisco de Orellana*. https://www.salud.gob.ec/hospital-general-francisco-de-orellana/

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2024). *Esquema Gubernamental de Seguridad de la Información (EGSI), versión 3.0*.

National Institute of Standards and Technology. (2024). *The NIST Cybersecurity Framework (CSF) 2.0* (NIST CSWP 29). https://doi.org/10.6028/NIST.CSWP.29

Verizon. (2024). *2024 Data breach investigations report*. https://www.verizon.com/business/resources/reports/dbir/

---

## 6. Anexos

| Anexo | Contenido | Archivo |
|---|---|---|
| A | Levantamiento de información pública: fuentes, método y datos reales | [levantamiento-informacion-publica.md](../evidencias/levantamiento-informacion-publica.md) y [resumen LOTAIP](../evidencias/datos-lotaip/resumen-hgfo-2026-10.md) |
| B | Inventario y clasificación CIA de 52 activos | [inventario-activos.md](../evidencias/inventario-activos.md) |
| C | Diagrama general del entorno tecnológico (editable) | [entorno-tecnologico.drawio](../evidencias/diagramas/entorno-tecnologico.drawio) |
| D | Conceptos, estándares, medidas físicas y lógicas, y tabla activo–amenaza–vulnerabilidad–impacto–control | [tabla-activo-amenaza-control.md](../evidencias/tabla-activo-amenaza-control.md) |
| E | Amenazas, perfiles de atacante, matriz de riesgos y priorización | [matriz-riesgos.md](../evidencias/matriz-riesgos.md) |
| F | Scripts de levantamiento, diagrama y matriz | [scripts/](../evidencias/scripts/) |
| G | Enlace al video de la entrega | _[pendiente: enlace con acceso habilitado]_ |
