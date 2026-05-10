import LoginForm from './LoginForm';
import { Button } from './ui';

const OFFER_ITEMS = [
  {
    title: 'Live Quiz Rooms',
    detail:
      'Host energizing quiz sessions with music cues, countdown timers, and instant scoreboards.',
  },
  {
    title: 'Question Library',
    detail:
      'Build reusable question banks by topic, difficulty, and language for faster quiz setup.',
  },
  {
    title: 'Player Analytics',
    detail:
      'Track participation trends, accuracy heatmaps, and leaderboard consistency for every event.',
  },
  {
    title: 'Classroom & Team Mode',
    detail:
      'Run quizzes for schools, hiring drives, training cohorts, and team-building sessions.',
  },
];

const STEPS = [
  'Create your quiz in minutes using templates or custom questions.',
  'Share the game PIN and let players join from any device.',
  'Launch live rounds and watch rankings update in real-time.',
  'Review reports and replay missed questions for better learning outcomes.',
];

function HomePage() {
  return (
    <div className="page page-home">
      <div className="ambient-shape ambient-shape-one" />
      <div className="ambient-shape ambient-shape-two" />

      <div className="landing-shell">
        <section className="hero-card">
          <p className="eyebrow">DO YOU KNOW</p>
          <h1>Fast quizzes. Live energy. Zero boredom.</h1>
          <p className="hero-copy">
            Build playful quizzes, host live game rooms, and track leaderboards
            in real-time.
          </p>

          <div className="hero-actions">
            <Button to="/login" variant="primary">
              Join a quiz
            </Button>
            <Button type="button" variant="secondary">
              Host a game
            </Button>
          </div>
        </section>

        <section className="info-section" aria-label="What this quiz service offers" id="offers">
          <h2>What this quiz platform offers</h2>
          <div className="offer-grid">
            {OFFER_ITEMS.map((item) => (
              <article key={item.title} className="offer-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="info-section" aria-label="How it works">
          <h2>How it works</h2>
          <ol className="steps-list">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="quick-login-section" id="login">
          <div className="quick-login-copy">
            <p className="eyebrow">LOGIN SECTION</p>
            <h2>Start quickly with demo access</h2>
            <p>
              Use the sample credentials to test flows while you wire backend
              authentication.
            </p>
          </div>
          <div className="quick-login-card">
            <LoginForm className="compact-login-form" />
          </div>
        </section>

        <section className="cta-band" aria-label="Final call to action">
          <h2>Ready to run your first live quiz?</h2>
          <p>
            Create a game room, invite players, and turn every session into a
            high-energy learning challenge.
          </p>
          <Button to="/login" variant="primary">
            Go to dedicated login page
          </Button>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
