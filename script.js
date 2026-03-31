/* ============================================================
   ABOUT ME — script.js
   Handles:
     1. Scroll-triggered section reveal (IntersectionObserver)
     2. Dynamic copyright year
     3. Smooth active-state highlight for sidebar social links
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. Auto-fill current year in the footer ───────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // ─── 2. Scroll-reveal via IntersectionObserver ─────────────
  //
  // Every element with [data-animate] starts invisible (opacity: 0,
  // translateY: 32px in CSS). When it enters the viewport, we add
  // the class .visible which triggers the CSS transition.

  const animatedEls = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once revealed — no re-hiding on scroll up
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,      // trigger when 12% of element is visible
        rootMargin: '0px 0px -40px 0px',  // slight bottom offset
      }
    );

    animatedEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback for very old browsers: just show everything
    animatedEls.forEach((el) => el.classList.add('visible'));
  }


  // ─── 3. Smooth nav-indicator for social links ──────────────
  //
  // Adds a brief "press" scale effect when a sidebar link is clicked.
  // This doubles as accessible focus feedback.

  const socialLinks = document.querySelectorAll('.social-link');

  socialLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      // Skip if the href is a real external URL (not just '#')
      if (this.getAttribute('href') === '#') e.preventDefault();

      // Brief scale-down then bounce back
      this.style.transition = 'transform 0.1s ease';
      this.style.transform = 'scale(0.94) translateX(4px)';
      setTimeout(() => {
        this.style.transform = '';
        this.style.transition = '';
      }, 150);
    });
  });


  // ─── 4. Parallax tilt on project cards (subtle, desktop only) ──
  //
  // On mouse-move over a project card, the card tilts slightly
  // toward the cursor for a tactile 3-D feel.

  const projectCards = document.querySelectorAll('.project-card');

  const MAX_TILT = 6; // degrees

  function applyTilt(card, e) {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2); // -1 … 1
    const dy = (e.clientY - cy) / (rect.height / 2); // -1 … 1

    const rotateX = -dy * MAX_TILT;
    const rotateY =  dx * MAX_TILT;

    card.style.transform =
      `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  }

  function resetTilt(card) {
    card.style.transform = '';
  }

  // Only enable on devices that have a fine pointer (mouse)
  if (window.matchMedia('(pointer: fine)').matches) {
    projectCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => applyTilt(card, e));
      card.addEventListener('mouseleave', () => resetTilt(card));
    });
  }


  // ─── 5. Passion-card emoji spin on hover ───────────────────
  //
  // The CSS already handles scale + rotate; this JS ensures the
  // transition resets cleanly if the mouse leaves mid-animation.

  document.querySelectorAll('.passion-card').forEach((card) => {
    card.addEventListener('mouseleave', () => {
      const icon = card.querySelector('.passion-icon');
      if (icon) {
        icon.style.transition = 'transform 0.2s ease';
      }
    });
  });

}); // end DOMContentLoaded
