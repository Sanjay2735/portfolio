const DELIVERABLES = [
  'Multi-Tenant SaaS Architecture (MERN)',
  'RESTful APIs & JWT / HTTP-Only Cookie Auth',
  'MongoDB Atlas, MySQL & Supabase Databases',
  'Figma Wireframes, BRD/SRS & Test Cases',
  'Gemini AI Integration & CSV Analytics',
  'CI/CD Deployment on Vercel & Render',
];

const FOCUS_AREAS = ['SAAS', 'REST APIS', 'AI APPS', 'JAVA OOP', 'UI / UX'];

export default function ServiceShowcaseSection() {
  return (
    <section className="service-showcase" id="services">
      <div className="section-inner">
        {/* Slanted Split Panel */}
        <div className="service-split">
          <div className="service-split__left">
            <span className="service-tag">WHAT I BUILD</span>
            <h2 className="section-heading section-heading--light">
              FULL-STACK &amp; API ENGINEERING
            </h2>
            <p className="service-split__desc">
              From requirements analysis and Figma wireframes to production
              React frontends and Node.js/Express backends.
            </p>
          </div>

          <div className="service-split__right">
            <h3>DELIVERABLES</h3>
            <ul>
              {DELIVERABLES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Radial Focus Arc */}
        <div className="focus-arc-wrap">
          <p className="focus-arc-title">DOMAINS &amp; FOCUS</p>
          <div className="focus-arc-row">
            {FOCUS_AREAS.map((area, idx) => (
              <div key={area} className="focus-node">
                <span className="focus-node__num">0{idx + 1}</span>
                <span className="focus-node__label">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
