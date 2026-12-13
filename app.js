// NeTTmi - interacciones de navegación
console.log("NeTTmi cargado correctamente");

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#menu-principal');

  if (!header || !menuToggle || !menu) return;

  // 1. Sombra al hacer scroll
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // 2. Abrir / cerrar menú móvil
  const cerrarMenu = () => {
    header.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    menuToggle.textContent = '☰';
  };

  const abrirMenu = () => {
    header.classList.add('menu-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
    menuToggle.textContent = '✕';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = header.classList.contains('menu-open');
    if (isOpen) {
      cerrarMenu();
    } else {
      abrirMenu();
    }
  });

  // 3. Cerrar menú al dar clic en un link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      cerrarMenu();
    });
  });

  // 4. Cerrar menú con tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarMenu();
  });

  // 5. Cerrar menú al dar clic fuera
  document.addEventListener('click', (e) => {
    const clickDentro = header.contains(e.target);
    if (!clickDentro) cerrarMenu();
  });

  // 6. Scroll suave
  menu.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      const destino = document.querySelector(id);
      if (!destino) return;
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
});