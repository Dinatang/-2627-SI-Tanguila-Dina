# Inventario y clasificación de activos: Hospital General Francisco de Orellana

Actividad 1 de la guía: inventario de activos y su clasificación según confidencialidad, integridad y disponibilidad (CIA).
Base: [levantamiento de información pública](levantamiento-informacion-publica.md).

## Origen del dato

Cada activo indica de dónde sale su información:

| Marca | Significado |
|---|---|
| **R** (real) | Consta en una fuente pública: página del hospital o LOTAIP (octubre 2026). |
| **I** (inferido) | Plataforma o práctica obligatoria para la red pública del MSP; se asume que el hospital la usa. |
| **P** (proyectado) | **Ficticio.** Se supone para completar el caso, porque no es público y no se averiguó con escaneos. |

## Escala de valoración

| Valor | Confidencialidad (C) | Integridad (I) | Disponibilidad (D) |
|---|---|---|---|
| **3 Alto** | Datos de salud o datos personales sensibles (LOPDP): su divulgación causa daño grave a pacientes o sanciones | Un error o alteración pone en riesgo la vida del paciente o la validez legal del documento | Su caída detiene la atención en minutos u horas (servicio 24 h) |
| **2 Medio** | Información interna o datos personales no sensibles | Un error causa reprocesos o daño económico o administrativo | Su caída afecta procesos en uno o dos días, y hay alternativa manual |
| **1 Bajo** | Información pública (LOTAIP) | Un error tiene poco efecto | Puede faltar varios días sin afectar la atención |

**Criticidad** = C + I + D: **8–9 Alta**, **6–7 Media**, **3–5 Baja**.

**Clasificación de la información:** Pública · Uso interno · Confidencial · Sensible. Sensible corresponde a los datos de salud, que la Ley Orgánica de Protección de Datos Personales del Ecuador (LOPDP, 2021) trata como categoría especial.

---

## 1. Información

| ID | Activo | Clasificación | Propietario (rol) | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|---|
| INF-01 | Historias clínicas y registros de atención (consulta externa, emergencia, hospitalización) | Sensible | Dirección asistencial | I | 3 | 3 | 3 | **9 Alta** |
| INF-02 | Datos de admisión e identificación de pacientes (cédula, contacto, seguro) | Confidencial | Admisiones | R | 3 | 2 | 3 | **8 Alta** |
| INF-03 | Resultados de laboratorio clínico (24 h) | Sensible | Laboratorio | R | 3 | 3 | 3 | **9 Alta** |
| INF-04 | Imágenes diagnósticas: rayos X, ecografía, tomografía, mamografía y eco-doppler | Sensible | Imagenología | R | 3 | 3 | 2 | **8 Alta** |
| INF-05 | Registros de medicina transfusional (compatibilidad, trazabilidad de hemocomponentes) | Sensible | Medicina transfusional | R | 3 | 3 | 3 | **9 Alta** |
| INF-06 | Registros de la sala de primera acogida (víctimas de violencia) | Sensible | Trabajo social / psicología | R | 3 | 3 | 2 | **8 Alta** |
| INF-07 | Agenda de citas de consulta externa | Confidencial | Admisiones | I | 2 | 2 | 3 | 7 Media |
| INF-08 | Datos del personal: distributivo, nómina, expedientes (326 servidores) | Confidencial | Talento humano | R | 2 | 3 | 2 | 7 Media |
| INF-09 | Documentos oficiales y correspondencia | Uso interno | Secretaría / gerencia | I | 2 | 3 | 2 | 7 Media |
| INF-10 | Información financiera, presupuestaria y de bienes | Uso interno | Administrativo financiero | I | 2 | 3 | 2 | 7 Media |
| INF-11 | Expedientes de contratación pública | Pública | Adquisiciones | R | 1 | 3 | 2 | 6 Media |
| INF-12 | Información publicada por transparencia (LOTAIP) | Pública | Comité de transparencia | R | 1 | 3 | 1 | 5 Baja |
| INF-13 | Copias de respaldo de sistemas y datos locales | Sensible | Unidad TIC | P | 3 | 3 | 3 | **9 Alta** |

## 2. Aplicaciones y software

| ID | Activo | Descripción | Propietario (rol) | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|---|
| APP-01 | PRAS (Plataforma de Registro de Atención en Salud) | Aplicación web nacional del MSP para registrar atenciones | MSP / dirección asistencial | I | 3 | 3 | 3 | **9 Alta** |
| APP-02 | Sistema de información de laboratorio (LIS) | Recibe resultados de los analizadores y los entrega a los médicos | Laboratorio | P | 3 | 3 | 3 | **9 Alta** |
| APP-03 | PACS/RIS de imagenología | Guarda y muestra los estudios de imagen | Imagenología | P | 3 | 3 | 2 | **8 Alta** |
| APP-04 | Correo institucional (`hfo.gob.ec`) | Comunicación del personal | Unidad TIC | R | 2 | 2 | 2 | 6 Media |
| APP-05 | Quipux | Gestión documental del Estado | Secretaría | I | 2 | 3 | 2 | 7 Media |
| APP-06 | eSIGEF / eSByE | Finanzas, bienes y existencias del sector público | Administrativo financiero | I | 2 | 3 | 2 | 7 Media |
| APP-07 | Portal de Compras Públicas (SERCOP) | Procesos de contratación | Adquisiciones | R | 1 | 3 | 2 | 6 Media |
| APP-08 | Agendamiento de citas (171) | Centro de contacto nacional del MSP | MSP / admisiones | I | 2 | 2 | 2 | 6 Media |
| APP-09 | Firma electrónica | Certificados para firmar documentos y recetas | Cada servidor | I | 3 | 3 | 2 | **8 Alta** |
| APP-10 | Sistema operativo, ofimática y antivirus de las estaciones | Software base del puesto de trabajo | Unidad TIC | P | 2 | 2 | 2 | 6 Media |

## 3. Servidores y equipos

| ID | Activo | Descripción | Ubicación | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|---|
| SRV-01 | Servidor de dominio y archivos | Cuentas de usuario y carpetas compartidas | Cuarto de equipos | P | 3 | 3 | 3 | **9 Alta** |
| SRV-02 | Servidor de aplicaciones LIS y PACS | Aloja APP-02 y APP-03 y el almacenamiento de imágenes | Cuarto de equipos | P | 3 | 3 | 3 | **9 Alta** |
| SRV-03 | NAS de respaldos | Copias de SRV-01 y SRV-02 | Cuarto de equipos | P | 3 | 3 | 2 | **8 Alta** |
| HW-01 | Estaciones de trabajo (unas 90) | PC de consultorios, emergencia, enfermería, admisiones y oficinas | Todo el hospital | P | 3 | 2 | 3 | **8 Alta** |
| HW-02 | Laptops y tablets institucionales (unas 15) | Uso administrativo y en visitas de piso | Variable | P | 3 | 2 | 2 | 7 Media |
| HW-03 | Impresoras y multifunción (unas 25) | Recetas, resultados, formularios | Todo el hospital | P | 2 | 1 | 2 | 5 Baja |
| HW-04 | Equipos de imagenología: tomógrafo, rayos X, mamógrafo, ecógrafos | Equipos biomédicos conectados a la red | Imagenología | R | 3 | 3 | 3 | **9 Alta** |
| HW-05 | Equipos biomédicos de emergencia, quirófano y neonatología (monitores, ventiladores, incubadoras) | Adquiridos en 2026 | Emergencia, quirófano, neonatología | R | 2 | 3 | 3 | **8 Alta** |
| HW-06 | Analizadores de laboratorio | Envían resultados al LIS | Laboratorio | R | 3 | 3 | 3 | **9 Alta** |
| HW-07 | Dispositivos de firma electrónica (token) | Guardan los certificados de firma | Cada servidor | I | 3 | 3 | 2 | **8 Alta** |
| HW-08 | Teléfonos móviles del personal usados para trabajo | Mensajería con pacientes y colegas | Personal | P | 3 | 2 | 1 | 6 Media |

## 4. Red y comunicaciones

| ID | Activo | Descripción | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|
| RED-01 | Enlace de Internet y WAN hacia el MSP | Conexión principal; sin ella no funcionan PRAS, Quipux ni el correo | P | 2 | 2 | 3 | 7 Media |
| RED-02 | Firewall perimetral | Filtra el tráfico entre la red interna e Internet | P | 3 | 3 | 3 | **9 Alta** |
| RED-03 | Switches de núcleo y de acceso | Conectan todas las áreas; la red se divide en VLAN | P | 2 | 3 | 3 | **8 Alta** |
| RED-04 | Red inalámbrica: SSID del personal y SSID de invitados | Puntos de acceso en piso y salas de espera | P | 3 | 2 | 2 | 7 Media |
| RED-05 | Telefonía: central y extensiones | Comunicación interna y con la red de salud; número público 06 286 1521 | R | 1 | 2 | 3 | 6 Media |
| RED-06 | Cableado estructurado y racks | Medio físico de la red | P | 1 | 2 | 3 | 6 Media |

## 5. Autenticación e identidades

| ID | Activo | Descripción | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|
| AUT-01 | Cuentas de usuario del dominio y del correo | Una por servidor (326) | P | 3 | 3 | 2 | **8 Alta** |
| AUT-02 | Credenciales de acceso a PRAS, Quipux y eSIGEF | Emitidas por el MSP y el Estado | I | 3 | 3 | 2 | **8 Alta** |
| AUT-03 | Cuentas privilegiadas (administrador del dominio, de los servidores y de la red) | En manos del equipo TIC | P | 3 | 3 | 3 | **9 Alta** |

## 6. Nube y servicios de terceros

| ID | Activo | Descripción | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|
| NUB-01 | Plataformas centrales del MSP y del Estado (centros de datos externos) | Alojan PRAS, Quipux, eSIGEF y el agendamiento; el hospital no las controla | I | 3 | 3 | 3 | **9 Alta** |
| NUB-02 | Rastreo satelital de la flota vehicular | Servicio contratado; guarda ubicaciones de ambulancias y vehículos | R | 2 | 2 | 2 | 6 Media |
| NUB-03 | Proveedores de mantenimiento con acceso a equipos (biomédicos, climatización) | Técnicos externos que se conectan o manipulan equipos | R | 2 | 3 | 2 | 7 Media |

## 7. Infraestructura física de soporte

| ID | Activo | Descripción | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|
| FIS-01 | Cuarto de equipos | Aloja servidores, firewall y switch de núcleo | P | 3 | 3 | 3 | **9 Alta** |
| FIS-02 | UPS y generador eléctrico | Energía de respaldo para el cuarto de equipos y las áreas críticas | P | 1 | 2 | 3 | 6 Media |
| FIS-03 | Climatización y ventilación | Contrato de mantenimiento integral de 2026 | R | 1 | 2 | 3 | 6 Media |
| FIS-04 | Cámaras (CCTV) y control de acceso a áreas restringidas | Vigilan el cuarto de equipos, farmacia y emergencia | P | 2 | 2 | 2 | 6 Media |

## 8. Personas

| ID | Activo | Descripción | Origen | C | I | D | Criticidad |
|---|---|---|---|---|---|---|---|
| PER-01 | Personal asistencial y administrativo | 326 servidores: enfermería 83, auxiliares 43, médicos generales 61 y unos 40 especialistas | R | 2 | 3 | 3 | **8 Alta** |
| PER-02 | Equipo TIC | **Solo 2 personas** (1 analista de TIC y 1 asistente de soporte técnico) para un hospital de 24 h | R | 3 | 3 | 3 | **9 Alta** |

---

## Resumen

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

**Por origen:** 19 reales (R), 12 inferidos (I) y 21 proyectados (P).

### Observaciones para el análisis de riesgos

1. **Los datos de salud son lo más valioso.** Historias clínicas, laboratorio, transfusiones, imágenes y primera acogida tienen criticidad máxima por la LOPDP y porque el hospital atiende las 24 horas.
2. **Hay mucha dependencia de terceros.** Los sistemas clave (PRAS, Quipux, eSIGEF) están en centros de datos del MSP. El hospital no los controla, pero sí controla las cuentas y los equipos con que se accede a ellos.
3. **Faltan personas en TIC.** Dos técnicos para 326 usuarios, unas 105 estaciones y portátiles, y servidores locales. Es un punto único de falla y lo llevaremos a la matriz de riesgos.
4. **Los equipos biomédicos conectados** (tomógrafo, analizadores) suelen tener sistemas operativos antiguos que no se pueden actualizar; deben aislarse en su propia VLAN.
