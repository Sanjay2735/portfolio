import { portfolio } from '../data/portfolioData';

export default function NameReveal({ revealed }) {
  const { firstName, lastName, greeting } = portfolio.profile;
  const lines = [
    { text: firstName, className: 'name__line name__line--black', row: 0 },
    { text: lastName, className: 'name__line name__line--orange', row: 1 },
  ];

  return (
    <div className="name-wrap">
      <p className={`hello${revealed ? ' in' : ''}`}>{greeting}</p>
      <h1
        className={`name${revealed ? ' in' : ''}`}
        aria-label={`${firstName} ${lastName}`}
      >
        {lines.map(({ text, className, row }) => (
          <span key={text} className={className}>
            {[...text].map((ch, i) => (
              <span
                key={`${row}-${i}`}
                className="ch"
                style={{ '--i': i + row * 6 }}
              >
                {ch}
              </span>
            ))}
          </span>
        ))}
      </h1>
    </div>
  );
}
