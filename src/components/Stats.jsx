import { portfolio } from '../data/portfolioData';

export default function Stats({ visible }) {
  return (
    <ul className={`stats${visible ? ' in' : ''}`}>
      {portfolio.stats.map(({ value, label }) => (
        <li key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
