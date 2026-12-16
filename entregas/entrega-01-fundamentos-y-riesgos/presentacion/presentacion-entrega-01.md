---
marp: true
theme: default
paginate: true
size: 16:9
title: Entrega 01 – Hospital General Francisco de Orellana
style: |
  section { font-family: "Segoe UI", Arial, sans-serif; font-size: 25px; padding: 50px 60px; }
  h1 { color: #1f4e79; font-size: 42px; }
  h2 { color: #1f4e79; font-size: 34px; border-bottom: 3px solid #1f4e79; padding-bottom: 6px; }
  table { font-size: 19px; }
  th { background: #1f4e79; color: #fff; }
  .small { font-size: 17px; color: #555; }
  .big { font-size: 64px; font-weight: bold; color: #c0392b; }
  section.portada { background: #1f4e79; color: #fff; }
  section.portada h1, section.portada h2 { color: #fff; border: none; }
  img[alt~="centro"] { display: block; margin: 0 auto; }
---

<!-- _class: portada -->
<!-- _paginate: false -->

# Esquema integral de seguridad informática

## Entrega 01: Fundamentos, entorno organizacional y gestión de riesgos

**Caso de estudio:** Hospital General Francisco de Orellana (MSP)

Dina Tanguila · Seguridad Informática (UEA-L-UFPTI-015)
Universidad Estatal Amazónica · Diciembre 2026

---

## Agenda

1. El caso: Hospital General Francisco de Orellana
2. Método y consideraciones éticas
3. Inventario y clasificación de activos
4. Diagrama del entorno tecnológico
5. Fundamentos y estándares
6. Amenazas y perfiles de atacante
7. Matriz de riesgos y priorización
8. Conclusiones

---

## El caso: Hospital General Francisco de Orellana

| | |
|---|---|
| **Ubicación** | El Coca, provincia de Orellana (Amazonía) |
| **Atención** | 24 horas, 209 653 beneficiarios |
| **Capacidad** | 59 camas, 18 de emergencia, 14 consultorios, 2 quirófanos |
| **Apoyo** | Laboratorio y medicina transfusional 24 h, tomografía, rayos X, mamografía |
| **Personal** | 326 servidores |
| **Equipo TIC** | **Solo 2 personas** |

<p class="small">Fuente: MSP (2026) y LOTAIP, numeral 2 (octubre 2026). Datos reales.</p>

---

## Método: solo información pública

- **Fuentes:** página del hospital, portal de transparencia del MSP y Portal Nacional de Transparencia
- La página pública consulta un servicio que entrega **CSV por numeral de la LOTAIP**: repetimos esa consulta con un script en Python
- Datos del personal procesados **de forma agregada**, sin nombres
- **Sin escaneos ni pruebas** sobre sistemas reales

| Marca | Significado |
|---|---|
| **[R]** | Real: consta en fuentes públicas |
| **[I]** | Inferido: plataformas obligatorias del MSP |
| **[P]** | Proyectado: **ficticio**, para completar el caso |

---

## Lo que revelan los datos públicos

**Numeral 2 – Directorio:** 326 servidores, dominio `hfo.gob.ec`, **2 personas en TIC**

**Numeral 8 – Contratación pública 2026:**

- Equipos médicos para emergencia, quirófano y neonatología
- Póliza de seguro de **equipo electrónico**
- Mantenimiento de climatización y ventilación
- Rastreo satelital de la flota

> Las compras públicas son un inventario indirecto de los activos.

---

## Inventario: 52 activos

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

<p class="small">Criticidad = C + I + D (cada una de 1 a 3). Alta 8–9 · Media 6–7 · Baja 3–5. Origen: 19 R · 12 I · 21 P.</p>

---

## Los activos más críticos (9 de 9)

- **Datos de salud:** historias clínicas, resultados de laboratorio, medicina transfusional
- **Respaldos** de los sistemas locales
- **Sistemas:** PRAS (MSP), sistema de laboratorio, servidores de dominio y de aplicaciones
- **Equipos biomédicos conectados:** tomógrafo, rayos X, analizadores
- **Red:** firewall perimetral, cuentas de administrador
- **Plataformas del MSP** y **cuarto de equipos**
- **Equipo TIC** (2 personas)

> Los datos de salud son **categoría especial** según la LOPDP (2021).

---

## Diagrama del entorno tecnológico

![centro h:560](../evidencias/diagramas/entorno-tecnologico.svg)

---

## Conceptos de seguridad aplicados al hospital

| Concepto | En el HGFO |
|---|---|
| **Confidencialidad** | Solo quien atiende al paciente ve su historia clínica |
| **Integridad** | Un grupo sanguíneo mal registrado causa una transfusión equivocada |
| **Disponibilidad** | Sin PRAS o sin Internet, emergencia no puede registrar atenciones |
| **Autenticación** | Una cuenta por persona: nada de "emergencia1" |
| **Autorización** | Admisiones registra pacientes, pero no ve resultados |
| **Trazabilidad** | Saber quién validó o modificó cada resultado |
| **No repudio** | Firma electrónica en recetas y certificados |
| **Continuidad** | Formularios en papel cuando cae el sistema |

---

## Estándares y normativa

| Marco | Uso en el caso |
|---|---|
| **ISO/IEC 27001:2022** | SGSI: gestión del riesgo y 93 controles en su Anexo A |
| **ISO/IEC 27002:2022** | Guía de cada control (código en la tabla de controles) |
| **NIST CSF 2.0** | 6 funciones: Gobernar, Identificar, Proteger, Detectar, Responder, Recuperar |
| **EGSI v3** | Obligatorio para entidades públicas del Ecuador |
| **LOPDP** | Datos de salud = categoría especial |
| **LOTAIP** | Obliga a publicar datos… que también sirven a un atacante |

---

## Tabla activo–amenaza–control (extracto de 23 filas)

| Activo | Amenaza | Vulnerabilidad | Control | ISO 27002 | NIST |
|---|---|---|---|---|---|
| Estaciones y servidor | Ransomware | Admin local, sin parches | EDR, parches, capacitación | 8.7, 8.8 | PR.PS |
| Credenciales | Phishing dirigido | Correos públicos **[R]**, sin MFA | MFA, simulacros | 8.5, 6.3 | PR.AA |
| Respaldos | Cifrado de copias | NAS en la misma red | Regla 3-2-1, copia inmutable | 8.13 | RC.RP |
| Equipos biomédicos | Malware | SO sin soporte, red plana | VLAN biomédica aislada | 8.22 | PR.IR |
| Equipo TIC | Incidente nocturno | 2 personas **[R]** | Procedimientos, guardia | 5.24 | RS.MA |

<p class="small">Vulnerabilidades supuestas para el caso de estudio, no hallazgos sobre el hospital real.</p>

---

## Perfiles de atacante

| Perfil | Motivación | Cómo actuaría |
|---|---|---|
| **Grupo de ransomware** | Dinero | Phishing → cifrado de equipos y respaldos → extorsión |
| **Empleado curioso o descontento** | Curiosidad, venganza | Usa su acceso para mirar o copiar historias |
| **Oportunista o visitante** | Robo, red gratis | Roba una laptop o entra al Wi-Fi |
| **Proveedor comprometido** | Es la vía de entrada | Acceso remoto a equipos biomédicos |
| **Hacktivista** | Notoriedad | Publica datos o tumba servicios |
| **Amenaza no humana** | No aplica | Cortes eléctricos, calor, inundación |

---

## Mapa de calor: 23 riesgos

![centro h:520](../evidencias/diagramas/mapa-calor-riesgos.svg)

---

## Antes y después de los controles

<div style="display:flex; gap:60px; align-items:center;">
<div>

| Nivel | Inherente | Residual |
|---|---|---|
| 🔴 Crítico | **12** | 0 |
| 🟠 Alto | 10 | 0 |
| 🟡 Medio | 1 | 18 |
| 🟢 Bajo | 0 | 5 |

</div>
<div>

**Prioridades:**

1. R02 Ransomware (20)
2. R09 Phishing dirigido (20)
3. R01 Acceso indebido a historias (16)
4. R12 Caída de Internet (16)
5. R17 Energía y clima (16)
6. R21 Equipo TIC de 2 personas (16)

</div>
</div>

---

## Conclusiones

1. **Los datos de salud son el activo más valioso**: el 54 % de los activos tiene criticidad alta.
2. **El hospital depende de plataformas del MSP** que no controla: debe proteger sus cuentas y sus equipos.
3. **Ransomware y phishing** son los riesgos mayores, y la publicación obligatoria de correos facilita el phishing.
4. **Pocas medidas reducen muchos riesgos:** MFA, capacitación, segmentación de la red y respaldos probados.
5. **Dos personas de TIC** para un hospital de 24 h es la debilidad que agrava todas las demás.

---

<!-- _class: portada -->
<!-- _paginate: false -->

# Gracias

**Próxima entrega:** seguridad del sistema web (OWASP) con un laboratorio controlado

<p class="small" style="color:#dde">Informe completo y evidencias en el repositorio: entregas/entrega-01-fundamentos-y-riesgos/</p>
