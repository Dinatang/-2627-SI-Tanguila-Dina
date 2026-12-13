# Guía Paso a Paso: Configuración Base del Proyecto de Seguridad Informática (UEA)

Este documento explica cómo replicar desde cero la **estructura base, metodología incremental y memoria inteligente (`Graphify`)** para desarrollar la **Guía de Prácticas #01** de la asignatura **Seguridad Informática (`UEA-L-UFPTI-015`)** asistido por un agente de IA (como **Google Antigravity**).

> **Importante:** En esta fase inicial **no se resuelven todavía las actividades técnicas**, sino que se deja preparado todo el entorno profesional de trabajo antes de elegir la empresa u organización del caso de estudio.

---

## 1. Requisitos Previos

Antes de empezar, asegúrate de contar con:

1. **Cuenta en GitHub** y **Git** instalado en tu computador (`git --version`).
2. **Google Antigravity** instalado (también adaptable a VS Code / Cursor / Claude Code).
3. **El PDF oficial de la guía** descargado desde el Aula Virtual (Moodle UEA).
4. **Python 3.11+** y, preferiblemente, **`uv`** para instalar la herramienta de memoria `graphify`:
   - **macOS / Linux:**
     ```bash
     curl -LsSf https://astral.sh/uv/install.sh | sh
     ```
   - **Windows (PowerShell):**
     ```powershell
     powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
     ```

---

## 2. Paso 1 — Crear y Clonar tu Repositorio

1. Entra a GitHub y crea un nuevo repositorio siguiendo el formato sugerido:
   - Ejemplo: `2627-SI-Apellido-Nombre`
   - Marca la casilla **Add a README file**.
2. Clónalo en tu computador y ábrelo como espacio de trabajo (*Workspace*) en **Antigravity**:
   ```bash
   git clone https://github.com/<tu-usuario>/2627-SI-Apellido-Nombre.git
   cd 2627-SI-Apellido-Nombre
   ```

---

## 3. Paso 2 — Analizar la Guía PDF sin Ejecutar Aún la Tarea

En el chat de **Antigravity**, **adjunta el archivo PDF de la Guía de Prácticas #01** y envía el siguiente prompt:

### Prompt 1 (Copiar y pegar)
```text
Vamos a crear una carpeta llamada guia/ para guardar el PDF adjunto de cómo realizar la tarea. No quiero que ejecutes las actividades aún; solo quiero que analices toda la guía en detalle y pongas la información del análisis y hoja de ruta en el README.md principal del proyecto.

Deja indicado en el estado del proyecto que aún no he definido la empresa real o ficticia con la que vamos a trabajar.
```

**¿Qué lograrás en este paso?**
- Se creará `guia/Guia_Practicas_01_Seguridad_Informatica.pdf`.
- Tu `README.md` principal tendrá toda la ficha de la asignatura, las restricciones éticas/legales, el checklist de las **9 secciones** y las herramientas recomendadas.

---

## 4. Paso 3 — Crear la Estructura para 4 Entregas Parciales e Incrementales

El proyecto abarca las 4 unidades del semestre. Para no dejar todo para la Semana 16, organizaremos el repositorio en **4 entregas acumulativas**, donde cada etapa incluirá su propio **documento de avance**, **diapositivas**, **guion de video** y **evidencias**.

Envía este segundo prompt en el chat:

### Prompt 2 (Copiar y pegar)
```text
Vamos a generar una estructura de carpetas dentro de entregas/ para hacer 4 entregas en total. Las entregas serán parciales e incrementales (alineadas a los 4 bloques de la guía: 1. Fundamentos y riesgos, 2. Seguridad web, 3. Seguridad en bases de datos, y 4. Redes LAN/Wi-Fi + propuesta final).

En cada entrega necesitaremos:
- documento/ (informe de avance en formato UEA)
- presentacion/ (diapositivas de apoyo para exponer)
- guion-video/ (guion cronometrado para grabar el video)
- evidencias/ (diagramas, matrices, scripts y capturas)

Por ahora no generes el contenido técnico: solo crea la estructura de carpetas (con archivos .gitkeep para Git), pon un README.md en cada etapa definiendo qué secciones de la guía cubriremos allí, y actualiza el README.md principal.
```

---

## 5. Paso 4 — Guardar el Primer Avance en GitHub

Una vez verificadas las carpetas y los `README.md`, pide al agente que suba la estructura inicial (o hazlo por terminal):

### Opción A — Desde el chat del agente
```text
Haz commit y push de los cambios actuales a la rama main.
```

### Opción B — Desde la terminal
```bash
git add README.md guia entregas
git commit -m "docs: agregar guia de practicas y estructura incremental de 4 entregas"
git push origin main
```

---

## 6. Paso 5 — Instalar Memoria Persistente con Graphify

**Graphify** convierte los documentos, PDFs, diagramas y scripts de tu proyecto en un **grafo de conocimiento local (`graphify-out/`)**. Así, cada vez que abras una nueva conversación en Antigravity durante el semestre, el agente recordará la estructura del proyecto, los requisitos de la UEA y lo avanzado en entregas anteriores ahorrando contexto.

### 6.1 Instalar Graphify en tu computador (solo la primera vez)
Ejecuta en tu terminal:
```bash
uv tool install graphifyy
```
*(Si no usas `uv`, puedes usar `pip install graphifyy`).* Verifica que funcione con:
```bash
graphify --help
```

### 6.2 Configurar e inicializar Graphify en tu proyecto
Envía este tercer prompt en el chat de Antigravity:

### Prompt 3 (Copiar y pegar)
```text
Instala e inicializa Graphify como memoria persistente para este proyecto en Antigravity:
1. Ejecuta `graphify antigravity install` para crear las reglas (.agents/rules/graphify.md) y el workflow.
2. Construye el grafo inicial en `graphify-out/` (incluyendo graph.json, GRAPH_REPORT.md, graph.html y la wiki en graphify-out/wiki/).
3. Instala los hooks de Git con `graphify hook install`.
4. Configura un `.gitignore` limpio para excluir la caché temporal local de Graphify (`graphify-out/cache/`, sidecars temporales y archivos de sistema).
```

---

## 7. Resultado Esperado (Estructura Base Completa)

Al finalizar el Paso 5, tu proyecto deberá verse así:

```text
2627-SI-Apellido-Nombre/
├── .agents/
│   ├── rules/
│   │   └── graphify.md                             # Regla activa para consultar siempre la memoria
│   └── workflows/
│       └── graphify.md                             # Flujo /graphify para actualizar el grafo
├── .gitattributes                                  # Merge driver automático para graph.json
├── .gitignore                                      # Ignora cachés locales y archivos temporales
├── README.md                                       # Análisis completo de la guía y mapa general
├── guia/
│   ├── Guia_Practicas_01_Seguridad_Informatica.pdf # Guía oficial UEA
│   └── INSTRUCCIONES_BASE_ESTUDIANTES.md           # Este instructivo
├── entregas/
│   ├── README.md                                   # Explicación de la metodología incremental
│   ├── entrega-01-fundamentos-y-riesgos/           # Secciones 1, 2 y 3
│   │   ├── README.md
│   │   ├── documento/
│   │   ├── presentacion/
│   │   ├── guion-video/
│   │   └── evidencias/
│   ├── entrega-02-seguridad-web/                   # Acumulado + Sección 4 (OWASP / Web)
│   │   ├── README.md
│   │   ├── documento/
│   │   ├── presentacion/
│   │   ├── guion-video/
│   │   └── evidencias/
│   ├── entrega-03-seguridad-bases-datos/           # Acumulado + Sección 5 (SGBD / SQLi)
│   │   ├── README.md
│   │   ├── documento/
│   │   ├── presentacion/
│   │   ├── guion-video/
│   │   └── evidencias/
│   └── entrega-04-redes-y-propuesta-final/         # Acumulado + Secciones 6, 7, 8 y 9 (Cierre)
│       ├── README.md
│       ├── documento/
│       ├── presentacion/
│       ├── guion-video/
│       └── evidencias/
└── graphify-out/                                   # Memoria persistente y grafo del proyecto
    ├── GRAPH_REPORT.md                             # Reporte de nodos y relaciones
    ├── graph.html                                  # Mapa interactivo visual (abrir en navegador)
    ├── graph.json                                  # Base de conocimiento consultable
    └── wiki/
        └── index.md                                # Wiki estructurada por comunidades temáticas
```

*(Opcional)* Haz un segundo `commit` y `push` para respaldar también la memoria de Graphify en tu repositorio:
```bash
git add .
git commit -m "chore: configurar memoria del proyecto con graphify"
git push origin main
```

---

## 8. ¿Cuál es el Siguiente Paso?

Con esta base lista, **cada estudiante o grupo (máximo 3 personas)** debe elegir **su propia organización real o ficticia** (clínica, cooperativa, empresa comercial, institución educativa, entidad pública, PYME tecnológica, etc.) para comenzar a trabajar la **Entrega 01 (`Secciones 1, 2 y 3`)** de manera personalizada.
