# Sección 2. Fundamentos, modelos y estándares aplicados al HGFO

Actividad 2 de la guía. Usa los códigos de activo de [inventario-activos.md](inventario-activos.md) y el [diagrama del entorno](diagramas/entorno-tecnologico.svg).

> **Importante.** Las vulnerabilidades de este documento son **supuestas** para el caso de estudio: describen debilidades frecuentes en hospitales públicos de la región. **No son hallazgos sobre los sistemas reales del hospital**, que no se probaron ni escanearon. Donde una vulnerabilidad se apoya en un dato público, se marca **[R]**.

## 2.1 Conceptos de seguridad aplicados al caso

| Concepto | Qué significa en el HGFO | Ejemplo concreto |
|---|---|---|
| **Confidencialidad** | Solo el personal que atiende a un paciente ve sus datos de salud | Una enfermera de pediatría no debería abrir la historia clínica (INF-01) de un paciente de psiquiatría |
| **Integridad** | Los datos clínicos son exactos y nadie los altera sin autorización | Un resultado de hemoglobina (INF-03) o un grupo sanguíneo (INF-05) mal registrado puede causar una transfusión equivocada |
| **Disponibilidad** | Los sistemas funcionan cuando se necesitan, las 24 horas | Si PRAS (APP-01) o el enlace de Internet (RED-01) se caen de noche, emergencia no puede registrar ni consultar atenciones |
| **Autenticación** | Comprobar que quien entra al sistema es quien dice ser | Cada uno de los 326 servidores tiene su propia cuenta (AUT-01); no se usan cuentas compartidas como "emergencia1" |
| **Autorización** | Dar a cada persona solo los permisos que su puesto necesita (mínimo privilegio) | El personal de admisiones registra pacientes, pero no ve resultados de laboratorio |
| **Trazabilidad** | Poder saber quién hizo qué y cuándo | El LIS y PRAS guardan un registro de quién validó o modificó cada resultado |
| **No repudio** | Quien firma un documento no puede negar que lo hizo | La firma electrónica (APP-09, HW-07) en recetas y certificados identifica de forma única al médico |
| **Continuidad** | Seguir atendiendo aunque falle la tecnología | Formularios en papel y procedimiento de carga posterior cuando PRAS no está disponible |

## 2.2 Relación con estándares y normativa

| Marco | Qué aporta al caso |
|---|---|
| **ISO/IEC 27001:2022** | Requisitos de un Sistema de Gestión de Seguridad de la Información (SGSI): alcance, análisis de riesgos, Declaración de Aplicabilidad y mejora continua. Su Anexo A tiene 93 controles en 4 temas: organizacionales (5.x), de personas (6.x), físicos (7.x) y tecnológicos (8.x). |
| **ISO/IEC 27002:2022** | Guía para implementar cada control del Anexo A. Los códigos de la columna "ISO 27002" de la tabla 2.4 vienen de esta norma. |
| **NIST CSF 2.0** | Organiza la seguridad en 6 funciones: **Gobernar (GV)**, **Identificar (ID)**, **Proteger (PR)**, **Detectar (DE)**, **Responder (RS)** y **Recuperar (RC)**. Se usa para ver qué funciones cubre cada control y dónde hay huecos. |
| **EGSI v3 (MINTEL, 2024)** | Esquema Gubernamental de Seguridad de la Información. Es obligatorio para las entidades públicas del Ecuador y se basa en ISO/IEC 27001:2022, así que aplica al hospital como unidad del MSP. |
| **LOPDP (2021)** | Ley Orgánica de Protección de Datos Personales. Trata los datos de salud como **categoría especial**: exige consentimiento, medidas de seguridad y aviso de vulneraciones a la autoridad. |
| **LOTAIP** | Obliga a publicar información pública, como el directorio y la contratación. También muestra una tensión: la transparencia expone datos (por ejemplo, correos del personal) que un atacante puede usar para phishing. |
| **Políticas internas** [P] | Proyectadas: política de uso aceptable, de contraseñas, de respaldo y de clasificación de la información del hospital. Se detallarán en la Entrega 04. |

> Antes del informe final hay que confirmar con fuentes oficiales la cita exacta del EGSI v3 (número y fecha del acuerdo ministerial).

## 2.3 Medidas de seguridad físicas y lógicas

| Físicas | Lógicas |
|---|---|
| Control de acceso con tarjeta o llave al cuarto de equipos (FIS-01), con registro de visitas | Cuentas personales con contraseña robusta y **MFA** para accesos remotos y privilegiados |
| Cámaras (CCTV) en el cuarto de equipos, farmacia, emergencia y admisiones | Segmentación en VLAN (clínica, administrativa, biomédica, invitados) con ACL y firewall |
| UPS con mantenimiento y pruebas, más generador para el cuarto de equipos y las áreas críticas | Antivirus/EDR y actualizaciones automáticas en estaciones y servidores |
| Climatización y sensor de temperatura y humedad en el cuarto de equipos | Respaldos 3-2-1 con una copia fuera de línea y pruebas de restauración |
| Equipos elevados del piso y protegidos contra agua (lluvias intensas de la Amazonía) | Registro de eventos (logs) y revisión de accesos a datos sensibles |
| Escritorio y pantalla limpios: bloqueo de pantalla y sin contraseñas en papel | Cifrado de discos en laptops y de los respaldos |
| Destrucción segura de discos y papel con datos de pacientes | Wi-Fi WPA2/WPA3-Enterprise para el personal y red de invitados aislada |

## 2.4 Tabla activo–amenaza–vulnerabilidad–impacto–control

**Tipo de control:** **Prev.** = preventivo (evita que ocurra) · **Det.** = de detección o monitoreo · **Corr.** = correctivo (recupera después del incidente).
**CIA afectada:** C = confidencialidad, I = integridad, D = disponibilidad.

| # | Activo | Amenaza | Vulnerabilidad (supuesta) | Impacto | CIA | Control propuesto | ISO 27002 | NIST CSF | Tipo |
|---|---|---|---|---|---|---|---|---|---|
| 1 | INF-01, APP-01 Historias clínicas / PRAS | Acceso indebido de personal interno (curiosidad o venta de datos) | Cuentas compartidas en estaciones de emergencia y enfermería; la sesión queda abierta | Violación de la privacidad de pacientes, sanción por la LOPDP, pérdida de confianza | C | Cuenta personal obligatoria, bloqueo automático de pantalla a los 5 min, revisión mensual de accesos a historias | 5.15, 8.5, 7.7, 8.15 | PR.AA, DE.CM | Prev. / Det. |
| 2 | HW-01, SRV-01 Estaciones y servidor de dominio | Ransomware que entra por correo | Usuarios con permisos de administrador local; parches atrasados; ningún filtro de adjuntos | Paraliza consultorios, admisiones y laboratorio; posible pérdida de datos | D, I | EDR, parches mensuales, quitar el administrador local, filtrado de correo, capacitación anti-phishing | 8.7, 8.8, 8.2, 6.3 | PR.PS, PR.AT | Prev. |
| 3 | INF-13, SRV-03 Respaldos | El ransomware también cifra los respaldos, o el respaldo falla en silencio | El NAS está en la misma red y usa la misma cuenta del dominio; no hay copia fuera del sitio; nunca se prueba restaurar | El hospital no puede recuperar sus sistemas locales | D, I | Regla 3-2-1 con una copia inmutable o fuera de línea, cuenta de respaldo separada, prueba de restauración trimestral | 8.13, 5.30 | PR.DS, RC.RP | Prev. / Corr. |
| 4 | INF-03, APP-02, HW-06 Resultados de laboratorio | Alteración de resultados, por error de interfaz o de forma intencional | La interfaz analizador–LIS no valida los datos; un usuario genérico valida resultados | Diagnóstico o tratamiento equivocado | I | Validación y firma del resultado por un tecnólogo con usuario propio; registro de cambios; conciliación diaria con el analizador | 8.5, 8.15, 5.15 | PR.DS, DE.CM | Prev. / Det. |
| 5 | INF-05 Medicina transfusional | Caída del sistema o de la red durante una transfusión de emergencia | No existe un procedimiento manual de contingencia | Retraso o error en la transfusión; riesgo para la vida | D, I | Procedimiento en papel con doble verificación, UPS en el área y simulacro semestral | 5.29, 7.11 | PR.IR, RC.RP | Prev. / Corr. |
| 6 | HW-04, APP-03, SRV-02, INF-04 Imagenología, PACS y sus imágenes | Malware que aprovecha equipos biomédicos sin actualizaciones | Las consolas del tomógrafo y los rayos X usan sistemas operativos antiguos sin soporte, en una red plana | Equipo fuera de servicio, pérdida o fuga de imágenes | D, C | VLAN biomédica aislada, con ACL que solo permitan el tráfico hacia el PACS; inventario de versiones; coordinación con el fabricante | 8.22, 8.20, 8.8, 5.9 | PR.IR, ID.AM | Prev. |
| 7 | INF-06 Registros de primera acogida | Divulgación de la identidad o los datos de una víctima de violencia | Los registros están en carpetas compartidas sin restricción o en papel sin custodia | Riesgo físico y emocional para la víctima; responsabilidad legal | C | Carpeta cifrada con acceso solo para trabajo social y psicología; archivo bajo llave; acuerdo de confidencialidad | 5.12, 8.24, 6.6 | PR.DS, PR.AA | Prev. |
| 8 | INF-02 Datos de admisión | Fuga de datos personales por USB o correo personal | Puertos USB habilitados y sin ninguna prevención de fuga de datos (DLP) | Datos de pacientes expuestos; sanción por la LOPDP | C | Bloqueo de USB por política, bandeja de correo institucional obligatoria, reglas básicas de DLP | 8.12, 7.10, 5.14 | PR.DS | Prev. |
| 9 | AUT-01, AUT-02 Credenciales | Robo de credenciales por phishing dirigido | El directorio público (LOTAIP) expone los correos de los 326 servidores **[R]**; no hay MFA; las contraseñas son débiles | El atacante entra al correo, a Quipux o a PRAS como si fuera un servidor del hospital | C, I | MFA en correo y accesos remotos, política de contraseñas, simulacros de phishing | 8.5, 5.17, 6.3 | PR.AA, PR.AT | Prev. |
| 10 | AUT-03 Cuentas privilegiadas | Abuso o robo de la cuenta de administrador | Los 2 técnicos comparten una sola cuenta "administrador" sin registro **[R: equipo de 2]** | Control total de la red; no se sabe quién hizo cada cambio | C, I, D | Una cuenta privilegiada por persona, con MFA; registro y revisión de su uso; contraseña de emergencia en sobre sellado | 8.2, 8.15, 5.18 | PR.AA, DE.CM | Prev. / Det. |
| 11 | APP-09, HW-07 Firma electrónica | Suplantación: otra persona firma con el token de un médico | El token queda conectado y el PIN se comparte entre colegas | Recetas y certificados firmados por otra persona; se pierde el no repudio | I | Política de uso personal del token, retirarlo al dejar el puesto, capacitación sobre responsabilidad legal | 5.17, 7.7, 6.3 | PR.AA, PR.AT | Prev. |
| 12 | RED-01 Enlace de Internet | Caída del proveedor por cortes eléctricos o daño en la fibra | La zona tiene cortes de energía frecuentes y el cambio al enlace de respaldo nunca se prueba | Sin PRAS, Quipux, correo ni agendamiento | D | Cambio automático al radioenlace de respaldo, prueba mensual y acuerdo de nivel de servicio con el proveedor | 8.14, 5.30, 8.21 | PR.IR | Prev. / Corr. |
| 13 | RED-02 Firewall | Ingreso de un atacante por reglas mal configuradas | Reglas "permitir todo" heredadas y firmware desactualizado | Exposición de servidores internos a Internet | C, I, D | Revisión semestral de reglas, política de denegar por defecto, firmware al día y respaldo de la configuración | 8.20, 8.9, 8.8 | PR.PS, PR.IR | Prev. |
| 14 | RED-04 Wi-Fi | Un visitante o intruso entra a la red interna | La red de invitados no está aislada; la clave WPA2 del personal se comparte y casi nunca cambia | Acceso a estaciones y servidores desde la sala de espera | C, I | SSID de invitados aislado con portal cautivo; WPA2/WPA3-Enterprise para el personal (se trabajará en la Entrega 04) | 8.20, 8.22 | PR.IR, PR.AA | Prev. |
| 15 | RED-03, RED-06 Switches y cableado | Alguien conecta un equipo no autorizado a un punto de red libre | Puertos activos en salas de espera y pasillos sin seguridad de puerto (port security) | Escucha del tráfico o ataque desde dentro de la red | C, I | Apagar los puertos que no se usan, port security, 802.1X a mediano plazo | 8.20, 7.12 | PR.IR | Prev. |
| 16 | FIS-01 Cuarto de equipos | Acceso físico no autorizado, robo o sabotaje | Puerta sin control de acceso; el cuarto se usa también como bodega | Robo de servidores; caída total de la red | C, D | Cerradura con tarjeta y registro de entrada, cámara, cuarto de uso exclusivo | 7.1, 7.2, 7.4 | PR.AA, DE.CM | Prev. / Det. |
| 17 | FIS-02, FIS-03 Energía y clima | Cortes eléctricos y sobrecalentamiento | Baterías de la UPS vencidas y ningún sensor de temperatura (calor y humedad de la Amazonía) | Apagado brusco de los servidores; daño de equipos | D | Mantenimiento de la UPS y del generador, sensor con alerta de temperatura, apagado ordenado | 7.11, 7.5, 7.8 | PR.IR, DE.CM | Prev. / Det. |
| 18 | FIS-01, HW Equipos en planta baja | Inundación por lluvias intensas | Equipos y racks a nivel del piso, en una zona de lluvias fuertes **[R: clima de Orellana]** | Pérdida de equipos y de la conectividad | D | Elevar los racks, ubicar el cuarto lejos de tuberías, sensor de agua | 7.5, 7.8 | PR.IR | Prev. |
| 19 | NUB-01 Plataformas del MSP | Indisponibilidad del servicio central (PRAS, Quipux) | El hospital no controla esas plataformas y no tiene un procedimiento local de contingencia | No se pueden registrar atenciones ni tramitar documentos | D | Formularios en papel y procedimiento de carga posterior; canal de escalamiento con la mesa de ayuda del MSP | 5.29, 5.23 | GV.SC, RC.RP | Corr. |
| 20 | NUB-03, HW-05 Proveedores de mantenimiento | Acceso remoto sin control a equipos biomédicos | Software de acceso remoto siempre activo y ninguna cláusula de seguridad en los contratos | Puerta de entrada a la red biomédica | C, I, D | Acceso remoto solo por VPN, habilitado bajo solicitud y con registro; cláusulas de seguridad en los contratos | 5.19, 5.20, 8.16 | GV.SC, DE.CM | Prev. / Det. |
| 21 | PER-02 Equipo TIC | Un incidente ocurre de noche o en vacaciones del personal TIC | Solo 2 técnicos **[R]**, sin turnos de 24 h ni procedimientos escritos | Respuesta tardía; dependencia de una o dos personas | D | Procedimientos documentados, guardia telefónica, apoyo de la Coordinación Zonal del MSP, monitoreo con alertas | 5.37, 5.24, 8.16 | GV.RR, RS.MA | Prev. / Corr. |
| 22 | PER-01 Personal del hospital | Ingeniería social y errores humanos | No existe un programa de capacitación en seguridad | Contraseñas entregadas, enlaces maliciosos abiertos, datos enviados por error | C, I | Inducción en seguridad para todo el personal nuevo, capacitación anual y canal para reportar incidentes | 6.3, 5.10, 6.8 | PR.AT, DE.AE | Prev. / Det. |
| 23 | HW-02, HW-08 Laptops y móviles | Robo o pérdida del equipo | Discos sin cifrar; móviles personales con datos de pacientes en mensajería | Fuga de datos clínicos | C | Cifrado de disco, bloqueo con PIN y política de no compartir datos de pacientes por mensajería personal | 8.1, 8.24, 5.14 | PR.DS | Prev. |

### Cobertura de la tabla

- **Activos cubiertos:** todos los de criticidad **Alta** del inventario tienen al menos una fila, y también varios de criticidad Media (RED-01, RED-04, FIS-02, FIS-03, PER-01).
- **Funciones de NIST CSF:** hay controles de las 6 funciones. Predomina **Proteger (PR)**. **Detectar (DE)** y **Recuperar (RC)** son las más débiles, y se reforzarán con el monitoreo (Entrega 04) y el plan de respuesta a incidentes (Actividad 8).
- **Siguiente paso:** cada fila se valorará por probabilidad × impacto en la **matriz de riesgos** de la Sección 3.
