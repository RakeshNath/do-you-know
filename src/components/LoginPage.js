import { Link } from 'react-router-dom';
import LoginForm from './LoginForm';
import content from '../constants/content.json';

const { loginPage } = content;

function LoginPage() {
  return (
    <section className="page page-login">
      <section className="login-card">
        <h2>{loginPage.title}</h2>
        <p className="login-copy">{loginPage.copy}</p>

        <LoginForm />

        <p className="login-footer">
          {loginPage.footerPrefix} <Link to="/">{loginPage.footerLink}</Link>
        </p>
      </section>
    </section>
  );
}

export default LoginPage;
