import { Link } from 'react-router-dom';
import LoginForm from './LoginForm';

function LoginPage() {
  return (
    <section className="page page-login">
      <section className="login-card">
        <h2>Welcome back</h2>
        <p className="login-copy">
          Sign in to continue your quiz streak. Demo credentials are included
          below for local setup.
        </p>

        <LoginForm />

        <p className="login-footer">
          New here? <Link to="/">Back to home</Link>
        </p>
      </section>
    </section>
  );
}

export default LoginPage;
