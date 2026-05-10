import { NavLink, Outlet } from 'react-router-dom';
import content from '../constants/content.json';

const { layout } = content;

function StandardLayout() {
  return (
    <div className="app-template">
      <header className="title-pane">
        <div className="title-pane-inner">
          <p className="brand-kicker">{layout.brandKicker}</p>
          <h1>{layout.title}</h1>
          <p>{layout.subtitle}</p>
        </div>
      </header>

      <nav className="menu-pane" aria-label={layout.menuAriaLabel}>
        <div className="menu-pane-inner">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')} end>
            {layout.menu.home}
          </NavLink>
          <NavLink to="/login" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}>
            {layout.menu.login}
          </NavLink>
          <a className="menu-link" href="#offers">
            {layout.menu.offers}
          </a>
        </div>
      </nav>

      <main className="main-pane">
        <Outlet />
      </main>

      <footer className="footer-pane">
        <div className="footer-pane-inner">
          <p>{layout.footer.title}</p>
          <p>{layout.footer.subtitle}</p>
        </div>
      </footer>
    </div>
  );
}

export default StandardLayout;
