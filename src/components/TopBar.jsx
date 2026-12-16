import { portfolio } from '../data/portfolioData';

export default function TopBar({ onReplay }) {
  return (
    <header className="top">
      <p className="top__role">{portfolio.profile.tagline.toUpperCase()}</p>
      <div className="top__right">
        <span className="top__avail">
          {portfolio.profile.status.toUpperCase()} <b>+</b>
        </span>
        <button className="replay" type="button" onClick={onReplay}>
          REPLAY
        </button>
      </div>
    </header>
  );
}
