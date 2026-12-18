const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

var timePageLoaded = new Date()

document.addEventListener("DOMContentLoaded", () => {
  timePageLoaded = Date.now()
})

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const data = Object.fromEntries(new FormData(form));
  var droppedForm = false

  // If website length is greater than 1, drop the form
  if (data.website.length >= 1) {
    droppedForm = true
  }

  // If form submitted too quick, drop the form
  var timeDif = Date.now() - timePageLoaded // In milliseconds
  
  if (timeDif/1000 < 3) {
    droppedForm = true
  }

  try {
    if (!droppedForm) {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!result.ok) {
        throw new Error(result.error || 'Something went wrong.');
      }
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});
