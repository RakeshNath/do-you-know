import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import ProfileDropdown from '../navigation/ProfileDropdown';
import config from '../../config/config';
import content from '../../constants/content.json';

const { layout, authLayout } = content;

function AppLayout() {
  const { user, isAuthenticated } = useAuth();

  // Use authLayout content when authenticated, otherwise use layout content
  const activeContent = isAuthenticated ? authLayout : layout;

  return (
    <div className="app-template">
      <header className="title-pane">
        <div className="title-pane-inner">
          <div className="title-brand-row">
            <img className="brand-logo" src={config.logoPath} alt="Do You Know logo" />
            <div className="title-text">
              <p className="brand-kicker">{activeContent.brandKicker}</p>
              <h1>{activeContent.title}</h1>
              <p>{activeContent.subtitle}</p>
              {user && <p className="auth-user-copy">Signed in as {user.email}</p>}
            </div>
          </div>
        </div>
      </header>

      <nav className="menu-pane" aria-label={activeContent.menuAriaLabel}>
        <div className="menu-pane-inner">
          {isAuthenticated ? (
            <>
              <div className="auth-menu-left">
                <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')} end>
                  {authLayout.menu.dashboard}
                </NavLink>
                <NavLink to="/dashboard/create" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}>
                  {authLayout.menu.createQuiz}
                </NavLink>
                <NavLink to="/dashboard/active" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}>
                  {authLayout.menu.activeGames}
                </NavLink>
              </div>
              <ProfileDropdown />
            </>
          ) : (
            <>
              <NavLink to="/" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')} end>
                {layout.menu.home}
              </NavLink>
              <NavLink to="/join" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}>
                {layout.menu.join}
              </NavLink>
              <NavLink to="/host" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}>
                {layout.menu.host}
              </NavLink>
              <NavLink to="/help" className={({ isActive }) => (isActive ? 'menu-link active' : 'menu-link')}>
                {layout.menu.help}
              </NavLink>
            </>
          )}
        </div>
      </nav>

      <main className="main-pane">
        <Outlet />
      </main>

      <footer className="footer-pane">
        <div className="footer-pane-inner">
          <p>{activeContent.footer.title}</p>
          <p>{activeContent.footer.subtitle}</p>
        </div>
      </footer>
    </div>
  );
}

export default AppLayout;
