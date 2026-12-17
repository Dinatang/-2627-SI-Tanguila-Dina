# Guion de exposición – Entrega 01

**Caso:** Hospital General Francisco de Orellana (HGFO)
**Duración objetivo:** 6 min 15 s, dentro del rango exigido de 5 a 7 minutos
**Apoyo visual:** [DIAPOSITIVAS_AVANCE_01.pdf](../presentacion/DIAPOSITIVAS_AVANCE_01.pdf), 10 láminas. La fuente Marp está en [DIAPOSITIVAS_AVANCE_01.md](../presentacion/DIAPOSITIVAS_AVANCE_01.md).
**Riesgo prioritario que se explica:** R02, ransomware por correo, con nivel 20 (Crítico). Es el primero de la priorización.
**Ritmo:** unas 130 palabras por minuto. El texto hablado tiene unas 750 palabras (unos 5 min 45 s de voz; el resto son pausas y señalamientos).

## Recomendaciones para grabar

- Graba la pantalla con las láminas a pantalla completa y tu cámara en una esquina (Teams, OBS, PowerPoint o Zoom).
- En el diagrama y en el mapa de calor, **señala con el puntero** lo que mencionas.
- Di el texto con tus palabras, sin leerlo de corrido.
- Comprueba que el video dure entre **5:00 y 7:00**.
- Súbelo a Teams u OneDrive, da **permiso de visualización al docente** y pega el enlace en el [README de la entrega](../README.md) y en el Anexo G del informe.
- Si usas voz o avatar generados con IA, indícalo en pantalla («narración con voz sintética»).

## Resumen de tiempos

| Lámina | Contenido | Inicio | Fin | Duración |
|:-:|---|:-:|:-:|:-:|
| 1 | Portada | 0:00 | 0:20 | 0:20 |
| 2 | Contexto y aviso de datos | 0:20 | 0:55 | 0:35 |
| 3 | Hallazgos | 0:55 | 1:30 | 0:35 |
| 4 | Activos y clasificación CID | 1:30 | 2:05 | 0:35 |
| 5 | Arquitectura | 2:05 | 2:40 | 0:35 |
| 6 | Estándares y controles | 2:40 | 3:15 | 0:35 |
| 7 | Matriz de riesgos | 3:15 | 3:50 | 0:35 |
| 8 | **Riesgo prioritario R02** | 3:50 | 4:45 | 0:55 |
| 9 | **Plan de tratamiento** | 4:45 | 5:35 | 0:50 |
| 10 | Conclusiones y cierre | 5:35 | 6:15 | 0:40 |
| | **Total** | | | **6:15** |

---

## Guion lámina por lámina

### Lámina 1 · Portada (0:00 – 0:20)

**En pantalla:** título, caso de estudio y datos de la estudiante.

> Hola, soy Dina Maria Tanguila Vargas, estudiante de séptimo semestre de Tecnología de la Información de la Universidad Estatal Amazónica. Presento la Entrega 01 de Seguridad Informática: fundamentos, entorno organizacional y gestión de riesgos. El caso es el Hospital General Francisco de Orellana.

### Lámina 2 · Contexto y aviso de datos (0:20 – 0:55)

**En pantalla:** tabla del contexto con la columna Origen y el aviso de datos.

> Es un hospital público del Ministerio de Salud que atiende las veinticuatro horas en El Coca. Tiene 326 servidores y más de doscientos mil beneficiarios. Usa plataformas del Ministerio como PRAS y Quipux. Un aviso importante: los datos en verde son públicos y verificables, tomados de la página del hospital y del portal de transparencia LOTAIP. Los morados son generados para el análisis, como la red interna. Los grises son mi valoración como analista. No hay nombres de personas, contraseñas ni configuraciones reales.

### Lámina 3 · Hallazgos (0:55 – 1:30)

**En pantalla:** cuatro cifras destacadas.

> El levantamiento de información pública dejó cuatro hallazgos. Primero: solo dos personas de TIC atienden un hospital que nunca cierra. Segundo: los correos institucionales del personal están publicados por ley, y eso facilita el phishing dirigido. Tercero: el hospital depende de plataformas del Estado que no controla. Y cuarto: según ENISA, el ransomware es la principal amenaza del sector salud. Estos hallazgos explican los riesgos más altos que veremos.

### Lámina 4 · Activos y clasificación CID (1:30 – 2:05)

**En pantalla:** tabla de activos por categoría y criticidad.

> Inventarié 52 activos en las nueve categorías de la guía: equipos, servidores, bases de datos, aplicaciones web, autenticación, información sensible, redes, móviles y nube. Valoré cada uno de uno a tres en confidencialidad, integridad y disponibilidad. La suma da la criticidad. Veintiocho activos son de criticidad alta. Los de mayor valor son las historias clínicas, los respaldos, el servidor de dominio, el firewall y el propio equipo TIC.

### Lámina 5 · Arquitectura (2:05 – 2:40)

**En pantalla:** diagrama del entorno tecnológico. Señalar con el puntero de arriba hacia abajo.

> Este diagrama es un modelo académico, no la red real del hospital. Arriba están las plataformas del Ministerio y la salida a Internet por dos enlaces. Al centro, el cuarto de equipos con el firewall, el switch de núcleo y los servidores. Abajo, la red se divide en seis VLAN: clínica, administrativa, biomédica, Wi-Fi del personal, Wi-Fi de invitados y voz. La VLAN biomédica queda aislada porque sus equipos tienen sistemas sin soporte.

### Lámina 6 · Estándares y controles (2:40 – 3:15)

**En pantalla:** tabla activo, amenaza, control, ISO 27002 y NIST.

> Relacioné cada amenaza con un control de la ISO 27002 de 2022 y una función del NIST CSF 2.0, dentro del sistema de gestión de la ISO 27001. Por ejemplo, contra el robo de credenciales propongo autenticación multifactor, que es el control 8.5 de la ISO y la categoría PR.AA del NIST. También se aplican el EGSI y la Ley de Protección de Datos, que trata los datos de salud como categoría especial.

### Lámina 7 · Matriz de riesgos (3:15 – 3:50)

**En pantalla:** mapa de calor inherente y residual. Señalar R02 y R09.

> La matriz tiene 23 riesgos. Cada uno se valora por probabilidad e impacto de uno a cinco, y el producto da el nivel. Sin controles, doce riesgos son críticos, aquí en rojo. Los más altos, con veinte puntos, son el ransomware, R02, y el phishing, R09. En el mapa de la derecha se ve el riesgo residual: con los controles todos bajan a amarillo o verde.

### Lámina 8 · Riesgo prioritario R02 (3:50 – 4:45)

**En pantalla:** ficha del riesgo R02. Señalar la probabilidad y el impacto.

> Me detengo en el riesgo prioritario: el ransomware por correo. Afecta a las estaciones de trabajo y al servidor de dominio. Las vulnerabilidades supuestas son usuarios con permisos de administrador, parches atrasados y correo sin filtro de adjuntos. Le asigné probabilidad cuatro porque el ransomware es la principal amenaza del sector salud y porque los correos del personal son públicos. El impacto es cinco, el máximo: si los equipos se cifran, se paralizan emergencia, laboratorio e imagenología, y eso pone en riesgo la vida de los pacientes. Va primero porque tiene el nivel más alto y se encadena con otros dos riesgos: el phishing es su puerta de entrada y, si también cifra los respaldos, no hay cómo recuperarse.

### Lámina 9 · Plan de tratamiento (4:45 – 5:35)

**En pantalla:** horizontes de acción y tabla de riesgo inherente y residual.

> El tratamiento es mitigar con controles preventivos. En los primeros treinta días: quitar el administrador local, aplicar los parches críticos, filtrar adjuntos y sacar una copia de respaldo fuera de línea. De uno a tres meses: antivirus avanzado EDR, autenticación multifactor, respaldos tres-dos-uno probados y capacitación del personal. Con esto, R02 baja de veinte a ocho puntos. En el conjunto, los doce riesgos críticos pasan a cero. Los residuales más altos dependen de las personas, así que necesitan monitoreo continuo.

### Lámina 10 · Conclusiones y cierre (5:35 – 6:15)

**En pantalla:** cuatro conclusiones parciales y la próxima entrega.

> Concluyo. Más de la mitad de los activos son de criticidad alta, y los datos de salud son los más valiosos. Los estándares permiten asignar un control verificable a cada amenaza. El ransomware y el phishing encabezan los riesgos, igual que en la literatura. Y el hallazgo que atraviesa todo: dos personas de TIC no bastan para operar los controles de un hospital de veinticuatro horas. En la próxima entrega analizaré la seguridad del sistema web. Gracias.

---

## Coherencia con el resto de la entrega

| Cifra que se dice | Dónde se comprueba |
|---|---|
| 326 servidores, 2 personas de TIC | [levantamiento-informacion-publica.md](../evidencias/levantamiento-informacion-publica.md) |
| 52 activos, 28 de criticidad alta | [inventario-activos.md](../evidencias/inventario-activos.md) |
| 23 riesgos, 12 críticos → 0 | [matriz-riesgos.md](../evidencias/matriz-riesgos.md) |
| R02: P 4 × I 5 = 20 → residual 8 | [matriz-riesgos.md](../evidencias/matriz-riesgos.md), tabla 3.4 |
| ISO 27002 8.5 y NIST PR.AA | [tabla-activo-amenaza-control.md](../evidencias/tabla-activo-amenaza-control.md) |
