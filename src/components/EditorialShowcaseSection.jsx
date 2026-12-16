import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolioData';

const SLANT_FEATURES = [
  {
    num: 'Feature 1',
    title: 'MULTI-TENANT SAAS',
    desc: 'Role-based workspaces, Kanban boards, and real-time analytics in TaskFlow AI.',
    themeClass: 'stack-card--orange',
  },
  {
    num: 'Feature 2',
    title: 'RESTFUL BACKENDS',
    desc: 'Scalable Node.js & Express APIs with JWT/HTTP-only-cookie authentication.',
    themeClass: 'stack-card--cream',
  },
  {
    num: 'Feature 3',
    title: 'AI INTEGRATION',
    desc: 'Gemini AI workflows and automated reporting with CSV exports.',
    themeClass: 'stack-card--grey',
  },
  {
    num: 'Feature 4',
    title: 'JAVA & OOP',
    desc: 'Clean object-oriented systems and structured problem solving.',
    themeClass: 'stack-card--black',
  },
];

const VISION_POINTS = [
  {
    num: '01.',
    title: 'END-TO-END OWNERSHIP',
    desc: 'From BRD/SRS & Figma wireframes to deployed production apps on Vercel and Render.',
  },
  {
    num: '02.',
    title: 'CLEAN ARCHITECTURE',
    desc: 'Modular React components, structured MongoDB/MySQL schemas, and tested APIs.',
  },
  {
    num: '03.',
    title: 'TEAMWORK & AGILE',
    desc: 'Experienced in Agile/Scrum sprints, SDLC workflows, and campus leadership.',
  },
];

export default function EditorialShowcaseSection() {
  const cardRef = useRef(null);
  const [activeFeature, setActiveFeature] = useState(SLANT_FEATURES.length - 1);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card.style.setProperty('--tear-p', '1');
      card.classList.add('tear-reduced');
      return;
    }

    let rafId = null;

    const update = () => {
      rafId = null;
      const rect = card.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const cardCenter = rect.top + rect.height * 0.5;
      // 0 when card enters bottom (vh), 1 when card center reaches screen center (0.5 * vh)
      const raw = (vh - cardCenter) / (vh * 0.5);
      const p = Math.max(0, Math.min(1, raw));

      // Sub-ranges
      const crack = Math.max(0, Math.min(1, (p - 0.2) / 0.15));
      const shake = p >= 0.2 && p <= 0.35 ? Math.sin((p - 0.2) * 80) * 3 : 0;
      const flap = Math.max(0, Math.min(1, (p - 0.35) / 0.3));
      const charP = Math.max(0, Math.min(1, (p - 0.55) / 0.45));
      const scrapP = Math.max(0, Math.min(1, (p - 0.35) / 0.55));

      card.style.setProperty('--crack-o', crack.toFixed(3));
      card.style.setProperty('--shake-x', `${shake.toFixed(2)}px`);
      card.style.setProperty('--flap-p', flap.toFixed(3));
      card.style.setProperty('--char-o', charP > 0 ? Math.min(1, charP * 2.2).toFixed(3) : '0');
      card.style.setProperty('--char-s', (0.85 + charP * 0.27).toFixed(3));
      card.style.setProperty('--char-y', `${(18 - charP * 28).toFixed(2)}px`);
      card.style.setProperty('--scrap-p', scrapP.toFixed(3));
      card.style.setProperty('--scrap-o', scrapP > 0 && scrapP < 1 ? '1' : '0');
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="editorial-section" id="vision">
      {/* Overlapping 4-Card Feature Stack */}
      <div className="slant-strip">
        <div className="section-inner">
          <div className="stack-cards" role="list">
            {SLANT_FEATURES.map((item, idx) => {
              const isActive = activeFeature === idx;
              return (
                <article
                  key={item.num}
                  role="listitem"
                  tabIndex={0}
                  className={`stack-card ${item.themeClass}${
                    isActive ? ' is-active' : ''
                  }`}
                  style={{ zIndex: idx + 1 }}
                  onPointerEnter={() => setActiveFeature(idx)}
                  onFocus={() => setActiveFeature(idx)}
                  onClick={() => setActiveFeature(idx)}
                >
                  <div className="stack-card__top">
                    <h3>{item.title}</h3>
                    {isActive && (
                      <div className="stack-card__ring" aria-hidden="true">
                        <svg viewBox="0 0 100 100">
                          <defs>
                            <linearGradient id={`metal-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                              <stop offset="45%" stopColor="#8a827c" stopOpacity="0.8" />
                              <stop offset="100%" stopColor="#1c1716" stopOpacity="0.95" />
                            </linearGradient>
                          </defs>
                          <ellipse
                            cx="50"
                            cy="50"
                            rx="36"
                            ry="18"
                            fill="none"
                            stroke={`url(#metal-${idx})`}
                            strokeWidth="12"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="stack-card__desc">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Editorial 2-Page Spread */}
      <div className="spread-wrap">
        <div className="section-inner spread-grid">
          <div className="spread-left">
            <div ref={cardRef} className="tear-card">
              <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
                <defs>
                  <clipPath id="tear-left-clip" clipPathUnits="objectBoundingBox">
                    <polygon points="0,0 0.52,0 0.46,0.18 0.54,0.34 0.45,0.52 0.53,0.7 0.47,0.86 0.51,1 0,1" />
                  </clipPath>
                  <clipPath id="tear-right-clip" clipPathUnits="objectBoundingBox">
                    <polygon points="0.52,0 1,0 1,1 0.51,1 0.47,0.86 0.53,0.7 0.45,0.52 0.54,0.34 0.46,0.18" />
                  </clipPath>
                </defs>
              </svg>

              {/* Layer 1: Card background & torn hole */}
              <div className="tear-card__hole" aria-hidden="true" />

              {/* Layer 2: Character clipped inside torn hole */}
              <img
                className="tear-card__char"
                src={portfolio.profile.avatar}
                alt={`${portfolio.profile.firstName} ${portfolio.profile.lastName} Avatar`}
              />

              {/* Layer 3: Jagged crack & two curling paper flaps */}
              <div className="tear-card__flap tear-card__flap--left" aria-hidden="true" />
              <div className="tear-card__flap tear-card__flap--right" aria-hidden="true" />
              <svg className="tear-card__crack" viewBox="0 0 120 150" aria-hidden="true">
                <polyline
                  points="62,0 55,27 65,51 54,78 64,105 56,129 61,150"
                  fill="none"
                  stroke="#1b1a1a"
                  strokeWidth="2.5"
                />
              </svg>

              {/* Falling paper scraps */}
              <span className="tear-scrap tear-scrap--1" aria-hidden="true" />
              <span className="tear-scrap tear-scrap--2" aria-hidden="true" />
              <span className="tear-scrap tear-scrap--3" aria-hidden="true" />
              <span className="tear-scrap tear-scrap--4" aria-hidden="true" />
            </div>
            <span className="spread-num">02</span>
            <h2 className="spread-title">My Vision</h2>
            <p className="spread-copy">{portfolio.vision}</p>
          </div>

          <div className="spread-right">
            {VISION_POINTS.map((pt) => (
              <div key={pt.num} className="spread-point">
                <span className="spread-point__num">{pt.num}</span>
                <div>
                  <h3>{pt.title}</h3>
                  <p>{pt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
