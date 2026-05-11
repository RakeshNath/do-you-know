import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import config from '../../config/config';
import content from '../../constants/content.json';
import { Button } from '../ui';

const { loginForm } = content;

function LoginForm({ className = '' }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const formClass = className ? `login-form ${className}` : 'login-form';

  const handleSubmit = (event) => {
    event.preventDefault();

    if (email === config.demoEmail && password === config.demoPassword) {
      login({ email, role: 'host' });
      setStatus({
        type: 'success',
        message: loginForm.messages.success,
      });
      navigate('/dashboard');
      return;
    }

    setStatus({
      type: 'error',
      message: loginForm.messages.error,
    });
  };

  const applyDemoCredentials = () => {
    setEmail(config.demoEmail);
    setPassword(config.demoPassword);
    setStatus({ type: 'idle', message: '' });
  };

  return (
    <>
      <form className={formClass} onSubmit={handleSubmit}>
        <label htmlFor="email">{loginForm.emailLabel}</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder={loginForm.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="password">{loginForm.passwordLabel}</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder={loginForm.passwordPlaceholder}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <Button type="submit" variant="primary" block>
          {loginForm.loginButton}
        </Button>
      </form>

      <Button type="button" variant="secondary" block onClick={applyDemoCredentials}>
        {loginForm.autofillButton}
      </Button>

      {status.type !== 'idle' && (
        <p className={`login-status login-status-${status.type}`} role="status" aria-live="polite">
          {status.message}
        </p>
      )}

      <div className="demo-credentials" aria-label={loginForm.demoCredentials.ariaLabel}>
        <p>{loginForm.demoCredentials.title}</p>
        <p>
          {loginForm.demoCredentials.emailPrefix} <strong>{config.demoEmail}</strong>
        </p>
        <p>
          {loginForm.demoCredentials.passwordPrefix} <strong>{config.demoPassword}</strong>
        </p>
      </div>
    </>
  );
}

export default LoginForm;
