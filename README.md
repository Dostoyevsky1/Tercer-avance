# Guía Paso a Paso para la Puesta en Marcha en GitHub

Este repositorio contiene un proyecto frontend interactivo diseñado para simular flujos de integración y despliegue continuo (CI/CD) y automatizaciones de tableros Kanban, además de incluir los archivos reales listos para funcionar en **GitHub Actions**.

A continuación, se detalla el **paso a paso completo** para configurar este proyecto en tu propia cuenta de GitHub y cumplir con los requisitos del **Capítulo 4**.

---

## Paso 1: Inicialización del Repositorio Git Local

Abre tu terminal en la carpeta del proyecto (`proyecto-automatizacion-github`) y ejecuta los siguientes comandos:

```bash
# 1. Inicializar Git
git init

# 2. Agregar todos los archivos al área de preparación (staging)
git add .

# 3. Crear el primer commit
git commit -m "feat: estructura inicial con scripts CI/CD y simulador Kanban"

# 4. Cambiar el nombre de la rama principal a main
git branch -M main
```

---

## Paso 2: Crear el Repositorio en GitHub

1.  Ve a tu cuenta de **GitHub** ([github.com](https://github.com)).
2.  Haz clic en el botón **New** (Nuevo) en la esquina superior izquierda.
3.  Asigna el nombre a tu repositorio: `proyecto-final-cap4`.
4.  Mantén el repositorio como **Public** (Público) — *es indispensable para usar GitHub Pages de forma gratuita*.
5.  **NO** agregues README, .gitignore ni licencia (ya los tenemos creados localmente).
6.  Haz clic en **Create repository** (Crear repositorio).

---

## Paso 3: Vincular y Subir el Código a GitHub

Copia los comandos que te proporciona GitHub en la sección *"or push an existing repository from the command line"*. Deberían lucir así:

```bash
# Vincular el repositorio remoto (reemplaza 'tu-usuario' con tu usuario real de GitHub)
git remote add origin https://github.com/tu-usuario/proyecto-final-cap4.git

# Subir los cambios a la rama principal
git push -u origin main
```

---

## Paso 4: Configurar los Permisos de GitHub Actions

Para que el script de Despliegue Continuo (`cd.yml`) pueda compilar y publicar tu sitio web en GitHub Pages de forma automática, debes habilitar los permisos correctos en tu repositorio de GitHub:

1.  En tu repositorio en GitHub, ve a la pestaña **Settings** (Configuración) en la barra superior.
2.  En el menú lateral izquierdo, ve a **Actions** -> **General**.
3.  Desplázate hasta la sección inferior llamada **Workflow permissions**.
4.  Selecciona la opción **Read and write permissions** (Permisos de lectura y escritura).
5.  Marca la casilla **Allow GitHub Actions to create and approve pull requests**.
6.  Haz clic en **Save** (Guardar).

---

## Paso 5: Activar GitHub Pages mediante Actions

1.  En la misma pestaña **Settings** del repositorio.
2.  En el menú lateral izquierdo, haz clic en **Pages**.
3.  Bajo la sección **Build and deployment**, localiza la opción **Source**.
4.  Cambia la selección de *Deploy from a branch* a **GitHub Actions**.
5.  *¡Listo! No tienes que hacer nada más aquí. El script `cd.yml` se encargará de realizar el despliegue.*

---

## Paso 6: Configurar el Tablero Kanban Automatizado (GitHub Projects)

Para simular la automatización de Issues en Kanban, asociaremos un tablero del proyecto con nuestro repositorio:

1.  En la barra superior de GitHub, ve a tu perfil y selecciona **Projects** (o entra a `https://github.com/users/tu-usuario/projects`).
2.  Haz clic en **New project** (Nuevo proyecto).
3.  Elige la plantilla **Board** (Tablero) y haz clic en **Create**.
4.  Nombra tu tablero como `Kanban Final - Capítulo 4`.
5.  **Vincular con tu Repositorio**:
    *   Haz clic en los tres puntos `...` en la parte superior derecha de tu tablero y entra a **Settings**.
    *   Vincula el repositorio `proyecto-final-cap4`.
6.  **Configurar Automatizaciones Nativas**:
    *   En el tablero del proyecto, haz clic en **Workflows** (icono de rayo o en los ajustes del tablero).
    *   Activa las automatizaciones estándar:
        *   **Item added**: Mover a `Todo` cuando se crea un Issue.
        *   **Item reopened**: Mover a `Todo` cuando se reabre.
        *   **Pull request merged**: Mover a `Done` cuando se fusiona un PR.
        *   **Item closed**: Mover a `Done` cuando se cierra un Issue.

---

## Paso 7: Validar el Flujo de Trabajo Completo

Para demostrar al profesor que tu automatización funciona al 100%:

1.  **Crea un Issue** en la pestaña *Issues* de tu repo (ej. "Bug en estilos"). Verás que aparece inmediatamente en la columna `Todo` de tu Kanban.
2.  **Crea una rama local** para solucionar el issue:
    ```bash
    git checkout -b feature/resolver-bug
    ```
3.  Realiza cualquier cambio estético menor en `src/styles.css`.
4.  Realiza el commit y sube la rama:
    ```bash
    git add .
    git commit -m "fix: resolver bug de estilos closes #1"
    git push origin feature/resolver-bug
    ```
5.  Abre un **Pull Request** desde la web de GitHub de `feature/resolver-bug` hacia `main`.
    *   Verás cómo se activa inmediatamente el flujo **CI (Integración Continua)** en la sección de comprobaciones de tu PR.
    *   El Issue se moverá en el tablero Kanban a la columna **In Progress**.
6.  Una vez completados los tests con éxito, haz clic en **Merge Pull Request**.
    *   El PR se fusionará.
    *   El Issue `#1` se cerrará automáticamente y la tarjeta se moverá sola a **Done** en el Kanban.
    *   Se iniciará el workflow de **CD (Despliegue Continuo)**. En pocos minutos, tu sitio web interactivo estará en vivo en:
        `https://tu-usuario.github.io/proyecto-final-cap4/`
