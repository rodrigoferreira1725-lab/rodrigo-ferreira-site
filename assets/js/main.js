/**
 * Rodrigo Ferreira – Landing Page & Blog
 * Main JavaScript – Shared across all pages
 */

// Initialize Lucide icons
lucide.createIcons();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Contact Form (Formspree via AJAX) ────────────────────
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const btn = document.getElementById('cta-submit');
    const feedbackDiv = document.getElementById('form-feedback');
    const successMsg = document.getElementById('form-success');
    const errorMsg = document.getElementById('form-error');
    const defaultMsg = document.getElementById('form-default-msg');
    const emailInput = document.getElementById('contact-email');

    // Disable button and show loading state
    const originalText = btn.textContent;
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });

      // Hide default message
      if (defaultMsg) defaultMsg.classList.add('hidden');
      feedbackDiv.classList.remove('hidden');

      if (response.ok) {
        // Success
        successMsg.classList.remove('hidden');
        errorMsg.classList.add('hidden');
        emailInput.value = '';

        // Reset after 5 seconds
        setTimeout(() => {
          feedbackDiv.classList.add('hidden');
          successMsg.classList.add('hidden');
          if (defaultMsg) defaultMsg.classList.remove('hidden');
        }, 5000);
      } else {
        // API error
        errorMsg.classList.remove('hidden');
        successMsg.classList.add('hidden');
      }
    } catch (err) {
      // Network error
      if (defaultMsg) defaultMsg.classList.add('hidden');
      feedbackDiv.classList.remove('hidden');
      errorMsg.classList.remove('hidden');
      successMsg.classList.add('hidden');
    } finally {
      // Restore button
      btn.textContent = originalText;
      btn.disabled = false;
      btn.style.opacity = '1';
    }
  });
}
