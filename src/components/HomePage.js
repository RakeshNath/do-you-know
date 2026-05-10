import LoginForm from './LoginForm';
import { Button } from './ui';
import content from '../constants/content.json';

const { home } = content;

function HomePage() {
  return (
    <div className="page page-home">
      <div className="ambient-shape ambient-shape-one" />
      <div className="ambient-shape ambient-shape-two" />

      <div className="landing-shell">
        <section className="hero-card">
          <p className="eyebrow">{home.hero.eyebrow}</p>
          <h1>{home.hero.title}</h1>
          <p className="hero-copy">{home.hero.copy}</p>

          <div className="hero-actions">
            <Button to="/login" variant="primary">
              {home.hero.primaryCta}
            </Button>
            <Button type="button" variant="secondary">
              {home.hero.secondaryCta}
            </Button>
          </div>
        </section>

        <section className="info-section" aria-label={home.offers.ariaLabel} id="offers">
          <h2>{home.offers.title}</h2>
          <div className="offer-grid">
            {home.offers.items.map((item) => (
              <article key={item.title} className="offer-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="info-section" aria-label={home.howItWorks.ariaLabel}>
          <h2>{home.howItWorks.title}</h2>
          <ol className="steps-list">
            {home.howItWorks.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="quick-login-section" id="login">
          <div className="quick-login-copy">
            <p className="eyebrow">{home.quickLogin.eyebrow}</p>
            <h2>{home.quickLogin.title}</h2>
            <p>{home.quickLogin.copy}</p>
          </div>
          <div className="quick-login-card">
            <LoginForm className="compact-login-form" />
          </div>
        </section>

        <section className="cta-band" aria-label={home.cta.ariaLabel}>
          <h2>{home.cta.title}</h2>
          <p>{home.cta.copy}</p>
          <Button to="/login" variant="primary">
            {home.cta.button}
          </Button>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
