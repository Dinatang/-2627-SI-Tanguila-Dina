---
marp: true
theme: default
paginate: true
size: 16:9
title: Entrega 01 – Hospital General Francisco de Orellana
header: "Universidad Estatal Amazónica · Seguridad Informática"
footer: "Guía de Prácticas #01 · Entrega 01 · Hospital General Francisco de Orellana"
style: |
  :root { --teal: #4f9a96; --oscuro: #263238; --rojo: #c0392b; --ambar: #e67e22; }
  section { font-family: "Segoe UI", Arial, sans-serif; font-size: 24px; color: var(--oscuro); padding: 60px 64px 50px; background: #fff; }
  header { color: #8a9aa6; font-size: 14px; top: 18px; }
  footer { color: #8a9aa6; font-size: 13px; }
  section::after { color: var(--teal); font-weight: bold; font-size: 16px; }
  h1 { color: var(--teal); font-size: 44px; margin-bottom: 8px; }
  h2 { color: var(--oscuro); font-size: 32px; margin: 0 0 18px; padding-left: 14px; border-left: 8px solid var(--teal); }
  h3 { color: var(--teal); font-size: 24px; margin: 10px 0 6px; }
  strong { color: var(--oscuro); }
  table { font-size: 18px; border-collapse: collapse; margin: 0 auto; }
  th { background: var(--teal); color: #fff; padding: 6px 10px; }
  td { padding: 5px 10px; border-bottom: 1px solid #dfe6ea; }
  blockquote { border: none; color: #6b7b86; font-size: 15px; margin-top: 14px; padding: 0; }
  img { display: block; margin: 0 auto; }
  section.portada { background: var(--oscuro); color: #fff; justify-content: center; }
  section.portada h1 { color: #fff; font-size: 46px; }
  section.portada h2 { color: #9fd3cf; border: none; padding: 0; font-size: 28px; }
  section.portada strong { color: #9fd3cf; }
  section.portada header, section.portada footer { display: none; }
  section.seccion { background: var(--teal); color: #fff; justify-content: center; }
  section.seccion h1 { color: #fff; font-size: 60px; }
  section.seccion p { color: #e6f2f1; font-size: 26px; }
  section.seccion header, section.seccion footer { color: #d4ebe9; }
  section.cifras table { font-size: 22px; }
  section.cifras td:first-child { font-size: 44px; font-weight: bold; color: var(--rojo); text-align: center; width: 170px; }
  section.denso table { font-size: 15.5px; }
  section.denso td, section.denso th { padding: 3px 8px; }
  section.biblio { font-size: 14.5px; }
  section.biblio p { margin: 4px 0; padding-left: 28px; text-indent: -28px; }
---

<!-- _class: portada -->
<!-- _paginate: false -->

# Diseño, análisis y evaluación de un esquema integral de seguridad informática

## Entrega 01 · Fundamentos, entorno organizacional y gestión de riesgos

**Caso de estudio:** Hospital General Francisco de Orellana (MSP)

Dina Tanguila · Ingeniería en Telecomunicaciones e Informática
Seguridad Informática (UEA-L-UFPTI-015) · Docente: _[nombre]_
Universidad Estatal Amazónica · Diciembre 2026

<!--
Presentarse: nombre, carrera, asignatura.
Decir que es la primera de cuatro entregas de la Guía de Prácticas #01 y que cubre las actividades 1, 2 y 3.
-->

---

## La presentación sigue el formato UEA

| Sección | Contenido |
|---|---|
| **1. Introducción** | Fundamentación teórica, antecedentes, justificación y objetivos |
| **2. Desarrollo** | Escenario, ubicación y procedimiento |
| **3. Resultados** | Actividad 1: entorno y activos · Actividad 2: fundamentos y estándares · Actividad 3: gestión del riesgo |
| **4. Conclusiones** | Hallazgos según los objetivos |
| **5. Bibliografía** | APA 7, fuentes de 2021 a 2026 |
| **6. Anexos** | Matrices, diagramas, scripts y evidencias |

<!--
Explicar que se sigue la estructura del formato UEA que pide la guía, y que los resultados se presentan actividad por actividad, con la numeración de la guía (1.1 a 3.4).
-->

---

<!-- _class: seccion -->

# 1. Introducción

Fundamentación teórica · Antecedentes · Justificación · Objetivos

---

## La seguridad protege tres propiedades y se gestiona por riesgos

| Concepto | Qué aporta |
|---|---|
| **Tríada CIA** | Confidencialidad, integridad y disponibilidad de la información |
| **ISO/IEC 27001:2022** | Sistema de gestión (SGSI): identificar activos, analizar riesgos y elegir controles |
| **ISO/IEC 27002:2022** | 93 controles en 4 temas: organizacionales, de personas, físicos y tecnológicos |
| **NIST CSF 2.0** | 6 funciones: Gobernar, Identificar, Proteger, Detectar, Responder, Recuperar |
| **Riesgo** | Probabilidad × impacto → tratamiento: mitigar, transferir, aceptar o evitar |

> ISO (2022a, 2022b); NIST (2024).

<!--
Fundamentación teórica. Recalcar que el riesgo es la combinación de probabilidad e impacto, y que de ahí sale la priorización que veremos al final.
NIST 2.0 agregó la función Gobernar.
-->

---

<!-- _class: cifras -->

## Los hospitales son blanco frecuente, y el factor humano pesa tanto como el técnico

| | |
|---|---|
| **N.º 1** | El ransomware es la principal amenaza para el sector salud en Europa (ENISA, 2023) |
| **Mayoría** | De los registros de salud expuestos en EE. UU. 2015–2020, la mayoría se debió a fallas humanas; el phishing fue la causa que más expuso (Yeo y Banfield, 2022) |
| **97,6 %** | Del personal de salud encuestado en España usa solo contraseña (Herrera Montano et al., 2025) |
| **38 %** | Solo el 38 % resistió un correo de phishing personalizado en un hospital italiano (Rizzoni et al., 2022) |

> Kumar et al. (2026): la mayoría de los ataques a hospitales de 2016 a 2021 fueron ransomware que entró por phishing o se aprovechó de sistemas sin parches.

<!--
Antecedentes internacionales. Dar las cifras con calma: son el sustento científico del análisis.
Mencionar que todas las fuentes son de los últimos cinco años, como pide la guía.
-->

---

## En Ecuador hay normas, pero falta llevarlas a la práctica

- **LOPDP (2021):** los datos de salud son **categoría especial**
- **EGSI v3 (MINTEL, 2024):** seguridad de la información obligatoria en el sector público, basada en ISO 27001
- **LOTAIP (2023):** obliga a publicar información, como el directorio del personal

### Lo que muestran los estudios ecuatorianos

- Brecha entre la normativa y su aplicación en las instituciones públicas (Ávila-Coello, 2024)
- Mal uso de usuarios y contraseñas en historias clínicas digitales (Ortega y Martínez, 2024)
- En un hospital público, ningún aspecto de la privacidad supera el 50 % de aprobación (Valdospin Sánchez et al., 2024)

<!--
Antecedentes nacionales. La idea clave: las normas existen, pero no se aplican del todo. Esto justifica hacer el análisis.
-->

---

## Justificación y objetivos

### ¿Por qué el Hospital General Francisco de Orellana?

**Relevancia:** atiende las 24 h a 209 653 beneficiarios · **Datos públicos:** LOTAIP · **Condiciones particulares:** 2 personas de TIC, dependencia del MSP, clima amazónico

### Objetivo general

Caracterizar el entorno tecnológico del HGFO y analizar sus riesgos de seguridad de la información, como base para un esquema integral de seguridad.

### Objetivos específicos

1. Describir la organización e inventariar y clasificar sus activos (CIA)
2. Relacionar activos, amenazas, vulnerabilidades y controles con ISO 27001/27002 y NIST CSF
3. Construir y priorizar una matriz de riesgos

<!--
Leer el objetivo general. Los tres específicos corresponden a las actividades 1, 2 y 3 de la guía; las conclusiones responderán a cada uno.
-->

---

<!-- _class: seccion -->

# 2. Desarrollo

Escenario · Ubicación · Procedimiento

---

## Práctica de escritorio, solo con información pública

| Aspecto | Detalle |
|---|---|
| **Escenario** | Escritorio (fuentes secundarias); sin acceso físico ni a sistemas |
| **Ubicación del caso** | El Coca, cantón y provincia de Orellana |
| **Fuentes** | Página del hospital (MSP) y Portal Nacional de Transparencia (LOTAIP, octubre 2026) |
| **Herramientas** | Python, Markdown, draw.io y SVG, Git y GitHub |
| **Ética** | Sin escaneos ni pruebas sobre sistemas reales; datos del personal solo agregados, sin nombres |

**Origen de cada dato:** **[R]** real · **[I]** inferido de plataformas del MSP · **[P]** proyectado, ficticio

<!--
Insistir en la ética: la guía prohíbe probar sistemas reales y se respetó.
Explicar las marcas R, I y P, porque aparecen en todas las tablas.
-->

---

## El procedimiento tuvo cuatro fases

| Fase | Qué se hizo | Producto |
|---|---|---|
| **1. Levantamiento** | Descarga de los CSV de la LOTAIP con un script, filtrando el hospital | Datos de personal y compras |
| **2. Actividad 1** | Caracterización, inventario, valoración CIA y diagrama | 52 activos y diagrama |
| **3. Actividad 2** | Conceptos, estándares, medidas y tabla de controles | 23 combinaciones activo–control |
| **4. Actividad 3** | Amenazas, perfiles, matriz de riesgos y priorización | 23 riesgos priorizados |

> Método similar al de Emmanuel et al. (2024) y Alfitrah y Leegowo (2026) en hospitales públicos.

<!--
Explicar que la LOTAIP entrega archivos CSV por numeral y que el script los filtró por la unidad del hospital.
Mencionar que el método es el mismo que usan estudios recientes en hospitales.
-->

---

<!-- _class: seccion -->

# 3. Resultados

Actividad 1 · Caracterización del entorno organizacional y activos

---

## 1.1–1.2 · Un hospital de 24 horas con solo dos personas en TIC

| Elemento (guía 1.2) | Hospital General Francisco de Orellana |
|---|---|
| **Actividad principal** | Atención hospitalaria pública, 24 horas **[R]** |
| **Usuarios** | 326 servidores **[R]**; 209 653 beneficiarios **[R]** |
| **Áreas** | Emergencia (18 camas), hospitalización (59), 14 consultorios, 2 quirófanos, laboratorio, imagenología, admisiones, administración **[R]** |
| **Servicios tecnológicos** | Correo `hfo.gob.ec` **[R]**, Wi-Fi, telefonía, impresión **[P]** |
| **Sistemas principales** | PRAS, Quipux, eSIGEF, Compras Públicas, agendamiento 171 **[I]**; LIS y PACS **[P]** |
| **Conectividad** | Internet y WAN al MSP, con enlace de respaldo **[P]** |
| **Necesidades de protección** | Datos de salud y continuidad de la emergencia |

<!--
Señalar el dato clave: 326 servidores y solo 2 en TIC (1 analista y 1 asistente de soporte), según el directorio LOTAIP.
La guía pide un nombre ficticio; aquí se usa el caso real con los datos no públicos proyectados.
-->

---

## 1.3 · Se identificaron 52 activos en todas las categorías de la guía

| Categoría (guía 1.3) | Ejemplos del inventario |
|---|---|
| **Equipos informáticos** | ~90 estaciones, laptops, impresoras, tokens de firma |
| **Servidores** | Dominio y archivos, LIS y PACS, NAS de respaldos |
| **Bases de datos** | Historias clínicas, resultados de laboratorio, imágenes |
| **Aplicaciones web** | PRAS, Quipux, eSIGEF, SERCOP, agendamiento 171 |
| **Autenticación** | Cuentas de dominio y correo, credenciales MSP, cuentas privilegiadas |
| **Información sensible** | Datos de admisión, transfusiones, primera acogida |
| **Redes LAN e inalámbricas** | Firewall, switches, VLAN, Wi-Fi personal e invitados |
| **Dispositivos móviles** | Tablets y móviles del personal |
| **Servicios en la nube** | Plataformas del MSP, rastreo satelital, proveedores |

> Origen: 19 reales · 12 inferidos · 21 proyectados. Detalle en el Anexo B.

<!--
Mostrar que se cubren las nueve categorías que pide la guía. El inventario completo, con códigos, está en el anexo B.
-->

---

## 1.4 · El 54 % de los activos tiene criticidad alta

| Categoría | Activos | Alta | Media | Baja |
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

> Criticidad = C + I + D, cada una de 1 a 3 · Alta 8–9 · Media 6–7 · Baja 3–5.

<!--
Explicar la escala: cada activo se valoró de 1 a 3 en confidencialidad, integridad y disponibilidad.
Los de valor máximo (9) son los datos de salud, los respaldos, PRAS, el LIS, los servidores, el firewall, las cuentas privilegiadas y el equipo TIC.
-->

---

## 1.5 · Diagrama del entorno: red segmentada en seis VLAN

![h:500](../evidencias/diagramas/entorno-tecnologico.svg)

<!--
Recorrer el diagrama de arriba hacia abajo:
zona externa (plataformas del MSP y terceros), dos enlaces de Internet, cuarto de equipos (firewall, switch de núcleo, servidores) y seis VLAN.
Destacar la VLAN biomédica aislada y la de invitados.
Cumple lo que pide la guía 1.5: usuarios, áreas, LAN, Wi-Fi, servidores, base de datos, aplicación web, Internet y elementos de seguridad.
-->

---

<!-- _class: seccion -->

# 3. Resultados

Actividad 2 · Fundamentos, modelos y estándares

---

## 2.1 · Cada concepto de seguridad tiene un ejemplo concreto en el hospital

| Concepto | En el HGFO |
|---|---|
| **Confidencialidad** | Solo quien atiende al paciente ve su historia clínica |
| **Integridad** | Un grupo sanguíneo mal registrado causa una transfusión equivocada |
| **Disponibilidad** | Sin PRAS o sin Internet, emergencia no registra atenciones |
| **Autenticación** | Una cuenta por persona, sin usuarios compartidos |
| **Autorización** | Admisiones registra pacientes, pero no ve resultados |
| **Trazabilidad** | Registro de quién validó o cambió cada resultado |
| **No repudio** | Firma electrónica de recetas y certificados |
| **Continuidad** | Formularios en papel cuando cae el sistema |

<!--
Tomar dos o tres ejemplos, por ejemplo integridad y no repudio, y explicarlos con el caso del hospital.
-->

---

## 2.2 · El caso se apoya en estándares internacionales y en la normativa ecuatoriana

| Marco (guía 2.2) | Aplicación al HGFO |
|---|---|
| **ISO/IEC 27001:2022** | SGSI y gestión del riesgo; base del EGSI |
| **ISO/IEC 27002:2022** | Código de control en cada fila de la tabla 2.4 |
| **NIST CSF 2.0** | Las 6 funciones cubiertas; Detectar y Recuperar son las más débiles |
| **Buenas prácticas de riesgo** | Matriz de probabilidad × impacto, con riesgo inherente y residual |
| **Políticas internas** | Uso aceptable, contraseñas, respaldo y clasificación **[P]**; se detallan en la Entrega 04 |
| **Normativa nacional** | EGSI v3, LOPDP (datos de salud = categoría especial), LOTAIP |

<!--
Relacionar cada marco con algo concreto del trabajo. Mencionar la paradoja de la LOTAIP: obliga a publicar correos que también sirven a un atacante.
-->

---

## 2.3 · Medidas de seguridad físicas y lógicas para el caso

| Medida (guía 2.3) | Propuesta para el HGFO |
|---|---|
| **Control de acceso físico** | Cerradura con registro y cámara en el cuarto de equipos |
| **Protección de equipos** | UPS y generador, climatización, racks elevados por lluvias |
| **Copias de seguridad** | Regla 3-2-1 con copia fuera de línea y prueba trimestral |
| **Antivirus o EDR** | EDR en estaciones y servidores |
| **Actualización de sistemas** | Parches mensuales; inventario de versiones biomédicas |
| **Gestión de contraseñas** | Contraseña robusta y **MFA** en accesos remotos y privilegiados |
| **Políticas de usuarios** | Cuentas personales; sin administrador local |
| **Registro de eventos** | Logs y revisión de accesos a datos sensibles |
| **Segmentación de red** | VLAN clínica, administrativa, biomédica e invitados |
| **Cifrado de información** | Discos de laptops, respaldos y carpeta de primera acogida |

<!--
Recorrer la tabla rápido: son exactamente las diez medidas que pide la guía 2.3, aterrizadas al hospital.
-->

---

<!-- _class: denso -->

## 2.4 · Tabla activo–amenaza–vulnerabilidad–impacto–control (extracto de 23)

| Activo | Amenaza | Vulnerabilidad | Impacto | Control | ISO 27002 | NIST |
|---|---|---|---|---|---|---|
| Historias clínicas | Acceso indebido interno | Cuentas compartidas, sesión abierta | Violación de privacidad, sanción LOPDP | Cuenta personal, bloqueo de pantalla, revisión de accesos | 5.15, 8.5 | PR.AA |
| Estaciones y servidor | Ransomware | Admin local, sin parches | Paraliza la atención | EDR, parches, capacitación | 8.7, 8.8 | PR.PS |
| Credenciales | Phishing dirigido | Correos públicos **[R]**, sin MFA | Acceso a correo y PRAS | MFA, simulacros | 8.5, 6.3 | PR.AA |
| Respaldos | Cifrado o falla | NAS en la misma red, sin pruebas | No se recuperan sistemas | 3-2-1, copia inmutable | 8.13 | RC.RP |
| Equipos biomédicos | Malware | SO sin soporte, red plana | Equipo fuera de servicio | VLAN biomédica aislada | 8.22 | PR.IR |
| Medicina transfusional | Caída del sistema | Sin contingencia manual | Riesgo para la vida | Procedimiento en papel, UPS | 5.29 | RC.RP |
| Equipo TIC | Incidente nocturno | 2 personas **[R]** | Respuesta tardía | Procedimientos, guardia, apoyo zonal | 5.24 | RS.MA |

> Vulnerabilidades supuestas para el caso de estudio, no hallazgos sobre el hospital real. Tabla completa en el Anexo D.

<!--
Explicar una fila de principio a fin, por ejemplo la de credenciales: activo, amenaza, vulnerabilidad, impacto, control y su código ISO y NIST.
Aclarar que las vulnerabilidades son supuestas.
-->

---

<!-- _class: seccion -->

# 3. Resultados

Actividad 3 · Gestión del riesgo, amenazas y vulnerabilidades

---

<!-- _class: denso -->

## 3.1 · Las 11 amenazas de la guía están presentes en el hospital

| Amenaza | Tipo | En el HGFO | Riesgos |
|---|---|---|---|
| Malware | Externa | Ransomware en estaciones, servidores y biomédicos | R02, R03, R06 |
| Phishing | Externa | Correos dirigidos al personal (correos públicos **[R]**) | R09 |
| Accesos no autorizados | Int./ext. | Historias ajenas, cuarto de equipos, red | R01, R14–R16 |
| Pérdida de información | Int./ext. | Respaldos fallidos, USB, robo de laptops | R03, R08, R23 |
| Robo de credenciales | Externa | Phishing, contraseñas compartidas | R09, R10 |
| Ingeniería social | Externa | Llamadas o correos que piden datos | R09, R22 |
| Errores humanos | Interna | Datos mal registrados, envíos por error | R04, R22 |
| Fallas de configuración | Interna | Firewall permisivo, puertos activos | R13, R15 |
| Ataques a servicios web | Externa | Correo, VPN, interfaces del LIS y el PACS | R13, R19 → Entrega 02 |
| Ataques a bases de datos | Ext./int. | Bases del LIS y del PACS | R04, R06 → Entrega 03 |
| Interceptación inalámbrica | Externa | Wi-Fi sin aislar o con clave compartida | R14 → Entrega 04 |

<!--
Mostrar que se cubren las once amenazas que pide la guía 3.1, y que las de web, base de datos e inalámbrica se profundizarán en las siguientes entregas.
-->

---

<!-- _class: denso -->

## 3.2 · Siete perfiles de atacante, del descuido al crimen organizado

| Perfil (guía 3.2) | Motivación | Cómo actuaría contra el HGFO |
|---|---|---|
| **Usuario interno negligente** | Descuido o prisa | Comparte su contraseña, deja la sesión abierta, cae en phishing |
| **Usuario interno malintencionado** | Curiosidad, venganza, dinero | Mira, copia o altera historias clínicas con su acceso |
| **Atacante externo** | Entrar a la red | Usa el Wi-Fi, un puerto libre o una regla mal configurada |
| **Ciberdelincuente** | Dinero | Phishing → ransomware → cifra equipos y respaldos → extorsión |
| **Bot automatizado** | Víctimas fáciles a gran escala | Escanea servicios expuestos y prueba contraseñas comunes |
| **Competidor desleal** | Ventaja comercial | Poco aplicable: un proveedor que busca información de compras |
| **Actor oportunista** | Robo, red gratis | Roba una laptop o entra al Wi-Fi de invitados |

> Además: hacktivista y amenazas no humanas (cortes eléctricos, calor, inundación). Anexo E.

<!--
El más peligroso es el ciberdelincuente; el más frecuente, el usuario negligente.
Explicar por qué el competidor desleal casi no aplica a un hospital público.
-->

---

## 3.3 · Matriz de riesgos: 12 de 23 son críticos sin controles

![h:440](../evidencias/diagramas/mapa-calor-riesgos.svg)

> Riesgo = probabilidad (1–5) × impacto (1–5) · Crítico 15–25 · Alto 10–14 · Medio 5–9 · Bajo 1–4. Matriz completa en el Anexo E.

<!--
La matriz incluye lo que pide la guía 3.3: activo, amenaza, vulnerabilidad, probabilidad, impacto, nivel y tratamiento.
Señalar el mapa izquierdo: doce riesgos en rojo, con R02 ransomware y R09 phishing en 20 puntos.
Después el derecho: con los controles, todos bajan a amarillo o verde.
-->

---

## 3.4 · Priorización: qué atender de inmediato y con qué tipo de control

| Horizonte | Riesgos | Ejemplos |
|---|---|---|
| **Inmediato (0–3 meses)**, 12 críticos | R02, R09 (20) · R01, R12, R17, R21 (16) · R03, R05, R06, R10, R13, R22 (15) | Ransomware, phishing, accesos indebidos, Internet, energía, equipo TIC |
| **Corto plazo (3–6 meses)**, 10 altos | R04, R07, R08, R11, R14, R16, R18, R19, R20, R23 | Fuga por USB, firma, Wi-Fi, cuarto de equipos |
| **Planificado (6–12 meses)**, 1 medio | R15 | Puertos de red libres |

| Tipo de control | Controles clave |
|---|---|
| **Preventivo** | MFA, EDR y parches, VLAN y firewall, capacitación |
| **Correctivo** | Respaldos 3-2-1, contingencia en papel, enlace de respaldo |
| **De monitoreo** | Revisión de accesos, registro de cuentas privilegiadas, sensores y alertas |

<!--
Justificar la prioridad: R02 y R09 encabezan porque el sector salud es blanco del ransomware y los correos del personal son públicos.
R21, el equipo TIC de dos personas, es un dato real que agrava todo lo demás.
Explicar los tres tipos de control que pide la guía 3.4.
-->

---

<!-- _class: cifras -->

## Con los controles propuestos, ningún riesgo queda crítico ni alto

| | |
|---|---|
| **12 → 0** | Riesgos críticos |
| **10 → 0** | Riesgos altos |
| **1 → 18** | Riesgos medios |
| **0 → 5** | Riesgos bajos |

> Residuales más altos: R09 phishing y R21 equipo TIC (9), luego R19 y R22 (6). Dependen de las personas y de terceros, así que requieren monitoreo continuo.

<!--
Comparar antes y después. Lo que queda depende de las personas, por eso el monitoreo continuo.
-->

---

<!-- _class: seccion -->

# 4. Conclusiones

---

## Conclusiones según los objetivos

1. **Objetivo 1, entorno y activos.** El 54 % de los 52 activos es de criticidad alta; los datos de salud son los más valiosos, y el hospital depende de plataformas del MSP que no controla.
2. **Objetivo 2, estándares y controles.** ISO 27002 y NIST CSF 2.0 permitieron asignar un control a cada amenaza; Detectar y Recuperar son las funciones más débiles.
3. **Objetivo 3, riesgos.** De 12 riesgos críticos se pasa a 0. Ransomware y phishing encabezan, como reporta la literatura (ENISA, 2023; Yeo y Banfield, 2022).
4. **Hallazgo transversal.** Dos personas de TIC para un hospital de 24 h agravan todos los riesgos: ningún control funciona sin personas que lo operen.

<!--
Leer una conclusión por objetivo, de forma breve. Terminar con el hallazgo del equipo TIC.
-->

---

<!-- _class: biblio -->

## 5. Bibliografía (APA 7, selección)

Ahouanmenou, S., Van Looy, A., & Poels, G. (2022). Information security and privacy in hospitals. *Informatics for Health and Social Care*. https://doi.org/10.1080/17538157.2022.2049274

Alfitrah, D. A., & Leegowo, N. (2026). Risk assessment of healthcare information systems in Indonesian regional government hospitals using ISO 27001:2022. *Journal of Computer Science*. https://doi.org/10.3844/jcssp.2026.778.786

Asamblea Nacional del Ecuador. (2021). *Ley Orgánica de Protección de Datos Personales*. Registro Oficial Suplemento 459.

Ávila-Coello, A. A. (2024). Seguridad de la información en instituciones públicas: Desafíos y buenas prácticas en el contexto ecuatoriano. *JESSR*, *4*(2). https://doi.org/10.55813/gaea/jessr/v4/n2/96

European Union Agency for Cybersecurity. (2023). *ENISA threat landscape: Health sector*.

Herrera Montano, I., et al. (2025). Security practices and insider threats in Spanish healthcare centers. *International Journal of Medical Informatics*. https://doi.org/10.1016/j.ijmedinf.2025.106107

International Organization for Standardization. (2022a, 2022b). *ISO/IEC 27001:2022* e *ISO/IEC 27002:2022*.

National Institute of Standards and Technology. (2024). *The NIST Cybersecurity Framework (CSF) 2.0*. https://doi.org/10.6028/NIST.CSWP.29

Ortega, F., & Martínez, J. A. (2024). Confidencialidad en las historias clínicas digitales. *Resistances*, *5*(10). https://doi.org/10.46652/resistances.v5i10.179

Rizzoni, F., et al. (2022). Phishing simulation exercise in a large hospital: A case study. *Digital Health*, *8*. https://doi.org/10.1177/20552076221081716

Yeo, L. H., & Banfield, J. (2022). Human factors in electronic health records cybersecurity breach. *Perspectives in Health Information Management*, *19*(Spring), 1i.

*Lista completa (25 referencias) en el informe de avance.*

<!--
No leer la bibliografía en el video: mostrarla unos segundos y decir que todas las fuentes son de los últimos cinco años y que la lista completa está en el informe.
-->

---

## 6. Anexos

| Anexo | Contenido |
|---|---|
| **A** | Levantamiento de información pública (LOTAIP) |
| **B** | Inventario y clasificación CIA de 52 activos |
| **C** | Diagrama del entorno tecnológico (draw.io editable) |
| **D** | Conceptos, estándares, medidas y tabla activo–amenaza–control |
| **E** | Amenazas, perfiles, matriz de riesgos y mapa de calor |
| **F** | Scripts de levantamiento, diagrama y matriz |
| **G** | Enlace a este video |
| **H** | Sustento científico de riesgos y controles (13 estudios) |

> Repositorio: entregas/entrega-01-fundamentos-y-riesgos/

<!--
Mencionar que todas las evidencias están en el repositorio y en los anexos del informe.
-->

---

<!-- _class: portada -->
<!-- _paginate: false -->

# Gracias

## Próxima entrega: seguridad del sistema web (OWASP) en un laboratorio controlado

Dina Tanguila · Seguridad Informática · UEA

<!--
Cerrar anunciando la Entrega 02 y agradecer.
-->
