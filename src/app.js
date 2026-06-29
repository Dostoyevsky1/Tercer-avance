// Referencias del DOM
const btnTheme = document.getElementById('btn-theme');
const modal = document.getElementById('art-modal');
const closeBtn = document.querySelector('.close-btn');
const artCards = document.querySelectorAll('.art-card');

const modalTitle = document.getElementById('modal-title');
const modalArtist = document.getElementById('modal-artist');
const modalDesc = document.getElementById('modal-desc');
const modalCanvas = document.getElementById('modal-canvas');

// --- TEMA CLARO / OSCURO ---
btnTheme.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  btnTheme.textContent = isDark ? 'Modo Claro' : 'Modo Oscuro';
});

// --- LÓGICA DE DETALLE (MODAL) ---

// Abrir Modal
artCards.forEach(card => {
  card.addEventListener('click', () => {
    const title = card.getAttribute('data-title');
    const artist = card.getAttribute('data-artist');
    const desc = card.getAttribute('data-desc');
    const canvasElement = card.querySelector('.art-canvas');
    
    // Asignar contenidos
    modalTitle.textContent = title;
    modalArtist.textContent = artist;
    modalDesc.textContent = desc;
    
    // Copiar el arte geométrico al canvas del modal
    modalCanvas.className = 'modal-canvas'; // Reset
    canvasElement.classList.forEach(className => {
      if (className !== 'art-card') {
        modalCanvas.classList.add(className);
      }
    });
    
    // Mostrar modal
    modal.style.display = 'flex';
  });
});

// Cerrar Modal (Botón de cerrar)
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Cerrar Modal (Clic fuera del contenido)
window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});
