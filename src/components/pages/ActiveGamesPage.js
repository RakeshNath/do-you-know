import content from '../../constants/content.json';

const { activeGamesPage } = content;

function ActiveGamesPage() {
  return (
    <section className="page page-home">
      <div className="landing-shell">
        <section className="hero-card">
          <p className="eyebrow">LIVE ROOMS</p>
          <h1>{activeGamesPage.title}</h1>
          <p className="hero-copy">{activeGamesPage.copy}</p>
        </section>
      </div>
    </section>
  );
}

export default ActiveGamesPage;