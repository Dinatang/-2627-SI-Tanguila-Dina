# Guion del video – Entrega 01

**Caso:** Hospital General Francisco de Orellana (HGFO)
**Duración objetivo:** 10 minutos. El video final del semestre durará de 10 a 15 minutos.
**Apoyo visual:** [presentacion-entrega-01.pptx](../presentacion/presentacion-entrega-01.pptx) (PowerPoint), con 31 diapositivas en el formato UEA. Cada diapositiva tiene también notas del orador.

## Recomendaciones para grabar

- Graba la pantalla con las diapositivas en modo presentación y tu cámara en una esquina (OBS Studio, PowerPoint o Teams).
- Habla a unas 130 palabras por minuto; cada bloque está calculado a ese ritmo.
- En las **diapositivas de sección** (fondo verde) solo di el título y avanza.
- En el diagrama y en el mapa de calor, **señala con el puntero** lo que mencionas.
- Di el texto con tus palabras, sin leer de corrido.
- Al terminar, sube el video con acceso habilitado y pega el enlace en el Anexo G del informe.

## Resumen de tiempos

| Bloque UEA | Diapositivas | Inicio | Duración |
|---|---|---|---|
| Portada y estructura | 1–2 | 0:00 | 0:35 |
| 1. Introducción | 3–7 | 0:35 | 1:50 |
| 2. Desarrollo | 8–10 | 2:25 | 0:55 |
| 3. Resultados – Actividad 1 | 11–15 | 3:20 | 1:45 |
| 3. Resultados – Actividad 2 | 16–20 | 5:05 | 1:40 |
| 3. Resultados – Actividad 3 | 21–26 | 6:45 | 2:15 |
| 4. Conclusiones | 27–28 | 9:00 | 0:40 |
| 5–6. Bibliografía, anexos y cierre | 29–31 | 9:40 | 0:20 |
| **Total** | **31** | | **10:00** |

---

## Guion

### Portada y estructura

**Diapositiva 1. Portada (0:00 – 0:20)**

> Hola, soy Dina Tanguila, estudiante de Ingeniería en Telecomunicaciones e Informática de la Universidad Estatal Amazónica. Presento la primera entrega de la Guía de Prácticas número uno de Seguridad Informática: fundamentos, entorno organizacional y gestión de riesgos. El caso de estudio es el Hospital General Francisco de Orellana.

**Diapositiva 2. Estructura (0:20 – 0:35)**

> La presentación sigue el formato de la UEA: introducción, desarrollo, resultados, conclusiones, bibliografía y anexos. Los resultados los presento actividad por actividad, con la numeración de la guía.

### 1. Introducción

**Diapositiva 3. Sección (0:35 – 0:38)**

> Empiezo con la introducción.

**Diapositiva 4. Fundamentación teórica (0:38 – 1:05)**

> La seguridad de la información protege tres propiedades: confidencialidad, integridad y disponibilidad. Para gestionarla usamos la norma ISO 27001, que pide identificar activos, analizar riesgos y elegir controles; la ISO 27002, que detalla esos controles, y el marco NIST 2.0, con sus seis funciones. El riesgo es probabilidad por impacto, y de ahí sale la priorización.

**Diapositiva 5. Antecedentes internacionales (1:05 – 1:40)**

> ¿Por qué un hospital? Porque es un blanco frecuente. El ransomware es la principal amenaza para el sector salud en Europa. En Estados Unidos, la mayoría de los registros de salud expuestos se debió a fallas humanas, y el phishing fue la causa que más registros expuso. En España, casi el noventa y ocho por ciento del personal de salud encuestado usa solo contraseña. Y en un hospital italiano, solo el treinta y ocho por ciento resistió un correo de phishing personalizado.

**Diapositiva 6. Antecedentes en Ecuador (1:40 – 2:05)**

> En Ecuador hay normas: la Ley de Protección de Datos trata los datos de salud como categoría especial, el EGSI es obligatorio en el sector público y la LOTAIP obliga a publicar información. Pero los estudios ecuatorianos muestran que falta llevarlas a la práctica, sobre todo en el manejo de contraseñas y de accesos a las historias clínicas.

**Diapositiva 7. Justificación y objetivos (2:05 – 2:25)**

> Elegí este hospital porque atiende las veinticuatro horas a más de doscientos mil beneficiarios, publica datos por transparencia y tiene condiciones particulares. El objetivo es caracterizar su entorno tecnológico y analizar sus riesgos. Los tres objetivos específicos corresponden a las actividades uno, dos y tres.

### 2. Desarrollo

**Diapositiva 8. Sección (2:25 – 2:28)**

> Paso al desarrollo.

**Diapositiva 9. Escenario y ética (2:28 – 2:55)**

> Es una práctica de escritorio. Usé solo información pública: la página del hospital y los datos de transparencia de octubre de 2026. No hice ningún escaneo ni prueba sobre sistemas reales, y los datos del personal los usé solo como conteos. Cada dato lleva una marca: R si es real, I si es inferido y P si es proyectado de forma ficticia.

**Diapositiva 10. Procedimiento (2:55 – 3:20)**

> Trabajé en cuatro fases. Primero descargué con un script los archivos de transparencia y filtré los del hospital. Luego hice el inventario y el diagrama, después la tabla de controles y, al final, la matriz de riesgos. Es el mismo método que usan estudios recientes en hospitales públicos.

### 3. Resultados – Actividad 1

**Diapositiva 11. Sección (3:20 – 3:23)**

> Resultados de la actividad uno: entorno y activos.

**Diapositiva 12. Caracterización, 1.1 y 1.2 (3:23 – 3:55)**

> El hospital atiende las veinticuatro horas, con dieciocho camas de emergencia, cincuenta y nueve de hospitalización, catorce consultorios y dos quirófanos. Trabajan trescientos veintiséis servidores. Usa plataformas del Ministerio como PRAS y Quipux. *(Señalar el título.)* Y un dato clave del directorio público: en tecnologías de la información hay **solo dos personas**.

**Diapositiva 13. Activos, 1.3 (3:55 – 4:15)**

> Identifiqué cincuenta y dos activos en las nueve categorías que pide la guía: equipos, servidores, bases de datos, aplicaciones web, autenticación, información sensible, redes, móviles y servicios en la nube.

**Diapositiva 14. Clasificación, 1.4 (4:15 – 4:35)**

> Cada activo se valoró de uno a tres en confidencialidad, integridad y disponibilidad. Veintiocho, el cincuenta y cuatro por ciento, quedaron con criticidad alta. Los de valor máximo son los datos de salud, los respaldos y los sistemas clínicos.

**Diapositiva 15. Diagrama, 1.5 (4:35 – 5:05)**

> *(Recorrer con el puntero de arriba hacia abajo.)* Arriba, las plataformas del Ministerio y los terceros. Luego dos enlaces de Internet y el cuarto de equipos, con el firewall, el switch de núcleo y los servidores. Abajo, seis VLAN. Destaco la biomédica, aislada porque esos equipos suelen tener sistemas antiguos, y la de invitados, que solo sale a Internet.

### 3. Resultados – Actividad 2

**Diapositiva 16. Sección (5:05 – 5:08)**

> Actividad dos: fundamentos y estándares.

**Diapositiva 17. Conceptos, 2.1 (5:08 – 5:30)**

> Cada concepto tiene un ejemplo en el hospital. Integridad: un grupo sanguíneo mal registrado puede causar una transfusión equivocada. No repudio: la firma electrónica de recetas. Continuidad: formularios en papel cuando cae el sistema.

**Diapositiva 18. Estándares, 2.2 (5:30 – 5:50)**

> Relacioné el caso con ISO 27001 y 27002, con NIST 2.0, con las buenas prácticas de gestión del riesgo y con la normativa nacional. Hay una paradoja: la LOTAIP obliga a publicar los correos del personal, y eso también le sirve a un atacante.

**Diapositiva 19. Medidas físicas y lógicas, 2.3 (5:50 – 6:15)**

> Propuse las diez medidas que pide la guía, adaptadas al hospital. Por ejemplo: control de acceso al cuarto de equipos, respaldos tres-dos-uno con una copia fuera de línea, autenticación multifactor, segmentación en VLAN y cifrado de laptops y respaldos.

**Diapositiva 20. Tabla de controles, 2.4 (6:15 – 6:45)**

> La tabla tiene veintitrés filas; aquí hay un extracto. Por ejemplo, las credenciales: la amenaza es el phishing dirigido; la vulnerabilidad, que los correos son públicos y no hay autenticación multifactor; el impacto, el acceso al correo y a PRAS; y el control, autenticación multifactor y simulacros, con su código ISO y su función NIST. Las vulnerabilidades son supuestas para el caso.

### 3. Resultados – Actividad 3

**Diapositiva 21. Sección (6:45 – 6:48)**

> Actividad tres: gestión del riesgo.

**Diapositiva 22. Amenazas, 3.1 (6:48 – 7:10)**

> Las once amenazas que lista la guía están presentes en el hospital, desde el malware y el phishing hasta los errores humanos. Los ataques web, a bases de datos y a redes inalámbricas se profundizarán en las entregas dos, tres y cuatro.

**Diapositiva 23. Perfiles de atacante, 3.2 (7:10 – 7:35)**

> Caractericé los siete perfiles de la guía. El más peligroso es el ciberdelincuente, que busca dinero con ransomware. El más frecuente es el usuario interno negligente, que comparte su contraseña o cae en phishing. El competidor desleal casi no aplica a un hospital público.

**Diapositiva 24. Matriz y mapa de calor, 3.3 (7:35 – 8:10)**

> La matriz valora cada riesgo por probabilidad e impacto, de uno a cinco. *(Señalar el mapa izquierdo.)* Sin controles, doce de veintitrés riesgos son críticos; los más altos, con veinte puntos, son el ransomware y el phishing. *(Señalar el derecho.)* Con los controles propuestos, todos bajan a la zona amarilla o verde.

**Diapositiva 25. Priorización, 3.4 (8:10 – 8:40)**

> Los doce riesgos críticos requieren atención inmediata, en los próximos tres meses: ransomware, phishing, acceso indebido a historias, caída de Internet, energía y el equipo de TI. Los diez altos van a corto plazo. Los controles se combinan: preventivos como la autenticación multifactor, correctivos como los respaldos y de monitoreo como la revisión de accesos.

**Diapositiva 26. Antes y después (8:40 – 9:00)**

> En números: de doce riesgos críticos pasamos a cero, y de diez altos también a cero. Los que siguen en nivel medio dependen de las personas y de terceros, por eso necesitan monitoreo continuo.

### 4. Conclusiones

**Diapositiva 27. Sección (9:00 – 9:03)**

> Paso a las conclusiones.

**Diapositiva 28. Conclusiones (9:03 – 9:40)**

> Uno: más de la mitad de los activos es de criticidad alta, y los datos de salud son los más valiosos. Dos: los estándares permitieron asignar un control a cada amenaza, pero la detección y la recuperación son lo más débil. Tres: los riesgos críticos bajan de doce a cero, y el ransomware y el phishing encabezan, como reporta la literatura. Y cuatro: dos personas de TI para un hospital de veinticuatro horas agravan todos los riesgos, porque ningún control funciona sin personas que lo operen.

### 5–6. Bibliografía, anexos y cierre

**Diapositiva 29. Bibliografía (9:40 – 9:46)**

> Todas las fuentes son de los últimos cinco años y están en formato APA 7. La lista completa está en el informe.

**Diapositiva 30. Anexos (9:46 – 9:53)**

> Las matrices, los diagramas, los scripts y el sustento científico están en los anexos y en el repositorio.

**Diapositiva 31. Cierre (9:53 – 10:00)**

> En la próxima entrega analizaré la seguridad del sistema web con OWASP. Gracias por su atención.
