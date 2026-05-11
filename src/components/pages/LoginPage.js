import { Link } from 'react-router-dom';
import LoginForm from '../forms/LoginForm';
import content from '../../constants/content.json';

const { hostPage } = content;

function LoginPage() {
  return (
    <section className="page page-login">
      <section className="login-card">
        <h2>{hostPage.title}</h2>
        <p className="login-copy">{hostPage.copy}</p>

        <LoginForm />

        <p className="login-footer">
          {hostPage.footerPrefix} <Link to="/">{hostPage.footerLink}</Link>
        </p>
      </section>
    </section>
  );
}

export default LoginPage;
