import { NavLink, Outlet } from 'react-router-dom';

function StandardLayout() {
  return (
    <div className="app-template">
      <header className="title-pane">
        <div className="title-pane-inner">
          <p className="brand-kicker">QUIZ PORTAL</p>
          <h1>Do You Know</h1>
          <p>Play, host, and track quizzes in one place.</p>
        </div>
      </header>

      <nav className="menu-pane" aria-label="Main menu">
        <div className="menu-pane-inner">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')} end>
            Home
          </NavLink>
          <NavLink to="/login" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}>
            Login
          </NavLink>
          <a className="menu-link" href="#offers">
            Offers
          </a>
        </div>
      </nav>

      <main className="main-pane">
        <Outlet />
      </main>

      <footer className="footer-pane">
        <div className="footer-pane-inner">
          <p>Do You Know Quiz Service</p>
          <p>Designed for classrooms, teams, events, and communities.</p>
        </div>
      </footer>
    </div>
  );
}

export default StandardLayout;
