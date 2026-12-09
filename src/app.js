document.addEventListener('DOMContentLoaded', () => {
  const fechaEl = document.getElementById('fecha-actual');
  fechaEl.textContent = Fecha de acceso: ;

  const btn = document.getElementById('theme-btn');
  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
});
