# Sección 3. Gestión del riesgo, amenazas y vulnerabilidades

Actividad 3 de la guía. Parte de la [tabla activo–amenaza–control](tabla-activo-amenaza-control.md): el riesgo R01 corresponde a la fila 1 de esa tabla, el R02 a la fila 2, y así sucesivamente. Este documento lo genera [scripts/matriz_riesgos.py](scripts/matriz_riesgos.py).

> Las vulnerabilidades y valoraciones son **supuestas** para el caso de estudio, no resultados de pruebas sobre el hospital real. Las marcadas **[R]** se apoyan en datos públicos.

## 3.1 Amenazas internas y externas

| Origen | Amenazas | Riesgos relacionados |
|---|---|---|
| **Internas, intencionales** | Acceso indebido a historias clínicas, fuga de datos, abuso de privilegios, suplantación de firma | R01, R04, R07, R08, R10, R11 |
| **Internas, no intencionales** | Errores humanos, caer en phishing, contraseñas compartidas, falta de personal TIC | R09, R21, R22 |
| **Externas, intencionales** | Ransomware, robo de credenciales, intrusión por firewall o Wi-Fi, robo de equipos | R02, R03, R06, R13, R14, R15, R16, R23 |
| **Externas, de terceros** | Caída de plataformas del MSP, accesos remotos de proveedores de mantenimiento | R19, R20 |
| **Ambientales y técnicas** | Cortes eléctricos, calor y humedad, inundaciones, caída del enlace de Internet | R05, R12, R17, R18 |

### Amenazas que pide la guía (3.1)

| Amenaza de la guía | Tipo | Cómo se presenta en el HGFO | Riesgos |
|---|---|---|---|
| Malware | Externa | Ransomware en estaciones, servidores y equipos biomédicos | R02, R03, R06 |
| Phishing | Externa | Correos dirigidos al personal, cuyos correos son públicos en la LOTAIP **[R]** | R09 |
| Accesos no autorizados | Interna y externa | Mirar historias clínicas ajenas, entrar al cuarto de equipos o a la red | R01, R14, R15, R16 |
| Pérdida de información | Interna y externa | Respaldos cifrados o fallidos, fuga por USB, robo de laptops | R03, R08, R23 |
| Robo de credenciales | Externa | Phishing y contraseñas compartidas; cuentas de administrador | R09, R10 |
| Ingeniería social | Externa | Llamadas o correos que piden datos o contraseñas | R09, R22 |
| Errores humanos | Interna | Datos mal registrados, envíos por error, sesiones abiertas | R04, R22 |
| Fallas de configuración | Interna | Reglas del firewall permisivas, puertos de red activos | R13, R15 |
| Ataques a servicios web | Externa | Contra los servicios expuestos, como el correo, la VPN o las interfaces web del LIS y el PACS | R13, R19 *(a fondo en la Entrega 02)* |
| Ataques a bases de datos | Externa e interna | Contra las bases del LIS y del PACS, alteración de resultados | R04, R06 *(a fondo en la Entrega 03)* |
| Interceptación en redes inalámbricas | Externa | Escucha del tráfico en un Wi-Fi sin aislar o con clave compartida | R14 *(a fondo en la Entrega 04)* |

## 3.2 Perfiles de atacante

Los siete perfiles que pide la guía, más dos propios del caso:

| Perfil | Motivación | Capacidad | Cómo actuaría contra el HGFO | Riesgos |
|---|---|---|---|---|
| **Usuario interno negligente** | Ninguna: actúa por descuido o por prisa | Tiene acceso legítimo | Comparte su contraseña, deja la sesión abierta, cae en phishing o envía datos por mensajería personal | R08, R09, R11, R22 |
| **Usuario interno malintencionado** | Curiosidad (ver la historia de un conocido), venganza o dinero | Media: ya tiene acceso legítimo | Usa su cuenta, o una compartida, para mirar, copiar o alterar datos | R01, R04, R07, R10 |
| **Atacante externo** | Entrar a la red interna | Media | Aprovecha el Wi-Fi, un puerto libre o una regla mal configurada del firewall | R13, R14, R15 |
| **Ciberdelincuente** (grupos de ransomware) | Dinero: los hospitales pagan porque no pueden detener la atención | Alta: kits de ataque, phishing masivo, compra de accesos | Correo con adjunto malicioso → cifrado de estaciones, servidores y respaldos → extorsión | R02, R03, R06, R09 |
| **Bot automatizado** | Encontrar víctimas fáciles a gran escala | Alta, pero no dirigida | Escanea Internet buscando servicios expuestos o sin parches y prueba contraseñas comunes contra el correo o la VPN | R09, R13 |
| **Competidor desleal** | Ventaja comercial | Baja | Poco aplicable a un hospital público: lo más cercano es un proveedor que busca información interna de compras o abusa de su acceso | R20 |
| **Actor oportunista** | Robar un equipo o usar la red gratis | Baja | Roba una laptop, conecta un equipo a un punto libre o entra al Wi-Fi de invitados | R14, R15, R16, R23 |
| **Hacktivista** *(propio del caso)* | Notoriedad o protesta contra el Estado | Media | Roba y publica datos o deja sin servicio portales del MSP | R09, R19 |
| **Amenaza no humana** *(propia del caso)* | No aplica | No aplica | Corte eléctrico, calor o inundación en el cuarto de equipos | R05, R12, R17, R18 |

## 3.3 Criterios de valoración

**Probabilidad**

| Valor | Nivel | Criterio |
|---|---|---|
| 5 | Muy alta | Ocurre varias veces al año o ya es frecuente en hospitales similares |
| 4 | Alta | Es probable que ocurra en el próximo año |
| 3 | Media | Puede ocurrir en uno a tres años |
| 2 | Baja | Poco probable, aunque ha ocurrido en otras instituciones |
| 1 | Muy baja | Excepcional |

**Impacto**

| Valor | Nivel | Criterio para un hospital |
|---|---|---|
| 5 | Catastrófico | Riesgo para la vida de pacientes, caída de la atención por más de 24 h o fuga masiva de datos de salud |
| 4 | Mayor | Interrupción de un servicio clínico por horas, fuga de datos de varios pacientes o sanción por la LOPDP |
| 3 | Moderado | Retrasos en la atención o reprocesos, sin daño al paciente |
| 2 | Menor | Molestias internas con poca afectación |
| 1 | Insignificante | Sin efecto apreciable |

**Nivel de riesgo** = probabilidad × impacto:

| Nivel | Rango | Qué se hace |
|---|---|---|
| 🔴 **Crítico** | 15–25 | Tratamiento inmediato (0–3 meses), con seguimiento de la gerencia |
| 🟠 **Alto** | 10–14 | Tratamiento a corto plazo (3–6 meses) |
| 🟡 **Medio** | 5–9 | Tratamiento planificado (6–12 meses) y monitoreo |
| 🟢 **Bajo** | 1–4 | Se acepta y se monitorea |

**Tratamientos posibles:** **Mitigar** (aplicar controles), **Transferir** (seguro o contrato), **Aceptar** (asumir el riesgo de forma documentada) o **Evitar** (dejar la actividad que lo causa).

## 3.4 Matriz de riesgos

P = probabilidad · I = impacto · Riesgo residual = valor estimado después de aplicar el control propuesto.

| ID | Activo | Amenaza | Vulnerabilidad | P | I | Riesgo inherente | Tratamiento | Control | Tipo | Riesgo residual |
|---|---|---|---|---|---|---|---|---|---|---|
| R01 | INF-01, APP-01 | Acceso indebido a historias clínicas por personal interno | Cuentas compartidas y sesiones abiertas | 4 | 4 | **16 Crítico** | Mitigar | Cuenta personal, bloqueo de pantalla, revisión de accesos | Prev./Det. | 8 Medio |
| R02 | HW-01, SRV-01 | Ransomware por correo | Admin local, parches atrasados, sin filtro de adjuntos | 4 | 5 | **20 Crítico** | Mitigar | EDR, parches, sin admin local, filtrado y capacitación | Prev. | 8 Medio |
| R03 | INF-13, SRV-03 | Pérdida o cifrado de los respaldos | NAS en la misma red, sin copia externa ni pruebas | 3 | 5 | **15 Crítico** | Mitigar | Regla 3-2-1, copia inmutable, prueba trimestral | Prev./Corr. | 5 Medio |
| R04 | INF-03, APP-02, HW-06 | Alteración de resultados de laboratorio | Interfaz sin validación, usuario genérico | 2 | 5 | **10 Alto** | Mitigar | Validación con usuario propio, registro de cambios | Prev./Det. | 5 Medio |
| R05 | INF-05 | Caída del sistema durante una transfusión | Sin procedimiento manual de contingencia | 3 | 5 | **15 Crítico** | Mitigar | Contingencia en papel, doble verificación, UPS | Prev./Corr. | 6 Medio |
| R06 | HW-04, APP-03, SRV-02, INF-04 | Malware en equipos biomédicos y PACS | SO sin soporte en red plana | 3 | 5 | **15 Crítico** | Mitigar | VLAN biomédica aislada con ACL | Prev. | 8 Medio |
| R07 | INF-06 | Divulgación de datos de víctimas (primera acogida) | Carpetas sin restricción, papel sin custodia | 2 | 5 | **10 Alto** | Mitigar | Carpeta cifrada, archivo bajo llave, confidencialidad | Prev. | 5 Medio |
| R08 | INF-02 | Fuga de datos de pacientes por USB o correo personal | USB habilitado, sin DLP | 3 | 4 | **12 Alto** | Mitigar | Bloqueo USB, correo institucional, DLP básico | Prev. | 8 Medio |
| R09 | AUT-01, AUT-02 | Robo de credenciales por phishing dirigido | Correos públicos en LOTAIP [R], sin MFA | 5 | 4 | **20 Crítico** | Mitigar | MFA, política de contraseñas, simulacros | Prev. | 9 Medio |
| R10 | AUT-03 | Abuso o robo de la cuenta de administrador | Cuenta admin compartida sin registro | 3 | 5 | **15 Crítico** | Mitigar | Cuenta nominal con MFA, registro de uso | Prev./Det. | 5 Medio |
| R11 | APP-09, HW-07 | Suplantación con el token de firma | Token conectado, PIN compartido | 3 | 4 | **12 Alto** | Mitigar | Uso personal del token, capacitación | Prev. | 8 Medio |
| R12 | RED-01 | Caída del enlace de Internet | Cortes eléctricos, respaldo no probado | 4 | 4 | **16 Crítico** | Mitigar | Failover automático probado, SLA | Prev./Corr. | 6 Medio |
| R13 | RED-02 | Intrusión por reglas del firewall mal configuradas | Reglas permisivas, firmware viejo | 3 | 5 | **15 Crítico** | Mitigar | Denegar por defecto, revisión semestral | Prev. | 8 Medio |
| R14 | RED-04 | Intruso entra a la red por el Wi-Fi | Invitados sin aislar, clave compartida | 3 | 4 | **12 Alto** | Mitigar | SSID invitados aislado, WPA2/3-Enterprise | Prev. | 4 Bajo |
| R15 | RED-03, RED-06 | Equipo no autorizado en un punto de red libre | Puertos activos sin port security | 2 | 4 | **8 Medio** | Mitigar | Apagar puertos libres, port security | Prev. | 4 Bajo |
| R16 | FIS-01 | Acceso físico no autorizado al cuarto de equipos | Puerta sin control, uso como bodega | 2 | 5 | **10 Alto** | Mitigar | Cerradura con registro, cámara, uso exclusivo | Prev./Det. | 5 Medio |
| R17 | FIS-02, FIS-03 | Cortes eléctricos y sobrecalentamiento | Baterías vencidas, sin sensor de temperatura | 4 | 4 | **16 Crítico** | Mitigar | Mantenimiento UPS/generador, sensor con alerta | Prev./Det. | 6 Medio |
| R18 | FIS-01 | Inundación por lluvias intensas | Racks a nivel del piso [R: clima] | 2 | 5 | **10 Alto** | Mitigar | Elevar racks, sensor de agua | Prev. | 4 Bajo |
| R19 | NUB-01 | Indisponibilidad de PRAS o Quipux (MSP) | Sin contingencia local; plataforma fuera de control | 3 | 4 | **12 Alto** | Aceptar y mitigar impacto | Formularios en papel, escalamiento al MSP | Corr. | 6 Medio |
| R20 | NUB-03, HW-05 | Acceso remoto sin control de proveedores | Acceso remoto siempre activo, sin cláusulas | 3 | 4 | **12 Alto** | Mitigar y transferir | VPN bajo solicitud, cláusulas en contrato | Prev./Det. | 4 Bajo |
| R21 | PER-02 | Incidente sin respuesta de noche o en vacaciones | Solo 2 técnicos [R], sin procedimientos | 4 | 4 | **16 Crítico** | Mitigar | Procedimientos, guardia, apoyo zonal, alertas | Prev./Corr. | 9 Medio |
| R22 | PER-01 | Ingeniería social y errores humanos | Sin programa de capacitación | 5 | 3 | **15 Crítico** | Mitigar | Inducción, capacitación anual, canal de reporte | Prev./Det. | 6 Medio |
| R23 | HW-02, HW-08 | Robo o pérdida de laptops y móviles | Discos sin cifrar, datos en mensajería | 3 | 4 | **12 Alto** | Mitigar y transferir | Cifrado y PIN; póliza de equipo electrónico [R] | Prev. | 4 Bajo |

**Distribución del riesgo inherente:** Crítico: **12** · Alto: **10** · Medio: **1** · Bajo: **0**
**Distribución del riesgo residual:** Crítico: **0** · Alto: **0** · Medio: **18** · Bajo: **5**

![Mapa de calor](diagramas/mapa-calor-riesgos.svg)

## 3.5 Priorización

Orden por nivel de riesgo inherente. Con el mismo valor, va primero el de mayor impacto.

| Prioridad | ID | Riesgo | Nivel | Tipo de control |
|---|---|---|---|---|
| 1 | R02 | Ransomware por correo | 20 Crítico | Prev. |
| 2 | R09 | Robo de credenciales por phishing dirigido | 20 Crítico | Prev. |
| 3 | R01 | Acceso indebido a historias clínicas por personal interno | 16 Crítico | Prev./Det. |
| 4 | R12 | Caída del enlace de Internet | 16 Crítico | Prev./Corr. |
| 5 | R17 | Cortes eléctricos y sobrecalentamiento | 16 Crítico | Prev./Det. |
| 6 | R21 | Incidente sin respuesta de noche o en vacaciones | 16 Crítico | Prev./Corr. |
| 7 | R03 | Pérdida o cifrado de los respaldos | 15 Crítico | Prev./Corr. |
| 8 | R05 | Caída del sistema durante una transfusión | 15 Crítico | Prev./Corr. |
| 9 | R06 | Malware en equipos biomédicos y PACS | 15 Crítico | Prev. |
| 10 | R10 | Abuso o robo de la cuenta de administrador | 15 Crítico | Prev./Det. |
| 11 | R13 | Intrusión por reglas del firewall mal configuradas | 15 Crítico | Prev. |
| 12 | R22 | Ingeniería social y errores humanos | 15 Crítico | Prev./Det. |
| 13 | R08 | Fuga de datos de pacientes por USB o correo personal | 12 Alto | Prev. |
| 14 | R11 | Suplantación con el token de firma | 12 Alto | Prev. |
| 15 | R14 | Intruso entra a la red por el Wi-Fi | 12 Alto | Prev. |
| 16 | R19 | Indisponibilidad de PRAS o Quipux (MSP) | 12 Alto | Corr. |
| 17 | R20 | Acceso remoto sin control de proveedores | 12 Alto | Prev./Det. |
| 18 | R23 | Robo o pérdida de laptops y móviles | 12 Alto | Prev. |
| 19 | R04 | Alteración de resultados de laboratorio | 10 Alto | Prev./Det. |
| 20 | R07 | Divulgación de datos de víctimas (primera acogida) | 10 Alto | Prev. |
| 21 | R16 | Acceso físico no autorizado al cuarto de equipos | 10 Alto | Prev./Det. |
| 22 | R18 | Inundación por lluvias intensas | 10 Alto | Prev. |
| 23 | R15 | Equipo no autorizado en un punto de red libre | 8 Medio | Prev. |

### Justificación de los primeros riesgos

1. **R02 Ransomware y R09 Phishing (20, Crítico).** El sector salud es uno de los blancos favoritos del ransomware porque no puede parar la atención y tiende a pagar. Además, el directorio LOTAIP publica los correos de los 326 servidores **[R]**, lo que facilita el phishing dirigido, que suele ser la puerta de entrada del ransomware. Sin MFA, una sola contraseña robada basta.
2. **R01 Acceso indebido a historias clínicas (16, Crítico).** Es la amenaza interna más común en hospitales y afecta datos de categoría especial según la LOPDP. Con cuentas compartidas, además, no se puede saber quién accedió.
3. **R12 Caída de Internet y R17 Energía y clima (16, Crítico).** Como PRAS, Quipux y el agendamiento están en la nube del MSP, sin enlace no hay atención digital. En la Amazonía los cortes eléctricos, el calor y la humedad son condiciones habituales.
4. **R21 Equipo TIC de 2 personas (16, Crítico).** Este dato es real **[R]** y agrava todos los demás riesgos: no hay quién detecte ni responda un incidente de madrugada.
5. **R03, R05, R06, R10, R13 (15, Crítico).** Tienen impacto catastrófico, porque comprometen la recuperación, la vida del paciente o el control total de la red, aunque su probabilidad es media.
6. **R22 Ingeniería social y errores humanos (15, Crítico).** Su impacto es moderado, pero ocurre casi a diario cuando no hay capacitación.

### Conclusión

Sin controles hay **12 riesgos críticos**. Con los controles propuestos ninguno queda en nivel Crítico ni Alto: 18 bajan a Medio y 5 a Bajo. Los residuales más altos son R09 y R21 (9), y después R19 y R22 (6). Estos riesgos dependen sobre todo de las personas y de terceros, por lo que necesitan monitoreo continuo. La inversión más rentable es la que reduce varios riesgos a la vez:

- **MFA y capacitación** reducen R01, R09, R10, R11 y R22.
- **Segmentación en VLAN con firewall bien configurado** reduce R06, R13, R14 y R15.
- **Respaldos 3-2-1 probados** reducen R02, R03 y R19.
- **Fortalecer el equipo TIC** con procedimientos, guardia y apoyo zonal reduce R21 y, con ello, mejora la respuesta en todos los demás.
