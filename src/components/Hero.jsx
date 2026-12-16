import { useCallback, useEffect, useRef, useState } from 'react';
import TopBar from './TopBar';
import NameReveal from './NameReveal';
import PersonVideo from './PersonVideo';
import Intro from './Intro';
import Stats from './Stats';
import { portfolio } from '../data/portfolioData';
import './Hero.css';

const GLASS_CHIPS = ['React', 'Node.js', 'MongoDB'];
const TYPING_WORDS = ['React', 'Node.js', 'MongoDB', 'Java'];
const EMBERS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 5 + 3) % 96}%`,
  size: `${2 + (i % 4)}px`,
  delay: `${(i * 0.45).toFixed(2)}s`,
  duration: `${5 + (i % 4) * 1.4}s`,
}));

export default function Hero() {
  const heroRef = useRef(null);
  const hasLeftViewRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [walkPct, setWalkPct] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);

  const handleRevealTime = useCallback(() => {
    setRevealed(true);
  }, []);

  useEffect(() => {
    if (!revealed) {
      setDetailsVisible(false);
      return;
    }
    const timer = setTimeout(() => {
      setDetailsVisible(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [revealed]);

  const handleReplay = useCallback(() => {
    setRevealed(false);
    setDetailsVisible(false);
    setWalkPct(0);
    setReplayKey((k) => k + 1);
  }, []);

  // 10px mouse parallax on desktop background layers
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine) and (min-width: 769px)').matches) return;
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      document.documentElement.style.setProperty('--bg-px', `${(nx * 10).toFixed(2)}px`);
      document.documentElement.style.setProperty('--bg-py', `${(ny * 10).toFixed(2)}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (revealed) return;
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % TYPING_WORDS.length);
    }, 850);
    return () => clearInterval(id);
  }, [revealed]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio === 0) {
          hasLeftViewRef.current = true;
        } else if (hasLeftViewRef.current && entry.intersectionRatio >= 0.5) {
          hasLeftViewRef.current = false;
          handleReplay();
        }
      },
      { threshold: [0, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [handleReplay]);

  return (
    <main ref={heroRef} className="hero">
      {/* Soft blurred spotlight, drifting orange blobs, breathing glow, streaks, haze, burst, grain & vignette */}
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="hero__blobs" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
      </div>
      <div
        className="hero__glow-breath"
        style={{ opacity: (0.25 + (walkPct / 100) * 0.55).toFixed(2) }}
        aria-hidden="true"
      />
      <div className="hero__streaks" aria-hidden="true">
        <span className="hero__streak hero__streak--1" />
        <span className="hero__streak hero__streak--2" />
      </div>
      <div className="hero__haze" aria-hidden="true" />
      <div
        className={`hero__burst${revealed ? ' is-active' : ''}`}
        aria-hidden="true"
      />
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__vignette" aria-hidden="true" />
      <div className="hero__particles" aria-hidden="true">
        <span className="hero__particle hero__particle--1" />
        <span className="hero__particle hero__particle--2" />
        <span className="hero__particle hero__particle--3" />
        <span className="hero__particle hero__particle--4" />
      </div>
      <div className="hero__orbits" aria-hidden="true">
        <span className="hero__orbit hero__orbit--1" />
        <span className="hero__orbit hero__orbit--2" />
      </div>
      <div className="hero__embers" aria-hidden="true">
        {EMBERS.map((e) => (
          <span
            key={e.id}
            className="hero__ember"
            style={{
              left: e.left,
              width: e.size,
              height: e.size,
              animationDelay: e.delay,
              animationDuration: e.duration,
            }}
          />
        ))}
      </div>

      {/* Outlined PORTFOLIO & DEVELOPER marquees while walking, fade out on name reveal */}
      <div
        className={`hero__marquee${revealed ? ' is-hidden' : ''}`}
        aria-hidden="true"
      >
        <div className="hero__marquee-track">
          <span>PORTFOLIO</span>
          <span>PORTFOLIO</span>
          <span>PORTFOLIO</span>
        </div>
        <div className="hero__marquee-track hero__marquee-track--reverse">
          <span>DEVELOPER</span>
          <span>DEVELOPER</span>
          <span>DEVELOPER</span>
        </div>
      </div>

      <TopBar onReplay={handleReplay} />
      <NameReveal revealed={revealed} />
      <PersonVideo
        onRevealTime={handleRevealTime}
        onProgress={setWalkPct}
        replayKey={replayKey}
      />

      {/* Walk-phase bottom-left typing line & bottom-right loading counter */}
      <div
        className={`hero__walk-typing${revealed ? ' is-hidden' : ''}`}
        aria-hidden="true"
      >
        <span>STACK // </span>
        <strong>{TYPING_WORDS[wordIdx]}</strong>
        <span className="hero__cursor">_</span>
      </div>
      <div
        className={`hero__walk-loader${revealed ? ' is-hidden' : ''}`}
        aria-hidden="true"
      >
        <span className="hero__walk-pct">{walkPct}%</span>
        <div className="hero__walk-bar">
          <div
            className="hero__walk-bar-fill"
            style={{ transform: `scaleX(${walkPct / 100})` }}
          />
        </div>
      </div>

      {/* Far-left vertical social links */}
      <nav
        className={`hero__socials${detailsVisible ? ' in' : ''}`}
        aria-label="Social Links"
      >
        <a href={portfolio.contact.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </nav>

      {/* Left-center floating glass chips */}
      <div
        className={`hero__chips${detailsVisible ? ' in' : ''}`}
        aria-hidden="true"
      >
        {GLASS_CHIPS.map((chip, idx) => (
          <span
            key={chip}
            className="hero__chip"
            style={{ '--chip-i': idx }}
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Right-center CTA buttons */}
      <div className={`hero__ctas${detailsVisible ? ' in' : ''}`}>
        <a className="hero__cta hero__cta--primary" href="#projects">
          View Work
        </a>
        <a className="hero__cta hero__cta--outline" href="#contact">
          Contact Me
        </a>
      </div>

      <Intro visible={detailsVisible} />
      <Stats visible={detailsVisible} />
    </main>
  );
}
