# Guion del video – Entrega 01

**Caso:** Hospital General Francisco de Orellana (HGFO)
**Duración objetivo:** 8 minutos (máximo 9). El video final del semestre durará de 10 a 15 minutos, y este es su primer bloque.
**Apoyo visual:** [presentacion-entrega-01.md](../presentacion/presentacion-entrega-01.md) (16 diapositivas)

## Recomendaciones para grabar

- Graba la pantalla con las diapositivas en modo presentación y tu cámara en una esquina (OBS Studio, la grabadora de PowerPoint o Teams).
- Habla a un ritmo de unas 130 palabras por minuto. Cada bloque del guion está calculado a ese ritmo.
- En las diapositivas del diagrama y del mapa de calor, **señala con el puntero** lo que mencionas.
- El texto es una guía: dilo con tus palabras, sin leer de corrido.
- Al terminar, sube el video con acceso habilitado y pega el enlace en el Anexo G del informe.

## Resumen de tiempos

| # | Diapositiva | Inicio | Duración |
|---|---|---|---|
| 1 | Portada | 0:00 | 0:20 |
| 2 | Agenda | 0:20 | 0:15 |
| 3 | El caso | 0:35 | 0:40 |
| 4 | Método y ética | 1:15 | 0:40 |
| 5 | Datos públicos | 1:55 | 0:30 |
| 6 | Inventario | 2:25 | 0:35 |
| 7 | Activos críticos | 3:00 | 0:25 |
| 8 | Diagrama | 3:25 | 0:50 |
| 9 | Conceptos | 4:15 | 0:30 |
| 10 | Estándares | 4:45 | 0:30 |
| 11 | Tabla de controles | 5:15 | 0:35 |
| 12 | Perfiles de atacante | 5:50 | 0:25 |
| 13 | Mapa de calor | 6:15 | 0:40 |
| 14 | Antes y después | 6:55 | 0:25 |
| 15 | Conclusiones | 7:20 | 0:30 |
| 16 | Cierre | 7:50 | 0:10 |
| | **Total** | | **8:00** |

---

## Guion

### 1. Portada (0:00 – 0:20)

> Hola, soy Dina Tanguila, de la asignatura de Seguridad Informática de la Universidad Estatal Amazónica. Les presento la primera entrega de nuestro esquema integral de seguridad: fundamentos, entorno organizacional y gestión de riesgos. El caso de estudio es el Hospital General Francisco de Orellana.

### 2. Agenda (0:20 – 0:35)

> Primero presentaré el hospital y cómo obtuvimos la información. Después, el inventario de activos y el diagrama del entorno, los estándares aplicados y, al final, la matriz de riesgos y las conclusiones.

### 3. El caso (0:35 – 1:15)

> El hospital está en El Coca, en la provincia de Orellana. Atiende las veinticuatro horas a más de doscientos nueve mil beneficiarios. Tiene cincuenta y nueve camas de hospitalización, dieciocho en emergencia, catorce consultorios y dos quirófanos, además de laboratorio, banco de sangre y tomografía. Trabajan trescientos veintiséis servidores.
>
> *(Señalar la última fila.)* Y un dato clave: el equipo de tecnologías de la información tiene **solo dos personas**. Lo veremos reflejado en los riesgos.

### 4. Método y ética (1:15 – 1:55)

> Trabajamos solo con información pública: la página del hospital y los datos de transparencia que exige la LOTAIP. El portal de transparencia entrega los datos en archivos CSV, y con un pequeño script en Python los descargamos y filtramos los del hospital. Los datos del personal los usamos solo como conteos, sin nombres.
>
> No hicimos ningún escaneo ni prueba sobre sistemas reales. Lo que no es público lo proyectamos de forma ficticia, y cada dato lleva su marca: R si es real, I si es inferido y P si es proyectado.

### 5. Lo que revelan los datos públicos (1:55 – 2:25)

> El directorio nos dio el número de servidores, el dominio de correo y la confirmación de que hay dos personas en TIC. Las compras públicas funcionaron como un inventario indirecto: equipos médicos para emergencia, quirófano y neonatología, un seguro de equipo electrónico, climatización y rastreo satelital de la flota.

### 6. Inventario (2:25 – 3:00)

> Con esa información armamos un inventario de cincuenta y dos activos en ocho categorías: información, aplicaciones, equipos, red, autenticación, terceros, infraestructura física y personas. Cada activo se valoró de uno a tres en confidencialidad, integridad y disponibilidad. La suma da su criticidad: veintiocho activos quedaron en criticidad alta.

### 7. Activos más críticos (3:00 – 3:25)

> Los activos con la máxima puntuación son, sobre todo, los datos de salud: historias clínicas, resultados de laboratorio y registros del banco de sangre. Según la Ley de Protección de Datos Personales, son de categoría especial. También están los respaldos, los sistemas clínicos, los equipos biomédicos conectados y el propio equipo de TI.

### 8. Diagrama del entorno (3:25 – 4:15)

> *(Recorrer el diagrama de arriba hacia abajo con el puntero.)* Arriba está la zona externa. Los sistemas principales, como PRAS, Quipux y el agendamiento del 171, no están en el hospital sino en los centros de datos del Ministerio.
>
> En el centro está el cuarto de equipos, con el firewall, el switch de núcleo y tres servidores: dominio, laboratorio con imágenes, y respaldos. Esta parte es proyectada.
>
> Abajo, la red se divide en seis VLAN. Destaco dos: la **biomédica**, aislada, porque esos equipos suelen tener sistemas antiguos, y la de **invitados**, que solo sale a Internet. El borde de cada caja indica si el dato es real, inferido o proyectado.

### 9. Conceptos aplicados (4:15 – 4:45)

> Aplicamos los conceptos de seguridad al hospital. Por ejemplo, integridad significa que un grupo sanguíneo mal registrado puede causar una transfusión equivocada. Autenticación significa una cuenta por persona, nada de usuarios compartidos. Y no repudio es la firma electrónica de recetas y certificados.

### 10. Estándares (4:45 – 5:15)

> Nos basamos en ISO 27001 y 27002 versión 2022 y en el marco NIST 2.0, con sus seis funciones. A nivel nacional aplican el EGSI, obligatorio para el sector público, y la Ley de Protección de Datos. Hay una paradoja con la LOTAIP: obliga a publicar datos, como los correos de todo el personal, que un atacante puede aprovechar.

### 11. Tabla de controles (5:15 – 5:50)

> Construimos una tabla de veintitrés filas que une activo, amenaza, vulnerabilidad, impacto y control, cada uno con su código ISO y su función NIST. Aquí hay un extracto. Contra el ransomware: antivirus avanzado, parches y capacitación. Contra el phishing: autenticación multifactor. Contra el malware en equipos biomédicos: una VLAN aislada. Aclaro que estas vulnerabilidades son supuestas para el caso, no hallazgos sobre el hospital real.

### 12. Perfiles de atacante (5:50 – 6:15)

> Definimos seis perfiles. El más peligroso es el grupo de ransomware, que busca dinero porque un hospital no puede detener la atención. También están el empleado curioso, el visitante oportunista, el proveedor comprometido, el hacktivista y las amenazas no humanas, como los cortes eléctricos o las inundaciones.

### 13. Mapa de calor (6:15 – 6:55)

> *(Señalar primero el mapa izquierdo y luego el derecho.)* Valoramos cada riesgo por probabilidad e impacto de uno a cinco. A la izquierda, sin controles, doce riesgos están en la zona roja. Los más altos, con veinte puntos, son el ransomware y el phishing dirigido. A la derecha, con los controles propuestos, todos bajan a la zona amarilla o verde.

### 14. Antes y después (6:55 – 7:20)

> En números: de doce riesgos críticos pasamos a cero, y quedan dieciocho en nivel medio y cinco en bajo. Las prioridades son el ransomware, el phishing, el acceso indebido a historias clínicas, la caída de Internet, la energía y, de nuevo, el equipo de TI de dos personas.

### 15. Conclusiones (7:20 – 7:50)

> Concluimos que los datos de salud son el activo más valioso. El hospital depende de plataformas que no controla, por lo que debe proteger sus cuentas y sus equipos. Pocas medidas, como la autenticación multifactor, la capacitación, la segmentación de la red y los respaldos probados, reducen muchos riesgos a la vez. Y ningún control técnico funciona sin personas que lo operen.

### 16. Cierre (7:50 – 8:00)

> En la próxima entrega analizaremos la seguridad del sistema web con OWASP sobre un laboratorio controlado. Gracias por su atención.
