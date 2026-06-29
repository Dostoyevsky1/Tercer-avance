# CAPÍTULO 4: AUTOMATIZACIÓN DE PROCESOS DE SOFTWARE (Entrega 03 del Proyecto Final)

---

## 4.1 Caso a Automatizar

Este capítulo aborda la implementación de un flujo automatizado de DevOps y GitOps para una aplicación web frontend utilizando el ecosistema de herramientas de **GitHub**. La solución integra los siguientes tres pilares fundamentales:
1.  **Automatización de Issues en un Tablero Kanban**: Sincronización automática del estado del desarrollo con la gestión de tareas, moviendo ítems y cerrando incidentes sin intervención manual.
2.  **Integración Continua (CI)**: Verificación estática y dinámica de la calidad del código mediante pruebas y herramientas de *linting* automáticas ejecutadas en contenedores efímeros.
3.  **Despliegue Continuo (CD)**: Entrega automatizada de la aplicación compilada directamente en un entorno de producción accesible a través del servicio de **GitHub Pages**.

---

### 4.1.1 Objetivo

El objetivo principal es establecer una canalización (pipeline) automatizada y robusta que optimice el ciclo de vida del desarrollo de software (SDLC) para un equipo de ingeniería de frontend, mitigando errores humanos y acelerando la entrega de valor.

De forma específica, se busca:
*   **Reducir la latencia de entrega**: Eliminar las tareas manuales de despliegue a servidores de producción, haciendo que cada cambio aprobado en la rama principal (`main`) esté disponible públicamente de inmediato.
*   **Asegurar la calidad del código**: Prevenir la introducción de fallas de sintaxis, violaciones de estándares de estilo o errores lógicos mediante un linter y pruebas automatizadas previas a cualquier fusión.
*   **Garantizar la visibilidad en tiempo real**: Proveer un tablero Kanban sincronizado con la actividad real del código en el repositorio, permitiendo a los interesados (*stakeholders*) conocer el estado exacto del proyecto.

---

### 4.1.2 Estructura del Repositorio

Para soportar las automatizaciones de manera limpia, el repositorio se organiza siguiendo una arquitectura modular estándar para proyectos de frontend interactivo:

```text
/ (Raíz del Repositorio)
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Canalización de Integración Continua (Linter + Tests)
│       └── cd.yml                 # Canalización de Despliegue Continuo a GitHub Pages
├── src/
│   ├── index.html                 # Estructura del portal y simulador DevOps
│   ├── styles.css                 # Diseño visual (CSS premium con variables y Glassmorphism)
│   └── app.js                     # Controlador interactivo de la UI y del simulador
├── .eslintrc.json                 # Reglas del Linter para la calidad del código JS
├── test.js                        # Script automatizado de pruebas unitarias personalizadas
├── package.json                   # Gestión de dependencias y scripts ejecutables de NPM
└── README.md                      # Documentación para la instalación y uso del proyecto
```

**Descripción de componentes clave:**
*   **`.github/workflows/`**: Directorio estándar de GitHub que hospeda los scripts declarativos YAML que GitHub Actions interpreta para arrancar los runners virtuales y ejecutar las tareas.
*   **`src/`**: Aloja el código de producción que se compilará y desplegará en la nube.
*   **`test.js`**: Suite de pruebas independiente que valida que los archivos estén completos y que el código de producción respete la estructura técnica antes de enviarlo a producción.

---

### 4.1.3 Gestión de Cambios en Programas y/o Módulos

La gestión de cambios se rige bajo una variante del flujo de trabajo **GitHub Flow**, adaptado para integrarse nativamente con tableros Kanban automatizados de **GitHub Projects (v2)**.

#### Flujo de Desarrollo e Integración (Git-Flow Simplificado):
1.  **Creación de Issue**: Se reporta una tarea o error en GitHub. De forma automatizada, esto genera una tarjeta en la columna **"Por Hacer (To Do)"** en el Kanban del proyecto.
2.  **Rama de Característica (Feature Branch)**: El desarrollador crea una rama local a partir de `develop` o `main` nombrada `feature/DEV-XXX-descripcion` o `bugfix/DEV-XXX-descripcion`.
3.  **Apertura del Pull Request (PR)**: Una vez listo el código, se abre un PR solicitando la fusión de la rama de trabajo hacia `main`. 
    *   **Acción Kanban**: GitHub Projects detecta el PR activo y mueve automáticamente la tarjeta de la columna *To Do* a la columna **"En Progreso (In Progress)"**.
    *   **Disparador CI**: Al crearse el PR, GitHub Actions ejecuta inmediatamente el script de **Integración Continua (CI)**. Si las pruebas fallan, se bloquea visualmente el botón de "Merge" del PR para evitar dañar la rama estable.
4.  **Cierre Automático y Fusión**: En la descripción del PR, el desarrollador vincula el issue utilizando palabras clave reservadas, por ejemplo:
    ```text
    Resuelve el problema de estilos en el footer.
    Closes #DEV-106
    ```
    Cuando el evaluador aprueba el cambio y hace clic en **"Merge Pull Request"**, GitHub realiza las siguientes tareas de forma desatendida:
    *   Fusiona el código a `main`.
    *   **Cierra automáticamente** el Issue `#DEV-106` (debido a la palabra clave `Closes`).
    *   El motor de Kanban de GitHub Projects arrastra la tarjeta a la columna **"Completado (Done)"**.
    *   Se dispara el workflow de **Despliegue Continuo (CD)** al detectar un push directo en `main`.

---

### 4.1.4 Implementación de Script CI

El script de Integración Continua está diseñado para ejecutarse en cada `push` o `pull_request` sobre las ramas `main` y `develop`. Garantiza que ningún código sea fusionado si no pasa el análisis estático y las pruebas de validez de archivos.

**Archivo:** `.github/workflows/ci.yml`

```yaml
name: Integración Continua (CI)

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  verify:
    name: Lint & Test
    runs-on: ubuntu-latest

    steps:
      - name: Descargar Código (Checkout)
        uses: actions/checkout@v4

      - name: Configurar Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: 'npm'

      - name: Instalar Dependencias
        run: npm ci

      - name: Ejecutar Linter (ESLint)
        run: npm run lint

      - name: Ejecutar Pruebas Unitarias
        run: npm run test
```

**Análisis de los pasos (Steps):**
1.  `actions/checkout@v4`: Clona el repositorio git de forma local dentro de la máquina virtual de Ubuntu.
2.  `actions/setup-node@v4`: Configura el runtime de Node.js versión 18 y habilita la caché del gestor de paquetes `npm` para acelerar ejecuciones posteriores.
3.  `npm ci`: Instala las dependencias declaradas de forma determinista basándose en el archivo `package-lock.json`.
4.  `npm run lint`: Ejecuta ESLint (`npx eslint src/app.js`) para capturar variables declaradas y no usadas, falta de puntos y comas o sintaxis no segura.
5.  `npm run test`: Llama a `node test.js` para ejecutar las aserciones lógicas sobre la estructura HTML, CSS y la validez del script JS. Si retorna un código de salida diferente de cero (`exit 1`), el paso falla.

---

### 4.1.5 Implementación de Script CD (Básico)

El script de Despliegue Continuo (CD) automatiza la publicación en la nube. Está limitado a dispararse únicamente ante un commit directo o fusión aprobada en la rama `main`. Utiliza permisos modernos basados en tokens OIDC (`id-token`) y no requiere almacenar contraseñas manuales (Secrets) en el repositorio.

**Archivo:** `.github/workflows/cd.yml`

```yaml
name: Despliegue Continuo (CD)

on:
  push:
    branches: [ main ] # Solo despliega cuando se une código a main

# Permisos mínimos requeridos para interactuar de forma segura con GitHub Pages
permissions:
  contents: read
  pages: write
  id-token: write

# Permite una sola ejecución activa a la vez para evitar colisiones
concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Descargar Código (Checkout)
        uses: actions/checkout@v4

      - name: Configurar Entorno de Pages
        uses: actions/configure-pages@v4

      - name: Subir Artifact de HTML/CSS/JS
        uses: actions/upload-pages-artifact@v3
        with:
          # Indicamos la carpeta que contiene el código frontend listo para la web
          path: './src'

      - name: Desplegar en GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

**Análisis de los pasos (Steps):**
1.  `actions/configure-pages@v4`: Prepara la máquina virtual con las configuraciones del dominio y las rutas URL correspondientes a GitHub Pages de la cuenta del usuario.
2.  `actions/upload-pages-artifact@v3`: Empaqueta los archivos estáticos contenidos en la subcarpeta `./src` en un archivo tar comprimido y lo aloja temporalmente como un artefacto del workflow.
3.  `actions/deploy-pages@v4`: Utiliza las APIs internas de GitHub Pages para tomar el artefacto subido en el paso anterior y desplegarlo en la red global de entrega de contenidos de GitHub. Genera una URL pública de salida tipo `https://nombreusuario.github.io/proyecto/`.

---

## 4.2 Conclusiones

*   **Sincronización Transparente y Reducción del Trabajo Administrativo**: La automatización nativa entre los Pull Requests y GitHub Projects elimina por completo la necesidad de actualizar manualmente los estados de los tickets en la gestión del proyecto. Vincular issues mediante palabras clave como `Closes #` garantiza que el avance del código sea el único motor del estado del proyecto.
*   **Protección del Entorno de Producción en CI**: El establecimiento de flujos de Integración Continua obligatorios actúa como un filtro de calidad infranqueable. Al bloquear las fusiones si `npm run lint` o `test.js` fallan, se asegura que la rama principal `main` nunca contenga archivos faltantes o código defectuoso que altere la experiencia del usuario.
*   **Despliegue sin fricciones (Zero-Ops)**: GitHub Pages, alimentado por el workflow de CD (`cd.yml`), permite eliminar la necesidad de configurar servidores, certificados SSL o credenciales externas. El paso de código local a un producto accesible en la web se reduce a un solo comando nativo de Git (`git push`), logrando una agilidad de entrega excepcional.

---

## 4.3 Recomendaciones

*   **Ampliar la cobertura del CI con Pruebas de Integración (E2E)**: Se aconseja incorporar herramientas como *Cypress* o *Playwright* en el script `.github/workflows/ci.yml`. Aunque las pruebas unitarias en `test.js` aseguran la presencia de archivos, solo una prueba de integración del navegador puede certificar que el comportamiento visual interactivo de los componentes funciona al 100%.
*   **Implementar Entornos de Vista Previa (Staging/Preview Deployments)**: Configurar flujos de trabajo adicionales que realicen despliegues temporales de los Pull Requests (por ejemplo, usando *Vercel Preview* o entornos paralelos de GitHub Pages). Esto permite a los analistas de QA y diseñadores verificar visualmente la interfaz de la característica propuesta antes de fusionarla a la rama `main`.
*   **Restringir los cambios directamente en `main` mediante Reglas de Protección de Ramas**: Se recomienda activar la opción "Require pull request before merging" y "Require status checks to pass before merging" en la configuración de la rama `main` en GitHub. Esto obliga técnica y legalmente al equipo a pasar por el flujo de CI y revisión de código por pares (Peer Review), impidiendo empujar código sin validar de manera accidental.
