document.getElementById('year').textContent = new Date().getFullYear();

/* Mobile nav toggle */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* Pre-fill booking form from "Reservar / Encargar" buttons */
const tipoSelect = document.getElementById('tipo');
const mensajeField = document.getElementById('mensaje');

document.querySelectorAll('.btn-reservar').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nombre = btn.dataset.taller;
    const match = Array.from(tipoSelect.options).find(
      (opt) => opt.value.includes(nombre) || nombre.includes(opt.text.replace(/^Taller — /, ''))
    );
    if (match) {
      tipoSelect.value = match.value;
    } else if (nombre.toLowerCase().includes('cuaderno')) {
      tipoSelect.value = 'Cuaderno';
    } else if (nombre.toLowerCase().includes('cuadro')) {
      tipoSelect.value = 'Cuadro';
    }
    if (!mensajeField.value) {
      mensajeField.value = `Me interesa: ${nombre}`;
    }
    document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('nombre').focus({ preventScroll: true });
  });
});

/* Booking form submission (front-end only demo) */
const form = document.getElementById('bookingForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.classList.remove('error');

  if (!form.checkValidity()) {
    formNote.textContent = 'Por favor, completa los campos obligatorios.';
    formNote.classList.add('error');
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  console.log('Nueva reserva:', Object.fromEntries(data));

  formNote.textContent = '¡Gracias! Tu solicitud se ha registrado. Te responderé en menos de 48 horas.';
  form.reset();
});

/* Scroll reveal for sections/cards */
const revealTargets = document.querySelectorAll('.card, .about-grid, .form-grid');
revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => observer.observe(el));
