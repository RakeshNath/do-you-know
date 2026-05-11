import content from '../../constants/content.json';

const { createQuizPage } = content;

function CreateQuizPage() {
  return (
    <section className="page page-home">
      <div className="landing-shell">
        <section className="hero-card">
          <p className="eyebrow">HOST TOOLS</p>
          <h1>{createQuizPage.title}</h1>
          <p className="hero-copy">{createQuizPage.copy}</p>
        </section>
      </div>
    </section>
  );
}

export default CreateQuizPage;