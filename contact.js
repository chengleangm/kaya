/* =========================================================
   CONTACT FORM (contact.html only) — front-end demo, no backend.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const contactSuccess = document.getElementById('contact-success');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactSuccess.classList.add('show');
    contactForm.reset();

    setTimeout(() => {
      contactSuccess.classList.remove('show');
    }, 6000);
  });

});
