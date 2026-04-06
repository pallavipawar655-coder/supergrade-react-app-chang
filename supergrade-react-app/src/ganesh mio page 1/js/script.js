/* ==============================================
   MIO AI — MAIN JAVASCRIPT
   Handles: scroll reveal, counter animation,
   smooth scroll, hover effects
============================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ────────────────────────────────────────
     1. SMOOTH SCROLL for anchor links
  ──────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ────────────────────────────────────────
     2. SCROLL REVEAL — fade-in on scroll
  ──────────────────────────────────────── */
  const revealSelectors = [
    '.below-hero',
    '.features-strip',
    '.agents-section',
    '.getting-started',
    '.stats-section',
    '.stat-cards-extra',
    '.testimonials-section',
    '.security-section',
    '.cta-banner'
  ];

  const revealEls = document.querySelectorAll(revealSelectors.join(', '));

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach(function (el) {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  /* ────────────────────────────────────────
     3. STAT COUNTER ANIMATION
        Counts up to the target % when visible
  ──────────────────────────────────────── */
  function animateCounter(el, target, duration) {
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current + '%';
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.stat-percent').forEach(function (el) {
            const target = parseInt(el.textContent);
            if (!isNaN(target)) animateCounter(el, target, 1400);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) statsObserver.observe(statsSection);

  /* ────────────────────────────────────────
     4. AGENT CARD spring bounce on hover
  ──────────────────────────────────────── */
  document.querySelectorAll('.agent-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.transition = 'transform 0.3s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s ease';
    });
    card.addEventListener('mouseleave', function () {
      this.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease';
    });
  });

  /* ────────────────────────────────────────
     5. BADGE glow on hover (security badges)
  ──────────────────────────────────────── */
  document.querySelectorAll('.badge-item').forEach(function (badge) {
    badge.addEventListener('mouseenter', function () {
      this.style.filter = 'drop-shadow(0 8px 20px rgba(91,15,200,0.35))';
    });
    badge.addEventListener('mouseleave', function () {
      this.style.filter = 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))';
    });
  });

});
