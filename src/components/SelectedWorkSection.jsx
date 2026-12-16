import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolioData';

const CARD_THEMES = [
  'linear-gradient(145deg, #2b140c 0%, #8e2a02 55%, #fc6903 100%)',
  'linear-gradient(145deg, #1b1210 0%, #592412 55%, #a53200 100%)',
  'linear-gradient(145deg, #23120c 0%, #7a2606 55%, #fc6903 100%)',
];

export default function SelectedWorkSection() {
  const projects = portfolio.projects;
  const total = projects.length;
  const [active, setActive] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lockDirRef = useRef(null);

  const goTo = useCallback(
    (index) => {
      setActive(((index % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (isPaused || isDragging) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2000);
    return () => clearInterval(id);
  }, [isPaused, isDragging, total]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lockDirRef.current = null;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    if (!lockDirRef.current) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      lockDirRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (lockDirRef.current === 'x') {
      setDragX(dx);
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    if (lockDirRef.current === 'x') {
      if (dragX < -50) {
        goTo(active + 1);
      } else if (dragX > 50) {
        goTo(active - 1);
      }
    }
    lockDirRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  const handlePointerCancel = () => {
    lockDirRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <section className="work-section" id="projects">
      <div className="section-inner">
        <div className="work-header">
          <h2 className="section-heading section-heading--light">
            SELECTED WORK
          </h2>
          <a
            className="work-all-link"
            href={portfolio.contact.github}
            target="_blank"
            rel="noreferrer"
          >
            VIEW ALL PROJECTS <span aria-hidden="true">→</span>
          </a>
        </div>

        <div
          className={`coverflow${isDragging ? ' is-dragging' : ''}`}
          tabIndex={0}
          role="region"
          aria-label="Selected Work 3D Carousel"
          onKeyDown={handleKeyDown}
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div className="coverflow__stage">
            {projects.map((project, idx) => {
              let offset = idx - active;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              const dragShift = isDragging ? dragX * 0.25 : 0;
              const tx = `calc(${offset * 118}% + ${dragShift}px)`;
              const ry = offset * -32;
              const sc = isCenter ? 1 : 0.86;
              const op = isCenter ? 1 : Math.abs(offset) <= 1 ? 0.85 : 0;

              return (
                <article
                  key={project.title}
                  className={`coverflow__card${isCenter ? ' is-center' : ''}`}
                  style={{
                    transform: `translateX(${tx}) rotateY(${ry}deg) scale(${sc})`,
                    opacity: op,
                    zIndex: isCenter ? 3 : 2,
                  }}
                  onClick={() => !isCenter && goTo(idx)}
                >
                  <div
                    className="coverflow__visual"
                    style={
                      project.image
                        ? undefined
                        : { background: CARD_THEMES[idx % CARD_THEMES.length] }
                    }
                  >
                    {project.image ? (
                      <img src={project.image} alt={project.title} />
                    ) : (
                      <div className="coverflow__placeholder">
                        <span className="coverflow__num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="coverflow__stack">{project.stack}</span>
                      </div>
                    )}
                  </div>

                  <div className="coverflow__body">
                    <h3 className="coverflow__title">
                      {project.title.toUpperCase()}
                    </h3>
                    <p className="coverflow__type">{project.type}</p>

                    {isCenter && (
                      <div className="coverflow__details">
                        <p className="coverflow__desc">{project.description}</p>
                        <a
                          href={portfolio.contact.github}
                          target="_blank"
                          rel="noreferrer"
                          className="work-link work-link--accent"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Source Code ↗
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="coverflow__controls">
            <button
              type="button"
              className="coverflow__nav"
              onClick={() => goTo(active - 1)}
              aria-label="Previous project"
            >
              ←
            </button>
            <div className="coverflow__dots">
              {projects.map((p, idx) => (
                <button
                  key={p.title}
                  type="button"
                  className={`coverflow__dot${idx === active ? ' is-active' : ''}`}
                  onClick={() => goTo(idx)}
                  aria-label={`Show ${p.title}`}
                />
              ))}
            </div>
            <button
              type="button"
              className="coverflow__nav"
              onClick={() => goTo(active + 1)}
              aria-label="Next project"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
