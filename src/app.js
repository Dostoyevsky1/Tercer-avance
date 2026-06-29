// Datos Iniciales de Kanban
const initialIssues = {
  backlog: [
    { id: 'DEV-104', title: 'Configurar empaquetador para producción (Vite)', priority: 'low', label: 'chore' },
    { id: 'DEV-105', title: 'Añadir cobertura de pruebas unitarias al 80%', priority: 'medium', label: 'testing' }
  ],
  todo: [
    { id: 'DEV-106', title: 'Bug: Corregir desalineación en el footer responsive', priority: 'high', label: 'bug' }
  ],
  progress: [
    { id: 'DEV-103', title: 'Feature: Añadir selector de temas oscuros/claros', priority: 'medium', label: 'feature' }
  ],
  done: []
};

// Referencias del DOM
const elements = {
  bodyBacklog: document.getElementById('body-backlog'),
  bodyTodo: document.getElementById('body-todo'),
  bodyProgress: document.getElementById('body-progress'),
  bodyDone: document.getElementById('body-done'),
  
  countBacklog: document.getElementById('count-backlog'),
  countTodo: document.getElementById('count-todo'),
  countProgress: document.getElementById('count-progress'),
  countDone: document.getElementById('count-done'),
  
  btnCreateIssue: document.getElementById('btn-create-issue'),
  btnCreatePR: document.getElementById('btn-create-pr'),
  btnMergePR: document.getElementById('btn-merge-pr'),
  btnRunPipeline: document.getElementById('btn-run-pipeline'),
  
  btnTheme: document.getElementById('btn-theme'),
  terminalContent: document.getElementById('terminal-content'),
  btnCopyTerminal: document.getElementById('btn-copy-terminal'),
  
  steps: {
    checkout: document.getElementById('step-checkout'),
    lint: document.getElementById('step-lint'),
    test: document.getElementById('step-test'),
    deploy: document.getElementById('step-deploy')
  },
  lines: {
    line1: document.getElementById('line-1'),
    line2: document.getElementById('line-2'),
    line3: document.getElementById('line-3')
  }
};

let currentPR = null; // Almacena el issue que está en PR activa
let issueCounter = 107;

// --- FUNCIONES DE RENDERING KANBAN ---

function createCardHTML(issue) {
  const priorityClass = `priority-${issue.priority}`;
  return `
    <div class="kanban-card" id="card-${issue.id}">
      <div class="card-header-info">
        <span class="issue-id">#${issue.id}</span>
        <span class="priority-tag ${priorityClass}">${issue.priority}</span>
      </div>
      <div class="card-title">${issue.title}</div>
      <div class="card-meta">
        <div class="card-assignee">
          <div class="assignee-avatar" title="Asignado a Desarrollador">U</div>
          <span>Dev</span>
        </div>
        <div class="card-labels">
          <span class="label-badge">${issue.label}</span>
        </div>
      </div>
    </div>
  `;
}

function renderKanban() {
  // Renderizar cada columna
  elements.bodyBacklog.innerHTML = initialIssues.backlog.map(createCardHTML).join('');
  elements.bodyTodo.innerHTML = initialIssues.todo.map(createCardHTML).join('');
  elements.bodyProgress.innerHTML = initialIssues.progress.map(createCardHTML).join('');
  elements.bodyDone.innerHTML = initialIssues.done.map(createCardHTML).join('');
  
  // Actualizar contadores
  elements.countBacklog.textContent = initialIssues.backlog.length;
  elements.countTodo.textContent = initialIssues.todo.length;
  elements.countProgress.textContent = initialIssues.progress.length;
  elements.countDone.textContent = initialIssues.done.length;
}

// --- SIMULACIÓN DE TERMINAL / CONSOLA ---

function clearTerminal() {
  elements.terminalContent.innerHTML = '';
}

function printTerminal(text, type = 'command') {
  const line = document.createElement('div');
  line.className = `terminal-line ${type}`;
  line.innerHTML = text;
  elements.terminalContent.appendChild(line);
  elements.terminalContent.scrollTop = elements.terminalContent.scrollHeight;
}

// --- PIPELINE DE CI/CD SIMULADO ---

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function setStepStatus(stepKey, status) {
  const stepElement = elements.steps[stepKey];
  const statusWrapper = stepElement.querySelector('.step-status');
  
  stepElement.className = 'pipeline-step';
  
  if (status === 'running') {
    stepElement.classList.add('active');
    statusWrapper.innerHTML = '<i data-lucide="refresh-cw" class="status-icon running"></i>';
  } else if (status === 'success') {
    stepElement.classList.add('success');
    statusWrapper.innerHTML = '<i data-lucide="check" class="status-icon success"></i>';
  } else {
    statusWrapper.innerHTML = '<i data-lucide="clock" class="status-icon pending"></i>';
  }
  
  // Reinicializar iconos de lucide dinámicamente
  window.lucide.createIcons({
    attrs: {
      class: ['status-icon', status === 'running' ? 'running' : status === 'success' ? 'success' : 'pending']
    },
    name: status === 'running' ? 'refresh-cw' : status === 'success' ? 'check' : 'clock'
  });
}

function setLineStatus(lineKey, success = false) {
  const line = elements.lines[lineKey];
  if (success) {
    line.classList.add('success');
  } else {
    line.classList.remove('success');
  }
}

async function runPipelineSimulation() {
  elements.btnRunPipeline.disabled = true;
  clearTerminal();
  
  // Reset stages
  Object.keys(elements.steps).forEach(k => setStepStatus(k, 'pending'));
  Object.keys(elements.lines).forEach(k => setLineStatus(k, false));
  
  printTerminal('$ Initializing GitHub Actions runner...', 'system');
  printTerminal('Running on: ubuntu-latest (GitHub-hosted runner)', 'system');
  printTerminal('Triggered by: push event on branch [main]', 'system');
  await sleep(1000);
  
  // 1. CHECKOUT
  setStepStatus('checkout', 'running');
  printTerminal('\n$ Run actions/checkout@v4', 'command');
  printTerminal('Syncing repository: github.com/user/proyecto-final-cap4', 'system');
  printTerminal('Getting Git build metadata', 'system');
  printTerminal('Successfully checked out commit: f8a3c9b', 'success');
  await sleep(1500);
  setStepStatus('checkout', 'success');
  setLineStatus('line1', true);
  
  // 2. LINTER
  setStepStatus('lint', 'running');
  printTerminal('\n$ Run npm run lint', 'command');
  printTerminal('> eslint src/app.js', 'system');
  printTerminal('Analyzing code standards in: src/app.js...', 'system');
  printTerminal('✔ No linting errors or warnings detected in codebase.', 'success');
  await sleep(1800);
  setStepStatus('lint', 'success');
  setLineStatus('line2', true);
  
  // 3. UNIT TESTS
  setStepStatus('test', 'running');
  printTerminal('\n$ Run npm run test', 'command');
  printTerminal('> node test.js', 'system');
  printTerminal('=== Iniciando Pruebas Unitarias de Integración Continua ===', 'system');
  printTerminal('✔ PASSED: Los archivos esenciales del frontend existen en /src', 'success');
  printTerminal('✔ PASSED: index.html tiene una estructura HTML5 válida y contiene elementos clave', 'success');
  printTerminal('✔ PASSED: styles.css contiene estilos de diseño', 'success');
  printTerminal('✔ PASSED: app.js se puede analizar sintácticamente', 'success');
  printTerminal('¡Todas las pruebas pasaron con éxito! Ready for CD.', 'success');
  await sleep(2000);
  setStepStatus('test', 'success');
  setLineStatus('line3', true);
  
  // 4. CD DEPLOY
  setStepStatus('deploy', 'running');
  printTerminal('\n$ Run actions/deploy-pages@v4', 'command');
  printTerminal('Configuring GitHub Pages deployment environment...', 'system');
  printTerminal('Uploading static page artifacts for folder: ./src', 'system');
  printTerminal('Artifact size: 34.2 KB (100% uploaded)', 'system');
  printTerminal('Deploying page to GitHub servers...', 'system');
  printTerminal('Deployment URL generated successfully!', 'system');
  printTerminal('Site is Live at: https://user.github.io/proyecto-final-cap4/', 'success');
  await sleep(2000);
  setStepStatus('deploy', 'success');
  
  printTerminal('\n=== WORKFLOW COMPLETADO CON ÉXITO (CI/CD OK) ===', 'success');
  elements.btnRunPipeline.disabled = false;
}

// --- AUTOMATIZACIONES DE EVENTOS KANBAN ---

elements.btnCreateIssue.addEventListener('click', () => {
  const index = issueCounter++;
  const newIssue = {
    id: `DEV-${index}`,
    title: `Feature: Añadir integración de API #${index}`,
    priority: 'medium',
    label: 'feature'
  };
  
  initialIssues.todo.push(newIssue);
  renderKanban();
  
  printTerminal(`\n[GitHub Projects] Evento: Issue #${newIssue.id} Creado`, 'system');
  printTerminal('Acción Automatizada: Tarjeta movida automáticamente a la columna "Por Hacer (To Do)".', 'success');
  
  // Habilitar siguiente paso en la simulación guiada
  elements.btnCreatePR.disabled = false;
});

elements.btnCreatePR.addEventListener('click', () => {
  if (initialIssues.todo.length === 0) return;
  
  // Tomar el primer issue de la lista Todo
  const issueToMove = initialIssues.todo.shift();
  initialIssues.progress.push(issueToMove);
  currentPR = issueToMove;
  
  renderKanban();
  
  printTerminal(`\n[GitHub Projects] Evento: Pull Request #${issueToMove.id.replace('DEV-', '')} Abierto`, 'system');
  printTerminal(`Mensaje PR: "Implementando lógica para resolver ${issueToMove.id} (Closes #${issueToMove.id})"`, 'command');
  printTerminal('Acción Automatizada: Tarjeta movida a "En Progreso" al vincular el Issue con la Pull Request.', 'success');
  
  elements.btnCreatePR.disabled = initialIssues.todo.length === 0;
  elements.btnMergePR.disabled = false;
});

elements.btnMergePR.addEventListener('click', () => {
  if (!currentPR) {
    if (initialIssues.progress.length > 0) {
      currentPR = initialIssues.progress.shift();
    } else {
      return;
    }
  } else {
    // Buscar la posición en el array progress y sacarlo
    const idx = initialIssues.progress.findIndex(i => i.id === currentPR.id);
    if (idx !== -1) {
      initialIssues.progress.splice(idx, 1);
    }
  }
  
  initialIssues.done.push(currentPR);
  renderKanban();
  
  printTerminal(`\n[GitHub Projects] Evento: Pull Request de #${currentPR.id} FUSIONADA (Merged) en main`, 'system');
  printTerminal(`Acción Automatizada: Cerrando Issue #${currentPR.id} automáticamente. Tarjeta movida a "Done".`, 'success');
  printTerminal('Acción Automatizada: Disparando workflow de Integración y Despliegue Continuo (CI/CD)...', 'success');
  
  elements.btnMergePR.disabled = true;
  
  // Ejecutar pipeline
  runPipelineSimulation();
  
  currentPR = null;
});

// --- LÓGICA DE TABS DE CONFIGURACIÓN ---

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Quitar clase active de todos los botones y contenidos
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    // Añadir clase active al seleccionado
    btn.classList.add('active');
    const tabId = btn.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
  });
});

// --- COPIADO AL PORTAPAPELES ---

document.querySelectorAll('.btn-copy').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const textToCopy = document.getElementById(targetId).textContent;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i data-lucide="check"></i> ¡Copiado!';
      window.lucide.createIcons();
      setTimeout(() => {
        btn.innerHTML = originalText;
        window.lucide.createIcons();
      }, 2000);
    });
  });
});

elements.btnCopyTerminal.addEventListener('click', () => {
  const terminalText = elements.terminalContent.innerText;
  navigator.clipboard.writeText(terminalText).then(() => {
    const originalClass = elements.btnCopyTerminal.style.color;
    elements.btnCopyTerminal.style.color = '#10b981'; // Green
    setTimeout(() => {
      elements.btnCopyTerminal.style.color = originalClass;
    }, 1500);
  });
});

// --- CAMBIO DE TEMA CLARO/OSCURO ---

elements.btnTheme.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  
  // Cambiar icono de lucide dinámicamente
  const icon = elements.btnTheme.querySelector('i');
  const isLight = document.body.classList.contains('light-mode');
  
  icon.setAttribute('data-lucide', isLight ? 'sun' : 'moon');
  window.lucide.createIcons();
});

// --- INICIALIZACIÓN ---
renderKanban();
elements.btnRunPipeline.addEventListener('click', runPipelineSimulation);
printTerminal('$ Esperando trigger de evento de GitHub (push o merge PR)...', 'system');
printTerminal('Prueba usando los botones interactivos de simulación de Kanban.', 'system');
