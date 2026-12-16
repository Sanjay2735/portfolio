import { portfolio } from '../data/portfolioData';

export default function Intro({ visible }) {
  return (
    <section className={`intro${visible ? ' in' : ''}`}>
      <h2>{portfolio.profile.role.toUpperCase()}</h2>
      <p>{portfolio.profile.intro}</p>
    </section>
  );
}
