import { portfolio } from '../data/portfolioData';

export default function FooterSection() {
  const { email, phone, linkedin, github } = portfolio.contact;

  return (
    <footer className="site-footer" id="contact">
      <div className="section-inner footer-inner">
        <div>
          <h2 className="footer-title">LET&apos;S CONNECT</h2>
          <p className="footer-sub">{portfolio.profile.status}</p>
        </div>

        <div className="footer-links">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
