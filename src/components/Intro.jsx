import { portfolio } from '../data/portfolioData';

export default function Intro({ visible }) {
  return (
    <section className={`intro${visible ? ' in' : ''}`}>
      <p className="intro__mobile-name">
        {portfolio.profile.firstName} {portfolio.profile.lastName}
      </p>
      <h2>{portfolio.profile.role.toUpperCase()}</h2>
      <p>{portfolio.profile.intro}</p>
    </section>
  );
}
