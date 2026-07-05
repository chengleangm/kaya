/* =========================================================
   BOOKING SYSTEM DEMO (booking.html only)
   Front-end only — no backend, no real booking is created.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const bookingForm = document.getElementById('booking-form');
  if (!bookingForm) return;

  const bookingName = document.getElementById('booking-name');
  const bookingPhone = document.getElementById('booking-phone');
  const bookingLocation = document.getElementById('booking-location');
  const bookingClass = document.getElementById('booking-class');
  const bookingTrainer = document.getElementById('booking-trainer');
  const bookingTime = document.getElementById('booking-time');

  const summaryName = document.getElementById('summary-name');
  const summaryPhone = document.getElementById('summary-phone');
  const summaryLocation = document.getElementById('summary-location');
  const summaryClass = document.getElementById('summary-class');
  const summaryTrainer = document.getElementById('summary-trainer');
  const summaryTime = document.getElementById('summary-time');
  const bookingSuccess = document.getElementById('booking-success');

  // Live-update the booking summary as the user fills in the form
  const updateSummary = () => {
    summaryName.textContent = bookingName.value || '—';
    summaryPhone.textContent = bookingPhone.value || '—';
    summaryLocation.textContent = bookingLocation.value || '—';
    summaryClass.textContent = bookingClass.value || '—';
    summaryTrainer.textContent = bookingTrainer.value || '—';
    summaryTime.textContent = bookingTime.value || '—';
  };

  [bookingName, bookingPhone, bookingLocation, bookingClass, bookingTrainer, bookingTime].forEach((field) => {
    field.addEventListener('input', updateSummary);
    field.addEventListener('change', updateSummary);
  });

  // Pre-fill the class type when arriving from a "Book Now" link, e.g. booking.html?class=Private+Pilates+Session
  const presetClass = new URLSearchParams(window.location.search).get('class');
  if (presetClass) {
    const optionExists = Array.from(bookingClass.options).some((opt) => opt.value === presetClass);
    if (optionExists) bookingClass.value = presetClass;
  }
  updateSummary();

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation — all required fields are enforced via HTML,
    // but double-check before showing the success message.
    if (!bookingName.value || !bookingPhone.value || !bookingLocation.value || !bookingClass.value || !bookingTrainer.value || !bookingTime.value) {
      return;
    }

    updateSummary();
    bookingSuccess.classList.add('show');

    // Scroll the success message into view smoothly
    bookingSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Reset the form after a short delay so the user can read the summary
    setTimeout(() => {
      bookingForm.reset();
      updateSummary();
    }, 4000);
  });

});
