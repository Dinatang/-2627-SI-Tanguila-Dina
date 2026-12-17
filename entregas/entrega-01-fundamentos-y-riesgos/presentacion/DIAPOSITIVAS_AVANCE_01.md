---
marp: true
theme: default
paginate: true
size: 16:9
title: Entrega 01 – Hospital General Francisco de Orellana
header: "Universidad Estatal Amazónica · Seguridad Informática · Entrega 01"
footer: "🟢 público verificado · 🟣 generado · 🟢🟣 mixto · ⚪ juicio del analista"
style: |
  :root { --terra: #a0461f; --ambar: #d9822b; --marron: #3b2a22; --arena: #f6ddbf; --crema: #fdf6ec; --rojo: #b23a1d; }
  section { font-family: "Segoe UI", Arial, sans-serif; font-size: 23px; color: var(--marron); padding: 56px 64px 50px; background: linear-gradient(180deg, #fffaf3 0%, #fdf1e2 100%); }
  header { color: #9a7b66; font-size: 14px; top: 18px; }
  footer { color: #9a7b66; font-size: 13px; }
  section::after { color: var(--terra); font-weight: bold; font-size: 16px; }
  h1 { color: var(--terra); font-family: Georgia, serif; font-size: 42px; margin-bottom: 8px; }
  h2 { color: var(--marron); font-family: Georgia, serif; font-size: 30px; margin: 0 0 16px; padding-left: 14px; border-left: 8px solid var(--ambar); }
  h3 { color: var(--terra); font-size: 22px; margin: 8px 0 4px; }
  strong { color: var(--terra); }
  table { font-size: 18px; border-collapse: collapse; margin: 0 auto; }
  th { background: var(--terra); color: #fff; padding: 6px 10px; }
  td { padding: 5px 10px; border-bottom: 1px solid #e6cdb4; background: #fffdf9; }
  tr:nth-child(even) td { background: var(--crema); }
  blockquote { border: none; color: #8a6a55; font-size: 15px; margin-top: 12px; padding: 0; }
  code { background: var(--arena); color: var(--marron); }
  img:not(.emoji) { display: block; margin: 0 auto; }
  img.emoji { display: inline; height: 1em; vertical-align: -0.12em; margin: 0 1px; }
  table + table { margin-top: 14px; }
  .aviso { background: #fdebd3; border-left: 6px solid var(--ambar); padding: 8px 14px; font-size: 17px; margin-top: 10px; }
  section.portada { background: linear-gradient(135deg, #6e2a12 0%, #a0461f 55%, #d9822b 100%); color: #fff; justify-content: center; }
  section.portada .logo { background: #fff; border-radius: 10px; padding: 6px 14px; display: inline-block; margin-bottom: 26px; }
  section.portada .logo img { height: 62px; margin: 0; }
  section.portada h1 { color: #fff; font-size: 42px; }
  section.portada h2 { color: #ffe2bf; border: none; padding: 0; font-size: 26px; }
  section.portada strong { color: #ffe2bf; }
  section.portada p { font-size: 21px; }
  section.portada header, section.portada footer { display: none; }
  section.cifras td:first-child { font-size: 38px; font-weight: bold; color: var(--rojo); text-align: center; width: 150px; }
  section.denso table { font-size: 16px; }
  section.denso td, section.denso th { padding: 3px 8px; }
---

<!-- _class: portada -->
<!-- _paginate: false -->

<div class="logo">

![UEA](../documento/plantilla/uea-encabezado.jpg)

</div>

# Fundamentos, entorno organizacional y gestión de riesgos

## Entrega 01 · Guía de Práctica 1, Secciones 1, 2 y 3

**Caso de estudio:** Hospital General Francisco de Orellana (HGFO), Ministerio de Salud Pública

**Estudiante:** Dina Tanguila · Séptimo semestre · Ingeniería en Telecomunicaciones e Informática
**Docente:** Ing. Edwin Gustavo Fernández Sánchez, Mgs.
Seguridad Informática · Universidad Estatal Amazónica · Diciembre 2026

<!--
Presentarse y decir que es la primera de cuatro entregas: Secciones 1, 2 y 3. Es una práctica documental: no se hicieron pruebas sobre sistemas.
-->

---

## 1 · Contexto: un hospital público de 24 horas en El Coca

| Elemento | Dato | Origen |
|---|---|:-:|
| **Actividad** | Atención hospitalaria pública, 24 horas | 🟢 |
| **Usuarios** | 326 servidores · 209 653 beneficiarios | 🟢 |
| **Áreas** | Emergencia, hospitalización, consulta externa, quirófanos, laboratorio, imagenología, administración | 🟢 |
| **Sistemas** | PRAS, Quipux, eSIGEF, Compras Públicas, agendamiento 171 | 🟢🟣 |
| **Red interna, LIS, PACS, respaldos** | Configuración supuesta para el análisis | 🟣 |
| **Valoración CID, probabilidad e impacto** | Criterio de la analista | ⚪ |

<div class="aviso">

**Aviso de datos.** Caso real con información pública (página del MSP y portal LOTAIP, octubre 2026). Todo lo interno es **generado** y verosímil. Sin nombres de personas, contraseñas, IP ni configuraciones reales.

</div>

<!--
Explicar la convención de etiquetas: verde es público y citable, morado es generado, mixto cuando la existencia es pública y la configuración es supuesta, blanco es juicio de la analista.
-->

---

<!-- _class: cifras -->

## 2 · Hallazgos del levantamiento de información pública

| | |
|---|---|
| **2 de 326** | Personas de TIC (1 analista y 1 asistente) para un hospital que nunca cierra 🟢 |
| **326** | Correos institucionales publicados en el directorio LOTAIP: material para phishing dirigido 🟢 |
| **5** | Plataformas del MSP y del Estado (PRAS, Quipux, eSIGEF…) que el hospital usa y no controla 🟢🟣 |
| **N.º 1** | El ransomware es la principal amenaza del sector salud (ENISA, 2023) |

> Contexto amazónico 🟢: calor, humedad y lluvias intensas; su efecto sobre el cuarto de equipos es un supuesto 🟣.

<!--
Estos cuatro hallazgos explican por qué los riesgos más altos son ransomware, phishing y la falta de personal TIC.
-->

---

## 3 · Activos: 52 inventariados, 28 de criticidad alta

| Categoría | Activos | Alta | Media | Baja |
|---|:-:|:-:|:-:|:-:|
| Información (historias clínicas, laboratorio, respaldos) | 13 | 7 | 5 | 1 |
| Servidores y equipos | 11 | 8 | 2 | 1 |
| Aplicaciones (PRAS, LIS, PACS, Quipux) | 10 | 4 | 6 | 0 |
| Red LAN y Wi-Fi | 6 | 2 | 4 | 0 |
| Autenticación · Nube · Físico · Personas | 12 | 7 | 5 | 0 |
| **Total** | **52** | **28** | **22** | **2** |

> Criticidad = C + I + D (cada una de 1 a 3) · Alta 8–9 · Media 6–7 · Baja 3–5 · Se cubren las 9 categorías de la guía. Origen: 19 🟢 · 12 🟢🟣 · 21 🟣. Detalle en `evidencias/inventario-activos.md`.

<!--
Los activos con 9 puntos son los datos de salud, los respaldos, PRAS, el LIS, los servidores, el firewall, las cuentas privilegiadas y el equipo TIC.
-->

---

## 4 · Arquitectura: entorno tecnológico segmentado en seis VLAN

![h:430](../evidencias/diagramas/entorno-tecnologico.svg)

> 🟣 **Modelo académico, no representa la red real del hospital.** Se dibujan la LAN, el Wi-Fi, los servidores, las bases de datos, las aplicaciones web y la salida a Internet. Editable en `evidencias/diagramas/entorno-tecnologico.drawio`.

<!--
Recorrer de arriba hacia abajo: plataformas del MSP, dos enlaces a Internet, firewall, servidores y las seis VLAN. Destacar la VLAN biomédica aislada y la de invitados.
-->

---

<!-- _class: denso -->

## 5 · Estándares: cada amenaza tiene un control ISO 27002 y una función NIST

| Activo | Amenaza | Control propuesto | ISO/IEC 27002:2022 | NIST CSF 2.0 |
|---|---|---|:-:|:-:|
| Estaciones y servidores | Ransomware | EDR, parches, sin administrador local | 8.7 · 8.8 | PR.PS |
| Credenciales | Phishing dirigido | MFA y simulacros | 8.5 · 6.3 | PR.AA |
| Historias clínicas | Acceso indebido interno | Cuenta personal, revisión de accesos | 5.15 · 8.5 | PR.AA |
| Respaldos | Cifrado o falla | Regla 3-2-1 con copia fuera de línea | 8.13 | RC.RP |
| Equipos biomédicos | Malware | VLAN biomédica aislada | 8.22 | PR.IR |
| Equipo TIC | Incidente nocturno | Procedimientos y guardia | 5.24 | RS.MA |

**Marco:** ISO/IEC 27001:2022 (SGSI y gestión del riesgo) · ISO/IEC 27002:2022 (controles) · NIST CSF 2.0 (6 funciones) · Normativa nacional: EGSI v3, LOPDP (datos de salud = categoría especial) y LOTAIP.

> Extracto de 23 filas; tabla completa en `evidencias/tabla-activo-amenaza-control.md`. Funciones NIST más débiles en el caso: Detectar y Recuperar.

<!--
Explicar una fila completa, la de credenciales: activo, amenaza, control, su código ISO y su función NIST.
-->

---

## 6 · Matriz de riesgos: 23 riesgos, 12 críticos sin controles

![h:370](../evidencias/diagramas/mapa-calor-riesgos.svg)

> Nivel = probabilidad (1–5) × impacto (1–5) ⚪ · 🔴 Crítico 15–25 · 🟠 Alto 10–14 · 🟡 Medio 5–9 · 🟢 Bajo 1–4. Inherente: 12 críticos · 10 altos · 1 medio. Matriz con activo, amenaza, vulnerabilidad, P, I, nivel y tratamiento en `evidencias/matriz-riesgos.md`.

<!--
Izquierda: riesgo inherente, doce en rojo, con R02 y R09 arriba con 20 puntos. Derecha: el residual, todo en amarillo o verde.
-->

---

## 7 · Riesgo prioritario R02: ransomware por correo (20, Crítico)

| Elemento | Valor y justificación |
|---|---|
| **Activos** | Estaciones de trabajo y servidor de dominio y archivos (HW-01, SRV-01) |
| **Vulnerabilidad** | Usuarios con administrador local, parches atrasados, sin filtro de adjuntos 🟣 |
| **Probabilidad 4** ⚪ | El ransomware es la principal amenaza del sector salud (ENISA, 2023) y los correos del personal son públicos 🟢 |
| **Impacto 5** ⚪ | Paraliza emergencia, laboratorio e imagenología: riesgo para la vida y fuga de datos de salud |
| **Tratamiento** | **Mitigar** (preventivo), plazo inmediato |

### Por qué va primero

Tiene el nivel más alto (20), el impacto máximo y se encadena con R09 (phishing, la puerta de entrada) y con R03 (respaldos cifrados, sin recuperación).

<!--
Este es el riesgo que se explica a fondo en el video. R02 y R09 empatan en 20; R02 va primero porque su impacto es 5.
-->

---

## 8 · Plan de tratamiento: de 12 riesgos críticos a ninguno

| Horizonte | Acciones para R02 y los riesgos que encadena |
|---|---|
| **0–30 días** | Quitar el administrador local · parches críticos · filtrado de adjuntos · copia fuera de línea |
| **1–3 meses** | EDR en estaciones y servidores · MFA (R09) · respaldo 3-2-1 probado (R03) · capacitación |
| **3–6 meses** | Riesgos altos: USB, Wi-Fi, firma electrónica, cuarto de equipos, proveedores |

| Riesgo | Crítico | Alto | Medio | Bajo |
|---|:-:|:-:|:-:|:-:|
| **Inherente** | 12 | 10 | 1 | 0 |
| **Residual** | 0 | 0 | 18 | 5 |

> R02 baja de 20 a 8 (Medio). Residuales más altos: R09 y R21 con 9 puntos; dependen de las personas y requieren monitoreo continuo.

<!--
Los controles que más rinden son los que reducen varios riesgos a la vez: MFA y capacitación, VLAN con firewall, respaldos 3-2-1 y fortalecer el equipo TIC.
-->

---

## 9 · Conclusiones parciales

1. **Activos.** 28 de 52 activos son de criticidad alta; los datos de salud y los respaldos son los más valiosos.
2. **Estándares.** ISO/IEC 27002 y NIST CSF 2.0 asignan un control verificable a cada amenaza; Detectar y Recuperar son las funciones más débiles.
3. **Riesgos.** Ransomware (R02) y phishing (R09) encabezan, igual que en la literatura; con los controles, 12 críticos pasan a 0.
4. **Hallazgo transversal.** Dos personas de TIC para 326 servidores agravan todos los riesgos: ningún control funciona sin quien lo opere.

**Próxima entrega:** seguridad del sistema web (OWASP) en un laboratorio controlado.

> Referencias completas en APA 7 en `documento/INFORME_AVANCE_01.pdf` (ENISA, 2023; ISO, 2022a, 2022b; NIST, 2024; Yeo y Banfield, 2022).

<!--
Una conclusión por objetivo y cerrar con el hallazgo del equipo TIC. Agradecer.
-->
