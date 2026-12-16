import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  '.section-heading',
  '.skills-col__title',
  '.footer-title',
  '.work-card',
  '.skill-pill',
  '.tool-item',
  '.process-step',
  '.slant-card',
  '.focus-node',
  '.expertise-item',
  '.spread-point',
  '.service-split__right li',
  '.lang-ring',
  '.work-card__num',
  '.process-badge',
  '.spread-num',
  '.spread-point__num',
  '.focus-node__num',
  '.work-section p',
  '.about-section p',
  '.skills-showcase p',
  '.editorial-section p',
  '.service-showcase p',
  '.site-footer p',
].join(', ');

function animateCount(el) {
  const raw = el.dataset.rawValue || el.textContent.trim();
  el.dataset.rawValue = raw;
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return;

  const target = parseInt(match[1], 10);
  const suffix = match[2] || '';
  const padLen = match[1].length > 1 && match[1].startsWith('0') ? match[1].length : 0;
  const duration = 650;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    const formatted = padLen ? String(current).padStart(padLen, '0') : String(current);
    el.textContent = `${formatted}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = raw;
    }
  };

  requestAnimationFrame(tick);
}

export default function useScrollReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    document.documentElement.classList.add('js-scroll-ready');

    let lastY = window.scrollY;
    let scrollDir = 1; // 1 = down (enter from below), -1 = up (enter from above)

    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) {
        scrollDir = y > lastY ? 1 : -1;
        lastY = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Split headings into masked letter spans while preserving screen-reader text
    const headings = document.querySelectorAll(
      '.section-heading, .skills-col__title, .footer-title'
    );
    headings.forEach((heading) => {
      if (heading.dataset.lettersSplit === '1') return;
      heading.dataset.lettersSplit = '1';
      const text = heading.textContent.trim();
      heading.setAttribute('aria-label', text);

      let charIndex = 0;
      heading.innerHTML = text
        .split(' ')
        .map((word) => {
          const letters = [...word]
            .map(
              (ch) =>
                `<span class="sr-char-mask" aria-hidden="true"><span class="sr-char" style="--sr-i:${charIndex++}">${ch}</span></span>`
            )
            .join('');
          return `<span class="sr-word-wrap" aria-hidden="true">${letters}</span>`;
        })
        .join(' ');
    });

    // Assign stagger indices to cards, pills, and list items
    document
      .querySelectorAll(
        '.work-grid, .skills-pill-grid, .tool-grid, .process-steps, .slant-grid, .focus-arc-row'
      )
      .forEach((group) => {
        group
          .querySelectorAll(
            '.work-card, .skill-pill, .tool-item, .process-step, .slant-card, .focus-node'
          )
          .forEach((item, idx) => {
            item.style.setProperty('--sr-i', idx);
          });
      });

    document
      .querySelectorAll('.expertise-list, .spread-right, .service-split__right ul')
      .forEach((list) => {
        list
          .querySelectorAll('.expertise-item, .spread-point, li')
          .forEach((item, idx) => {
            item.style.setProperty('--sr-i', idx);
          });
      });

    const targets = document.querySelectorAll(REVEAL_SELECTOR);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.style.setProperty('--sr-dir', String(scrollDir));
            el.classList.add('sr-in');

            if (
              el.matches(
                '.work-card__num, .process-badge, .spread-num, .spread-point__num, .focus-node__num'
              )
            ) {
              animateCount(el);
            } else if (el.classList.contains('lang-ring')) {
              const span = el.querySelector('span');
              if (span) animateCount(span);
            }
          } else {
            // Reset only when completely off screen
            el.classList.remove('sr-in');
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      document.documentElement.classList.remove('js-scroll-ready');
    };
  }, []);
}
