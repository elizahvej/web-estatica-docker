document.addEventListener('DOMContentLoaded', () => {
  const fechaEl = document.getElementById('fecha-actual');
  fechaEl.textContent = `Fecha de acceso: ${new Date().toLocaleDateString()}`;

  const btn = document.getElementById('theme-btn');
  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
});
