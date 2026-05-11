import content from '../../constants/content.json';

const { helpPage } = content;

function HelpPage() {
  return (
    <section className="page page-home">
      <div className="landing-shell">
        <section className="hero-card">
          <p className="eyebrow">QUICK GUIDE</p>
          <h1>{helpPage.title}</h1>
          <p className="hero-copy">{helpPage.copy}</p>
        </section>

        <section className="info-section" aria-label={helpPage.forPlayersTitle}>
          <h2>{helpPage.forPlayersTitle}</h2>
          <ol className="steps-list">
            {helpPage.forPlayersSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="info-section" aria-label={helpPage.forHostsTitle}>
          <h2>{helpPage.forHostsTitle}</h2>
          <ol className="steps-list">
            {helpPage.forHostsSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}

export default HelpPage;
