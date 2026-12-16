# Anexo H. Sustento científico de los riesgos y controles

Relaciona los riesgos de la [matriz](matriz-riesgos.md) con la evidencia publicada entre 2022 y 2026. Las referencias completas están en la bibliografía del [informe](../documento/informe-avance-entrega-01.md#5-bibliografía).

## Estudios usados

| Estudio | Tipo | Lugar | Hallazgo principal |
|---|---|---|---|
| Rizzoni et al. (2022), *Digital Health* | Simulación de phishing en un hospital de más de 6000 trabajadores | Italia | Con un correo genérico, el 64 % no lo abrió; con uno **personalizado**, solo el 38 % |
| Yeng et al. (2022), *Information* | Simulación de phishing por SMS a personal de salud | Ghana | El **61 %** fue susceptible; la carga de trabajo y las urgencias aumentan el riesgo |
| Yeo y Banfield (2022), *Perspectives in Health Information Management* | Análisis de brechas reportadas en salud, 2015–2020 | EE. UU. | La mayoría de los registros expuestos se debió a **fallas humanas**; el phishing fue la causa que más registros comprometió |
| Ahouanmenou et al. (2022), *Informatics for Health and Social Care* | Revisión sistemática (PRISMA) contrastada con ISO 27001 y NIST | Global | La investigación se concentra en **Proteger**; las políticas y la gestión quedan menos atendidas |
| Herrera Montano et al. (2025), *Int. Journal of Medical Informatics* | Encuesta a 41 profesionales de salud | España | El **97,6 % usa solo contraseña**, el 40 % comparte datos por correo personal o mensajería y el 29,3 % cifra los datos almacenados |
| Emmanuel et al. (2024), *AIMS Journal* | Evaluación de riesgos de un hospital con NIST e ISO 27001 | Nigeria | Método de inventario de activos, amenazas y vulnerabilidades, matriz y tratamiento: el mismo de este trabajo |
| Alfitrah y Leegowo (2026), *Journal of Computer Science* | Evaluación de riesgos con ISO 27001:2022 en hospitales públicos | Indonesia | Riesgos altos en **cuentas compartidas**, políticas, **capacitación** y **respaldos** |
| Kumar et al. (2026), *IRE Journals* | Revisión de 29 fuentes sobre ataques a hospitales, 2016–2021 | Global | La mayoría de los incidentes se deben a **ransomware vía phishing** y a **sistemas antiguos sin parches**; los simulacros de contingencia ayudan |
| Otzoy Garcia y Artiga (2026), informe técnico | Revisión de incidentes en salud, 2022–2026 | América Latina y el Caribe | Prioridades: ransomware, credenciales, phishing, terceros y dispositivos médicos |
| Ávila-Coello (2024), *JESSR* | Revisión sistemática | Ecuador | Brecha entre la normativa de seguridad y su aplicación en el sector público; falta de recursos y capacitación |
| Ortega y Martínez (2024), *Resistances* | Análisis documental y entrevistas | Ecuador | En historias clínicas digitales: mal uso de usuarios y contraseñas, falta de capacitación y pérdida de dispositivos |
| Valdospin Sánchez et al. (2024), *Revista Scientific* | Encuesta a 300 usuarios de un hospital público | Ecuador | Ningún componente de la gestión de privacidad supera el 50 %; la **gestión de accesos** es el factor principal |
| Salazar-Lazo y Ávila-Correa (2024), *593 Digital Publisher* | Análisis documental | Ecuador | Aplicar estándares como ISO 27001 en los sistemas sanitarios permite cumplir la LOPDP |

## Relación con los riesgos

| Riesgo | Nivel | Qué afirma el trabajo | Evidencia |
|---|---|---|---|
| R02 Ransomware | 20 Crítico | Es la amenaza principal para hospitales | ENISA (2023); Kumar et al. (2026); Otzoy Garcia y Artiga (2026) |
| R09 Phishing dirigido | 20 Crítico | Los correos públicos permiten personalizar el ataque, y eso lo hace más efectivo | Rizzoni et al. (2022); Yeng et al. (2022); Yeo y Banfield (2022) |
| R01 Acceso indebido a historias | 16 Crítico | Las cuentas compartidas y la falta de control de accesos son frecuentes | Ortega y Martínez (2024); Valdospin Sánchez et al. (2024); Alfitrah y Leegowo (2026) |
| R03 Respaldos | 15 Crítico | Los respaldos son un punto débil habitual en hospitales públicos | Alfitrah y Leegowo (2026) |
| R05 / R19 Contingencia | 15 / 12 | La caída de los sistemas pone en riesgo al paciente; los simulacros ayudan | Kumar et al. (2026) |
| R06 Equipos biomédicos | 15 Crítico | Los sistemas antiguos sin parches explican muchos incidentes | Kumar et al. (2026); Otzoy Garcia y Artiga (2026) |
| R08 Fuga por USB o mensajería | 12 Alto | El personal comparte datos por canales personales | Herrera Montano et al. (2025) |
| R10 Cuentas privilegiadas | 15 Crítico | La autenticación solo con contraseña es la norma | Herrera Montano et al. (2025) |
| R21 Equipo TIC insuficiente | 16 Crítico | Faltan recursos y capacitación en el sector público ecuatoriano | Ávila-Coello (2024) |
| R22 Errores humanos | 15 Crítico | El factor humano causa la mayoría de las brechas | Yeo y Banfield (2022); Verizon (2024) |
| R23 Pérdida de equipos | 12 Alto | La pérdida de dispositivos es un problema reportado en Ecuador | Ortega y Martínez (2024) |

## Relación con los controles propuestos

| Control | Evidencia |
|---|---|
| **MFA** en lugar de solo contraseña | Herrera Montano et al. (2025): el 97,6 % usa solo contraseña |
| **Simulacros periódicos de phishing** con retroalimentación, mejor que una charla anual | Kumar et al. (2026); Rizzoni et al. (2022) |
| **Controles adicionales en emergencia**, donde la carga de trabajo distrae | Yeng et al. (2022) |
| **SGSI con ISO 27001:2022** y matriz de riesgos | Alfitrah y Leegowo (2026); Emmanuel et al. (2024); Salazar-Lazo y Ávila-Correa (2024) |
| **Reforzar políticas y gestión**, no solo la tecnología | Ahouanmenou et al. (2022); Ávila-Coello (2024) |

## Limitaciones de la evidencia

- Varios estudios son de **un solo hospital** o tienen **muestras pequeñas**, como las 41 personas de Herrera Montano et al. (2025).
- Kumar et al. (2026) y Otzoy Garcia y Artiga (2026) son revisiones narrativas o informes técnicos, no estudios revisados por pares con datos propios. Sirven como contexto, no como prueba principal.
- Hay pocos estudios sobre **hospitales públicos ecuatorianos**. Los cuatro encontrados se centran en privacidad y normativa, no en ataques técnicos.
