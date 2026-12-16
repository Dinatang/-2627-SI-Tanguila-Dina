# Levantamiento de información pública: Hospital General Francisco de Orellana

**Organización del caso de estudio:** Hospital General Francisco de Orellana (HGFO), Ministerio de Salud Pública (MSP) del Ecuador.
**Fecha del levantamiento:** diciembre de 2026, con datos LOTAIP de octubre de 2026.

> **Alcance ético.** Se usó solo información pública: la página del hospital, el portal de transparencia (LOTAIP) y los procesos de contratación pública. **No se escaneó, probó ni accedió** a redes, servidores ni sistemas del hospital ni de otras entidades. Lo que no se pudo conocer con fuentes públicas está **proyectado (ficticio)** y marcado como tal.

## 1. Fuentes y método

| Fuente | Qué aporta | Cómo se obtuvo |
|---|---|---|
| [Página del hospital en salud.gob.ec](https://www.salud.gob.ec/hospital-general-francisco-de-orellana/) | Ubicación, cartera de servicios, camas, beneficiarios | Lectura de la página |
| [Transparencia MSP](https://www.salud.gob.ec/transparencia/) | Índice mensual LOTAIP (Art. 19) | Lectura de la página. Sus enlaces redirigen al Portal Nacional de Transparencia |
| [Portal Nacional de Transparencia, entidad 31 (MSP)](https://transparencia.dpe.gob.ec/entidades/31) | Conjuntos de datos CSV por numeral | Con el script [scripts/levantamiento_lotaip.py](scripts/levantamiento_lotaip.py) |

**Cómo se consume el portal.** El Portal Nacional de Transparencia (Defensoría del Pueblo) es una aplicación web que pide los datos a una API REST pública. Al elegir mes y año, la página llama a:

```
GET https://transparencia.dpe.gob.ec/backend/v1/transparency/transparency/active/public?month=10&year=2026&establishment_id=31
```

La respuesta es un JSON con un elemento por numeral del Art. 19 de la LOTAIP. Cada numeral trae tres CSV separados por `;`: *conjunto de datos*, *metadatos* y *diccionario*. El script usa solo esa llamada pública, espera 1 segundo entre peticiones y guarda los CSV originales en `datos-lotaip/raw/`, carpeta que no se sube a Git porque contiene nombres de personas. Al repositorio solo va el [resumen agregado](datos-lotaip/resumen-hgfo-2026-10.md).

> El MSP publica sus datos a nivel ministerio, no por hospital. Por eso los datos del HGFO se obtienen **filtrando** los CSV por la unidad "Hospital Francisco de Orellana".

## 2. Datos reales obtenidos

### 2.1 Identificación y capacidad (página del hospital)

| Campo | Valor |
|---|---|
| Ubicación | Provincia de Orellana, cantón Orellana, parroquia Puerto Francisco de Orellana (El Coca) |
| Entidad | Ministerio de Salud Pública (RUC 1760001120001) |
| Horario | 24 horas |
| Beneficiarios | 155 453 directos, 54 200 indirectos (209 653 en total) |
| Emergencia | 18 camas de observación |
| Consulta externa | 14 consultorios: cirugía general y vascular, dermatología, estomatología, urología, traumatología, gineco-obstetricia, medicina interna, neurocirugía, oftalmología, pediatría, psicología, psiquiatría, preanestesia, nutrición, audiometría |
| Hospitalización | 59 camas censables (medicina interna 11, cirugía 10, gineco-obstetricia 22, pediatría 12, otras 5). *La página dice 59, pero los subtotales suman 55.* |
| Apoyo diagnóstico | Laboratorio clínico 24 h, medicina transfusional 24 h, imagenología (rayos X, ecografía, tomografía, mamografía, eco-doppler) |
| Apoyo terapéutico | Centro obstétrico (1 sala de partos, 4 camas de recuperación), centro quirúrgico (2 quirófanos), sala de primera acogida |

### 2.2 Personal (LOTAIP numeral 2, octubre 2026)

- **326 servidores** registrados en la unidad "Hospital Francisco de Orellana".
- Los grupos más grandes son enfermería (83 enfermeros/as y 43 auxiliares), 61 médicos generales y unos 40 especialistas, además de laboratorio, imagenología, farmacia, admisiones, administración y choferes.
- **Talento TIC: 2 personas** (1 analista de TIC y 1 asistente de soporte técnico). Es un hallazgo clave para el análisis de riesgos: hay muy poco personal técnico para un hospital de 24 horas.
- Dominio de correo institucional: `hfo.gob.ec`.
- Detalle por puesto: [resumen agregado](datos-lotaip/resumen-hgfo-2026-10.md).

### 2.3 Contratación pública (LOTAIP numeral 8, 2026)

Las compras del hospital muestran activos físicos y tecnológicos:

| Proceso | Activo que revela |
|---|---|
| Equipos médicos para Emergencia (USD 603 740) | Equipamiento biomédico de emergencia |
| Equipamiento biomédico de quirófano, cirugía y traumatología (USD 61 938) | Equipos de quirófano |
| Equipos médicos para Neonatología (USD 129 990) | Equipos de neonatología |
| Pólizas de seguros (incendio, robo, **equipo electrónico**, rotura de maquinaria) | Inventario de equipo electrónico asegurado |
| Mantenimiento de climatización, ventilación y tratamiento de aire | Infraestructura de soporte: climatización de áreas críticas y, en el caso proyectado, del cuarto de equipos |
| Rastreo satelital de la flota vehicular | Servicio de GPS de terceros con datos de ubicación |
| Mantenimiento de unidades móviles y ambulancias | Flota vehicular |

## 3. Sistemas de uso obligatorio en el MSP (información pública general)

Son plataformas del Estado y del MSP que un hospital de la red pública normalmente usa. Se citan por su función y deben confirmarse con fuentes oficiales antes del informe final:

- **PRAS** (Plataforma de Registro de Atención en Salud): registro de atenciones e historia clínica.
- **Quipux**: gestión documental y correspondencia oficial.
- **eSIGEF** y **eSByE**: finanzas, bienes y existencias del sector público.
- **SERCOP / Compras Públicas**: contratación.
- **Firma electrónica** (certificados de entidades acreditadas).
- **Agendamiento de citas** por el **171** (centro de contacto del MSP).

## 4. Información que se proyectará (ficticia)

Las fuentes públicas no muestran la infraestructura técnica interna, y no debemos averiguarla con escaneos. Para completar la Entrega 01 se proyectará y se marcará como **[PROYECTADO]**:

- Topología de la red: VLAN por área (clínica, administrativa, biomédica, invitados), enlace de Internet y respaldo.
- Servidores locales: archivos, impresión, PACS de imagenología, sistema de laboratorio (LIS) y controlador de dominio.
- Cantidad de estaciones de trabajo, impresoras, puntos de acceso Wi-Fi y cámaras.
- Políticas actuales de respaldo, antivirus y gestión de contraseñas.
- Ubicación y condiciones del cuarto de equipos (rack, UPS, climatización).

## 5. Siguientes pasos de la Entrega 01

1. Inventario de activos (reales y proyectados) con valoración de confidencialidad, integridad y disponibilidad.
2. Diagrama general del entorno tecnológico (Draw.io).
3. Tabla activo–amenaza–vulnerabilidad–impacto–control, alineada con ISO/IEC 27001/27002 y NIST CSF.
4. Matriz de riesgos (probabilidad × impacto) y priorización.
