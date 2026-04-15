/**
 * Rodrigo Ferreira – Landing Page & Blog
 * Main JavaScript – Shared across all pages
 */

// Initialize Lucide icons
lucide.createIcons();

// Smooth scrolling for anchor links (only on pages that have them)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
