import content from '../../constants/content.json';
import { useAuth } from '../../auth/AuthContext';

const { dashboardPage } = content;

function DashboardPage() {
  const { user } = useAuth();

  return (
    <section className="page page-home">
      <div className="landing-shell">
        <section className="hero-card">
          <p className="eyebrow">AUTH LANDING</p>
          <h1>{dashboardPage.title}</h1>
          <p className="hero-copy">{dashboardPage.copy}</p>
          {user && <p className="hero-copy">Logged in as {user.email} ({user.role})</p>}
        </section>
      </div>
    </section>
  );
}

export default DashboardPage;