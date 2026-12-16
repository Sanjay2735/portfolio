import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolioData';

const EXPERTISE_ICONS = ['⌘', '⚙', '⛁', '◈'];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'DISCOVER',
    desc: 'Analyze requirements, prepare BRD/SRS docs, and map user workflows.',
  },
  {
    num: '02',
    title: 'DESIGN',
    desc: 'Create Figma wireframes and clean component architectures.',
  },
  {
    num: '03',
    title: 'DEVELOP',
    desc: 'Build full-stack features with React, Node.js, Express, and MongoDB.',
  },
  {
    num: '04',
    title: 'DELIVER',
    desc: 'Write test cases, debug APIs, and deploy to Vercel & Render.',
  },
];

export default function ExpertiseProcessSection() {
  const { degree, college, year } = portfolio.education;
  const processRef = useRef(null);
  const [processVisible, setProcessVisible] = useState(false);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [mobileTab, setMobileTab] = useState(0);

  const mobileTabs = [
    ...portfolio.expertise.map((item, idx) => ({
      id: item.title.toLowerCase(),
      label: item.title,
      icon: EXPERTISE_ICONS[idx % EXPERTISE_ICONS.length],
      heading: item.title,
      content: <p>{item.items}</p>,
    })),
    {
      id: 'experience',
      label: 'Experience',
      icon: '💼',
      heading: 'Experience',
      content: portfolio.experience.map((exp) => (
        <div key={exp.role + exp.company} className="resume-entry">
          <strong>{exp.role}</strong> — {exp.company} ({exp.duration})
          <p>{exp.work}</p>
        </div>
      )),
    },
    {
      id: 'education',
      label: 'Education',
      icon: '🎓',
      heading: 'Education',
      content: (
        <div className="resume-entry">
          <strong>{degree}</strong> — {college}
          {year ? <p>Class of {year}</p> : null}
        </div>
      ),
    },
  ];

  useEffect(() => {
    const el = processRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProcessVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProcessVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="about-section" id="expertise">
      <div className="section-inner about-grid">
        {/* Left Column: Expertise */}
        <div className="expertise-col">
          <h2 className="section-heading">EXPERTISE</h2>
          <ul className="expertise-list">
            {portfolio.expertise.map((item, idx) => (
              <li key={item.title} className="expertise-item">
                <span className="expertise-icon" aria-hidden="true">
                  {EXPERTISE_ICONS[idx % EXPERTISE_ICONS.length]}
                </span>
                <div>
                  <h3>{item.title.toUpperCase()}</h3>
                  <p>{item.items}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Experience & Education */}
        <div className="process-col">
          <div className="resume-blocks">
            <div className="resume-block">
              <h3 className="resume-block__label">EXPERIENCE</h3>
              {portfolio.experience.map((exp) => (
                <div key={exp.role + exp.company} className="resume-entry">
                  <strong>{exp.role}</strong> — {exp.company} ({exp.duration})
                  <p>{exp.work}</p>
                </div>
              ))}
            </div>

            <div className="resume-block">
              <h3 className="resume-block__label">
                {portfolio.certifications.length > 0
                  ? 'EDUCATION & CERTIFICATIONS'
                  : 'EDUCATION'}
              </h3>
              <div className="resume-entry">
                <strong>{degree}</strong> — {college}
                {year ? <p>Class of {year}</p> : null}
              </div>
              {portfolio.certifications.length > 0 && (
                <div className="resume-entry">
                  <p>{portfolio.certifications.join(' • ')}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Redesigned My Process Pinwheel Section */}
      <div
        ref={processRef}
        className={`pinwheel-process${processVisible ? ' is-visible' : ''}`}
      >
        <div className="pinwheel-halfcircle" aria-hidden="true" />
        <div className="pinwheel-glow" aria-hidden="true" />
        <div className="section-inner">
          <h2 className="pinwheel-heading">MY PROCESS</h2>

          <div className="pinwheel-layout">
            {/* Left steps: 01 & 02 */}
            <div className="pinwheel-side pinwheel-side--left">
              {PROCESS_STEPS.slice(0, 2).map((step, idx) => (
                <div
                  key={step.num}
                  className={`pinwheel-text pinwheel-text--left${
                    hoveredStep === idx ? ' is-hovered' : ''
                  }`}
                  style={{ '--pw-i': idx }}
                  onPointerEnter={() => setHoveredStep(idx)}
                  onPointerLeave={() => setHoveredStep(null)}
                >
                  <h3 className={idx === 1 ? 'is-orange' : ''}>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Center 4 interlocking pinwheel tiles */}
            <div className="pinwheel-tiles">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className={`pinwheel-tile pinwheel-tile--${idx + 1}${
                    hoveredStep === idx ? ' is-hovered' : ''
                  }`}
                  style={{ '--pw-i': idx }}
                  onPointerEnter={() => setHoveredStep(idx)}
                  onPointerLeave={() => setHoveredStep(null)}
                >
                  <span>{step.num}</span>
                </div>
              ))}
            </div>

            {/* Right steps: 03 & 04 */}
            <div className="pinwheel-side pinwheel-side--right">
              {PROCESS_STEPS.slice(2, 4).map((step, idx) => {
                const realIdx = idx + 2;
                return (
                  <div
                    key={step.num}
                    className={`pinwheel-text pinwheel-text--right${
                      hoveredStep === realIdx ? ' is-hovered' : ''
                    }`}
                    style={{ '--pw-i': realIdx }}
                    onPointerEnter={() => setHoveredStep(realIdx)}
                    onPointerLeave={() => setHoveredStep(null)}
                  >
                    <h3 className={idx === 0 ? 'is-orange' : ''}>
                      {step.title}
                    </h3>
                    <p>{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
