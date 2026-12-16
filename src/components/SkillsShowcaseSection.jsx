import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolioData';

const LANGUAGES = [
  { name: 'Java', pct: 85 },
  { name: 'JavaScript', pct: 90 },
  { name: 'Python', pct: 75 },
];

const TECH_TOOLS = ['React.js', 'Node.js', 'MongoDB', 'Figma', 'Git & GitHub', 'Vercel'];
const AI_TOOLS = ['Google Gemini', 'ChatGPT'];

const ROWS = [
  { id: 'languages', num: '1.', title: 'LANGUAGES', icon: 'code' },
  { id: 'stack', num: '2.', title: 'SOFTWARE & STACK', icon: 'layers' },
  { id: 'ai', num: '3.', title: 'AI TOOLS', icon: 'spark' },
];

function TileIcon({ type }) {
  if (type === 'code') {
    return (
      <svg viewBox="0 0 64 64" className="tools-tile__svg" aria-hidden="true">
        <polyline points="24 20 12 32 24 44" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="40 20 52 32 40 44" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="36" y1="16" x2="28" y2="48" stroke="#FC6903" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'layers') {
    return (
      <svg viewBox="0 0 64 64" className="tools-tile__svg" aria-hidden="true">
        <polygon points="32 10 54 22 32 34 10 22" fill="none" stroke="#FC6903" strokeWidth="3.5" strokeLinejoin="round" />
        <polyline points="10 32 32 44 54 32" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
        <polyline points="10 42 32 54 54 42" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="tools-tile__svg" aria-hidden="true">
      <circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <path d="M32 18 L36 28 L46 32 L36 36 L32 46 L28 36 L18 32 L28 28 Z" fill="#FC6903" />
    </svg>
  );
}

export default function SkillsShowcaseSection() {
  const blockRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeRow, setActiveRow] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = blockRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActiveRow((prev) => (prev + 1) % ROWS.length);
    }, 3000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="skills-showcase" id="skills">
      {/* Redesigned Tools Used Block */}
      <div
        ref={blockRef}
        className={`tools-used${visible ? ' is-visible' : ''}`}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="tools-used__orange-panel" aria-hidden="true" />
        <div className="section-inner tools-used__grid">
          {/* Left Column */}
          <div className="tools-used__left">
            <div className="tools-used__bg-word" aria-hidden="true">
              TOOLS
            </div>
            <div className="tools-used__glow" aria-hidden="true" />
            <div className="tools-used__eyebrow">
              <span className="tools-used__eyebrow-line" aria-hidden="true" />
              <span>MY TOOLKIT</span>
            </div>
            <h2 className="tools-used__heading">
              <span className="tools-used__mask">
                <span className="tools-used__word">Tools</span>
              </span>
              <span className="tools-used__mask">
                <span className="tools-used__word tools-used__word--2 is-orange">
                  Used
                </span>
              </span>
            </h2>
            <p className="tools-used__intro">
              Core languages, full-stack frameworks, and AI tools I use to
              build fast, reliable web applications.
            </p>
            <div className="tools-used__counters">
              {[
                { count: LANGUAGES.length, label: 'Languages', rowIdx: 0 },
                { count: TECH_TOOLS.length, label: 'Stack tools', rowIdx: 1 },
                { count: AI_TOOLS.length, label: 'AI tools', rowIdx: 2 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={`tools-used__counter${
                    activeRow === item.rowIdx ? ' is-active' : ''
                  }`}
                  onClick={() => {
                    setPaused(true);
                    setActiveRow(item.rowIdx);
                  }}
                >
                  <strong>{visible ? item.count : 0}</strong>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Middle Column: 3 Numbered Rows */}
          <div className="tools-used__rows">
            {ROWS.map((row, idx) => {
              const isActive = activeRow === idx;
              return (
                <div
                  key={row.id}
                  tabIndex={0}
                  className={`tools-row${isActive ? ' is-active' : ''}`}
                  style={{ '--tu-i': idx }}
                  onPointerEnter={() => setActiveRow(idx)}
                  onFocus={() => {
                    setPaused(true);
                    setActiveRow(idx);
                  }}
                  onClick={() => setActiveRow(idx)}
                >
                  <div className="tools-row__bar">
                    <span>{row.num}</span> {row.title}
                  </div>

                  {row.id === 'languages' && (
                    <div className="tools-row__langs">
                      {LANGUAGES.map(({ name, pct }) => (
                        <div key={name} className="tools-lang">
                          <div className="tools-lang__top">
                            <span>{name}</span>
                            <span>{pct}%</span>
                          </div>
                          <div className="tools-lang__track">
                            <div
                              className="tools-lang__fill"
                              style={{
                                transform: `scaleX(${visible ? pct / 100 : 0})`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {row.id === 'stack' && (
                    <p className="tools-row__text">{TECH_TOOLS.join(' • ')}</p>
                  )}

                  {row.id === 'ai' && (
                    <p className="tools-row__text">
                      {AI_TOOLS.join(' • ')} — enhancing productivity &amp;
                      automated workflows.
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: 3 Rounded Dark Tiles */}
          <div className="tools-used__tiles">
            {ROWS.map((row, idx) => {
              const isActive = activeRow === idx;
              return (
                <button
                  key={row.id}
                  type="button"
                  className={`tools-tile${isActive ? ' is-active' : ''}`}
                  style={{ '--tu-i': idx }}
                  onClick={() => setActiveRow(idx)}
                  aria-label={row.title}
                >
                  <TileIcon type={row.icon} />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Redesigned Core Skills ("Market Position Overview" layout) */}
      <div className={`core-skills${visible ? ' is-visible' : ''}`}>
        <div className="section-inner core-skills__grid">
          <div className="core-skills__left">
            <h2 className="core-skills__heading">
              <span>Core</span>
              <span className="is-orange">Skills</span>
            </h2>
            <p className="core-skills__sub">FULL-STACK CAPABILITIES</p>
            <p className="core-skills__desc">
              Technologies and engineering practices I use to ship reliable web
              applications.
            </p>
            <a className="core-skills__btn" href="#projects">
              View Projects ↓
            </a>
          </div>

          <div className="core-skills__cards">
            {portfolio.coreSkills.map((skill, idx) => (
              <article
                key={skill.name}
                tabIndex={0}
                className="core-skill-card"
                style={{ '--cs-i': idx }}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    '--mx',
                    `${e.clientX - r.left}px`
                  );
                  e.currentTarget.style.setProperty(
                    '--my',
                    `${e.clientY - r.top}px`
                  );
                }}
              >
                <div className="core-skill-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                  </svg>
                </div>
                <h3>{skill.name}</h3>
                <p>{skill.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
