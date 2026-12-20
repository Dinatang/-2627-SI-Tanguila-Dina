# Universidad Estatal Amazónica

**Carrera:** Tecnología de la Información
**Asignatura:** Seguridad Informática (UEA-L-UFPTI-015)
**Guía de Prácticas #01:** Diseño, análisis y evaluación de un esquema integral de seguridad informática para sistemas web, bases de datos y redes LAN e inalámbricas en un entorno organizacional controlado

## Informe de avance – Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos

**Caso de estudio:** Hospital General Francisco de Orellana (Ministerio de Salud Pública del Ecuador)
**Estudiante:** Dina Maria Tanguila Vargas
**Docente:** Ing. Edwin Gustavo Fernández Sánchez, Mgs.
**Nivel:** Séptimo semestre (2026 - 2026)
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

El sector salud es uno de los más atacados. La Agencia de la Unión Europea para la Ciberseguridad identificó el ransomware como la principal amenaza para hospitales y servicios de salud, por encima de las fugas de datos y de los ataques a la cadena de suministro (European Union Agency for Cybersecurity [ENISA], 2023). Una revisión de incidentes en hospitales entre 2016 y 2021, desde WannaCry hasta el ataque al servicio de salud irlandés, concluyó que la mayoría se explican por ransomware que entra mediante phishing y por sistemas antiguos sin parches. Sus consecuencias incluyeron cirugías canceladas, emergencias derivadas a otros centros y riesgos en la medicación durante la caída de los sistemas (Kumar et al., 2026). En América Latina y el Caribe, el ransomware, las credenciales comprometidas, el phishing y las brechas de terceros también encabezan las preocupaciones del sector salud entre 2022 y 2026 (Otzoy Garcia y Artiga, 2026).

El factor humano pesa tanto como el técnico. Al analizar las brechas en salud reportadas en Estados Unidos entre 2015 y 2020, Yeo y Banfield (2022) encontraron que la mayoría de los registros comprometidos se debió a fallas humanas. Las amenazas internas no intencionales afectaron, en promedio, más del doble de registros que los ataques externos, y el phishing fue la causa que más historias clínicas expuso. El informe de Verizon (2024) coincide en que muchas brechas del sector salud se originan en el propio personal, por errores o por mal uso de privilegios. En centros de salud de España, el 97,6 % de los profesionales encuestados se autenticaba solo con contraseña y más del 40 % usaba correo personal o mensajería para compartir datos sensibles (Herrera Montano et al., 2025). La guía del sector salud estadounidense también señala el phishing, el ransomware y la pérdida de equipos como las amenazas más frecuentes (Health Sector Coordinating Council & U.S. Department of Health and Human Services [HHS], 2023).

Una revisión sistemática de la investigación sobre seguridad en hospitales, que la contrastó con el Anexo A de ISO 27001 y con el núcleo de NIST, mostró que la mayoría de los estudios se concentran en la función **Proteger**. Las políticas, el cumplimiento y la gestión quedan menos atendidos (Ahouanmenou et al., 2022). Por eso este trabajo cubre también los aspectos organizacionales y de personal.

En Ecuador, la **Ley Orgánica de Protección de Datos Personales** trata los datos de salud como categoría especial. Exige medidas de seguridad adecuadas y la notificación de las vulneraciones (Asamblea Nacional del Ecuador, 2021). Las entidades públicas, entre ellas los hospitales del Ministerio de Salud Pública (MSP), deben además aplicar el **Esquema Gubernamental de Seguridad de la Información (EGSI)**, basado en ISO/IEC 27001 (Ministerio de Telecomunicaciones y de la Sociedad de la Información [MINTEL], 2024).

Sin embargo, los estudios en Ecuador muestran una brecha entre la norma y la práctica. En las instituciones públicas, las políticas de seguridad se aplican poco, por falta de recursos, de capacitación y de cultura organizacional (Ávila-Coello, 2024). En el sector salud, los problemas más frecuentes con las historias clínicas digitales son el mal uso de usuarios y contraseñas, la falta de capacitación, el incumplimiento de la normativa y la pérdida de dispositivos (Ortega y Martínez, 2024). En un hospital público ecuatoriano, ningún componente de la gestión de la privacidad alcanzó el 50 % de aprobación entre 300 usuarios, y la gestión de accesos fue el factor que más pesó (Valdospin Sánchez et al., 2024). Salazar-Lazo y Ávila-Correa (2024) proponen usar estándares como ISO/IEC 27001 para que los sistemas sanitarios cumplan la LOPDP.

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

## 2. Desarrollo o procedimiento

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
- Lo que no se pudo conocer con fuentes públicas se **proyectó** de forma ficticia. Cada dato lleva una etiqueta de origen, equivalente a la convención de la guía:

| Etiqueta del informe | Convención de la guía | Significado |
|---|---|---|
| **[R]** real | Público verificado | Observado en una fuente abierta que se cita (página del MSP, LOTAIP) |
| **[I]** inferido | Mixto | La existencia es pública (plataformas obligatorias del MSP); su configuración local es generada |
| **[P]** proyectado | Generado | Ficticio pero verosímil, creado para completar lo que no es público |
| Valoraciones | Juicio del analista | Valores C, I y D, probabilidad e impacto |

- Reglas de generación: solo se generó lo que no es público; lo generado es coherente con lo público y conservador para un hospital con dos personas de TIC; no se incluyen contraseñas, direcciones IP, nombres de personas ni configuraciones reales. El diagrama de red es un **modelo académico** y no representa la red real del hospital.
- Las vulnerabilidades analizadas son **supuestas** para el caso de estudio. No son hallazgos sobre los sistemas reales del hospital.

### 2.3 Procedimiento

**Fase 1: levantamiento de información pública.** Se revisó la página del hospital en el portal del MSP, de donde se obtuvieron la cartera de servicios, las camas y los beneficiarios. Los enlaces de transparencia del MSP llevan al Portal Nacional de Transparencia. Allí, la propia página pública consulta un servicio que devuelve, para cada numeral del Art. 19 de la LOTAIP, archivos CSV con los datos, los metadatos y un diccionario. Con un script en Python se repitió esa misma consulta para octubre de 2026, con una pausa de un segundo entre peticiones. Luego se filtraron los registros del hospital (Anexo A):

- **Numeral 2 (directorio y distributivo):** personal del hospital por puesto.
- **Numeral 8 (contratación pública):** compras que revelan activos, como equipos biomédicos, seguros de equipo electrónico, climatización y rastreo satelital.

**Fase 2: caracterización e inventario (Actividad 1).** Con los datos reales, las plataformas obligatorias del MSP (inferidas) y la infraestructura proyectada se construyó un inventario de activos en ocho categorías. Cada activo se valoró de 1 a 3 en confidencialidad, integridad y disponibilidad (Anexo B). Después se elaboró el diagrama general del entorno tecnológico (Anexo C).

**Fase 3: fundamentos y estándares (Actividad 2).** Se aplicaron al hospital los conceptos de seguridad y se relacionaron los activos con amenazas, vulnerabilidades, impactos y controles. Cada control se vinculó con su código de ISO/IEC 27002:2022 y su función de NIST CSF 2.0 (Anexo D).

**Fase 4: gestión del riesgo (Actividad 3).** Se identificaron amenazas internas y externas y perfiles de atacante. Cada riesgo se valoró en una escala de 1 a 5 de probabilidad y de impacto. Se calcularon el riesgo inherente y el residual y se priorizó el tratamiento (Anexo E).

El procedimiento sigue el de estudios recientes en hospitales. Emmanuel et al. (2024) inventariaron los activos de un hospital, los cruzaron con amenazas y vulnerabilidades, valoraron el riesgo en una matriz y asignaron tratamientos con NIST e ISO 27001 como referencia. Alfitrah y Leegowo (2026) evaluaron hospitales públicos regionales con ISO/IEC 27001:2022 y una matriz de probabilidad e impacto. Encontraron riesgos altos en la gestión de accesos, por cuentas compartidas; en las políticas; en la capacitación, y en los respaldos. Son los mismos ámbitos que aparecen como críticos en este caso.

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

*Figura 1.* Diagrama lógico del entorno tecnológico del HGFO. Modelo académico, no representa la red real. Elaboración propia.

El diagrama muestra tres niveles:

1. **Zona externa:** plataformas del MSP, servicios de terceros y usuarios.
2. **Cuarto de equipos:** firewall, switch de núcleo, servidores en la VLAN 100 y VLAN 99 de gestión.
3. **Seis VLAN de acceso:** clínica, administrativa, biomédica aislada, Wi-Fi del personal, Wi-Fi de invitados aislada, y voz y seguridad.

### 3.4 Fundamentos, estándares y controles

Los conceptos de seguridad se aplicaron a situaciones concretas del hospital. Por ejemplo, el **no repudio** se garantiza con la firma electrónica de recetas y certificados, y la **continuidad** con procedimientos en papel cuando PRAS no está disponible. Los activos se relacionaron con ISO/IEC 27001/27002:2022, NIST CSF 2.0, el EGSI, la LOPDP y la LOTAIP.

Se construyó una tabla de **23 combinaciones** de activo, amenaza, vulnerabilidad, impacto y control. Cubre todos los activos de criticidad alta, y sus controles incluyen las seis funciones de NIST CSF 2.0. Predominan los controles de la función **Proteger**. **Detectar** y **Recuperar** son las más débiles y se reforzarán en las siguientes entregas.

Un hallazgo surge de la propia transparencia: el directorio que exige la LOTAIP publica los correos institucionales de los 326 servidores. Es información que la ley obliga a publicar, pero un atacante puede usarla para preparar campañas de phishing dirigido. La evidencia muestra que ese riesgo es real:

- En un hospital italiano con más de 6000 trabajadores, el 64 % no abrió un correo de phishing genérico, pero solo el 38 % se resistió a uno personalizado (Rizzoni et al., 2022). Los datos públicos facilitan justamente esa personalización.
- En una simulación con personal de salud de Ghana, el 61 % fue susceptible. La carga de trabajo y las urgencias redujeron la atención a la seguridad, un factor muy presente en un servicio de emergencia de 24 horas (Yeng et al., 2022).
- Los módulos anuales obligatorios no han demostrado reducir el phishing. Las simulaciones repetidas con retroalimentación sí parecen más eficaces (Kumar et al., 2026).

Por eso se proponen como controles prioritarios la autenticación multifactor y simulacros periódicos de phishing, en lugar de una sola charla anual.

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

La matriz completa, con los 23 riesgos, la justificación de las prioridades y los perfiles de atacante, está en el Anexo E. En el Anexo H se muestra qué estudios respaldan cada riesgo prioritario.

---

## 4. Conclusiones parciales

1. **Sobre la caracterización y el inventario.** Se caracterizó el hospital con información pública y se identificaron 52 activos. El 54 % tiene criticidad alta. Los más valiosos son los datos de salud, por el daño que causa su divulgación o alteración y por las exigencias de la LOPDP. El hospital depende mucho de plataformas del MSP que no controla, lo que convierte sus cuentas de acceso y sus equipos en el punto que debe proteger.
2. **Sobre fundamentos y estándares.** ISO/IEC 27002:2022 y NIST CSF 2.0 permitieron proponer un control concreto para cada amenaza y comprobar que los controles cubren las seis funciones del marco. Las funciones de detección y recuperación son las más débiles, por lo que el monitoreo y la respuesta a incidentes deben reforzarse en las siguientes entregas.
3. **Sobre la gestión del riesgo.** El análisis encontró 12 riesgos críticos. Los de mayor nivel son el ransomware y el phishing dirigido, favorecido este último por la publicación obligatoria de correos institucionales. Coinciden con lo que reporta la literatura sobre hospitales (ENISA, 2023; Kumar et al., 2026; Yeo y Banfield, 2022). Con los controles propuestos ningún riesgo queda crítico ni alto. Las medidas que reducen varios riesgos a la vez son las más eficientes: autenticación multifactor, capacitación, segmentación de la red, respaldos probados y fortalecimiento del equipo TIC.
4. **Sobre el equipo TIC.** Que solo haya dos personas de TIC para un hospital de 24 horas, un dato real, es una debilidad organizacional que agrava todos los demás riesgos. Ningún control técnico compensa la falta de personas que lo operen.

---

## 5. Bibliografía

Ahouanmenou, S., Van Looy, A., & Poels, G. (2022). Information security and privacy in hospitals: A literature mapping and review of research gaps. *Informatics for Health and Social Care*. https://doi.org/10.1080/17538157.2022.2049274

Alfitrah, D. A., & Leegowo, N. (2026). Risk assessment of healthcare information systems in Indonesian regional government hospitals using ISO 27001:2022. *Journal of Computer Science*, 778–786. https://doi.org/10.3844/jcssp.2026.778.786

Asamblea Nacional del Ecuador. (2021). *Ley Orgánica de Protección de Datos Personales*. Registro Oficial Suplemento 459, 26 de mayo de 2021.

Asamblea Nacional del Ecuador. (2023). *Ley Orgánica de Transparencia y Acceso a la Información Pública*. Registro Oficial Suplemento 245, 7 de febrero de 2023.

Ávila-Coello, A. A. (2024). Seguridad de la información en instituciones públicas: Desafíos y buenas prácticas en el contexto ecuatoriano. *Journal of Economic and Social Science Research*, *4*(2). https://doi.org/10.55813/gaea/jessr/v4/n2/96

Defensoría del Pueblo del Ecuador. (2026). *Portal Nacional de Transparencia: Ministerio de Salud Pública*. https://transparencia.dpe.gob.ec/entidades/31

Emmanuel, S. S., Dusserre, G., Bestak, R., & Nasir, B. A. (2024). Healthcare cyber infrastructure risk assessment: A use-case approach. *Advances in Multidisciplinary and Scientific Research Journal* (Proceedings of the Cyber Secure Nigeria Conference), 97–120. https://doi.org/10.22624/AIMS/CSEAN-SMART2024P10

European Union Agency for Cybersecurity. (2023). *ENISA threat landscape: Health sector*. https://www.enisa.europa.eu/publications/health-threat-landscape

Health Sector Coordinating Council & U.S. Department of Health and Human Services. (2023). *Health industry cybersecurity practices: Managing threats and protecting patients* (2023 ed.). https://405d.hhs.gov/

Herrera Montano, I., Góngora Alonso, S., Garcia, S., García Aranda, J. J., Rodrigues, J. J. P. C., & de la Torre Díez, I. (2025). Security practices and insider threats in Spanish healthcare centers: A survey-based risk assessment. *International Journal of Medical Informatics*, Article 106107. https://doi.org/10.1016/j.ijmedinf.2025.106107

International Organization for Standardization. (2022a). *Information security, cybersecurity and privacy protection — Information security management systems — Requirements* (ISO/IEC 27001:2022).

International Organization for Standardization. (2022b). *Information security, cybersecurity and privacy protection — Information security controls* (ISO/IEC 27002:2022).

Kumar, G., Gera, S., & Jitender. (2026). From attack to recovery: An integrated cyber resilience framework for healthcare institutions. *IRE Journals*, *10*(3). https://doi.org/10.64388/irev10i3-1723336

Ministerio de Salud Pública del Ecuador. (2026). *Hospital General Francisco de Orellana*. https://www.salud.gob.ec/hospital-general-francisco-de-orellana/

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2024). *Esquema Gubernamental de Seguridad de la Información (EGSI), versión 3.0*.

National Institute of Standards and Technology. (2024). *The NIST Cybersecurity Framework (CSF) 2.0* (NIST CSWP 29). https://doi.org/10.6028/NIST.CSWP.29

Ortega, F., & Martínez, J. A. (2024). Confidencialidad en las historias clínicas digitales, análisis de la ley orgánica de protección de datos personales, Ecuador. *Resistances. Journal of the Philosophy of History*, *5*(10). https://doi.org/10.46652/resistances.v5i10.179

Otzoy Garcia, D. R., & Artiga, C. (2026). *Cybersecurity landscape of the health sector in Latin America and the Caribbean, 2022–2026: Incidents, emerging threats, and institutional priorities toward 2028* [Informe técnico]. Zenodo. https://doi.org/10.5281/zenodo.21708980

Rizzoni, F., Magalini, S., Casaroli, A., Mari, P., Dixon, M., & Coventry, L. (2022). Phishing simulation exercise in a large hospital: A case study. *Digital Health*, *8*. https://doi.org/10.1177/20552076221081716

Salazar-Lazo, C., & Ávila-Correa, B. (2024). Estándares de ciberseguridad aplicables a los sistemas informáticos sanitarios para proteger los datos personales. *593 Digital Publisher CEIT*. https://doi.org/10.33386/593dp.2024.1.2156

Valdospin Sánchez, S. P., Soto Galarza, I. A., & Prieto, E. (2024). Modelos de gestión en privacidad de datos de salud pública. *Revista Scientific*, *9*(34), 41–62. https://doi.org/10.29394/scientific.issn.2542-2987.2024.9.34.2.41-62

Verizon. (2024). *2024 Data breach investigations report*. https://www.verizon.com/business/resources/reports/dbir/

Yeng, P. K., Fauzi, M. A., Yang, B., & Nimbe, P. (2022). Investigation into phishing risk behaviour among healthcare staff. *Information*, *13*(8), 392. https://doi.org/10.3390/info13080392

Yeo, L. H., & Banfield, J. (2022). Human factors in electronic health records cybersecurity breach: An exploratory analysis. *Perspectives in Health Information Management*, *19*(Spring), 1i.

---

## 6. Anexos

Cada evidencia está en el repositorio en PDF, en Word y en Markdown.

| Anexo | Contenido | Archivo |
|---|---|---|
| A | Levantamiento de información pública: fuentes, método y datos reales | [PDF](../evidencias/levantamiento-informacion-publica.pdf) · [Word](../evidencias/levantamiento-informacion-publica.docx) · [resumen LOTAIP](../evidencias/datos-lotaip/resumen-hgfo-2026-10.md) |
| B | Inventario y clasificación CID de 52 activos | [PDF](../evidencias/inventario-activos.pdf) · [Word](../evidencias/inventario-activos.docx) |
| C | Diagrama general del entorno tecnológico (editable) | [draw.io](../evidencias/diagramas/entorno-tecnologico.drawio) · [SVG](../evidencias/diagramas/entorno-tecnologico.svg) |
| D | Conceptos, estándares, medidas físicas y lógicas, y tabla activo–amenaza–vulnerabilidad–impacto–control | [PDF](../evidencias/tabla-activo-amenaza-control.pdf) · [Word](../evidencias/tabla-activo-amenaza-control.docx) |
| E | Amenazas, perfiles de atacante, matriz de riesgos y priorización | [PDF](../evidencias/matriz-riesgos.pdf) · [Word](../evidencias/matriz-riesgos.docx) |
| F | Scripts de levantamiento, diagrama y matriz | [scripts/](../evidencias/scripts/) |
| G | Video de la exposición (aprox. 7 min, riesgo prioritario R02) | [Ver video (Microsoft Stream, UEA)](https://ueaeduec-my.sharepoint.com/:v:/r/personal/dm_tanguilav_uea_edu_ec/_layouts/15/stream.aspx?id=%2Fpersonal%2Fdm_tanguilav_uea_edu_ec%2FDocuments%2FGrabaciones%2FReuni%C3%B3n%20con%20TANGUILA%20VARGAS%20DINA%20MARIA-20261220_003629-Grabaci%C3%B3n%20de%20la%20reuni%C3%B3n.mp4&share=cQq-kWMwwTGQRYqmrbqMLDKSEgUDL4KSZ5qKk3O6sf4k-3dhvg&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0) · [copia en GitHub](https://github.com/Dinatang/-2627-SI-Tanguila-Dina/blob/main/entregas/entrega-01-fundamentos-y-riesgos/video/VIDEO_EXPOSICION_AVANCE_01.mp4) |
| H | Sustento científico de los riesgos y controles | [PDF](../evidencias/sustento-cientifico.pdf) · [Word](../evidencias/sustento-cientifico.docx) |
