const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

const navbar = document.querySelector('.navbar');

if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

const toggle = document.querySelector('#menu-toggle');
const menuLinks = document.querySelectorAll('.menu-items a');

if (toggle) {
  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggle.checked = false;
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      toggle.checked = false;
    }
  });
}

const sections = document.querySelectorAll('#home, #about, #menu');

const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      menuLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach((section) => spy.observe(section));
