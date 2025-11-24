const toggleButton = document.querySelector('[data-collapse-toggle="navbar-cta"]');
const navbar = document.getElementById('navbar-cta');

toggleButton.addEventListener('click', () => {
  navbar.classList.toggle('hidden');
  navbar.classList.toggle('mobile-open');
});