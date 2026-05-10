import { useState } from 'react';
import { DEMO_CREDENTIALS } from '../constants/demoAuth';
import content from '../constants/content.json';
import { Button } from './ui';

const { loginForm } = content;

function LoginForm({ className = '' }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const formClass = className ? `login-form ${className}` : 'login-form';

  const handleSubmit = (event) => {
    event.preventDefault();

    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      setStatus({
        type: 'success',
        message: loginForm.messages.success,
      });
      return;
    }

    setStatus({
      type: 'error',
      message: loginForm.messages.error,
    });
  };

  const applyDemoCredentials = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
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
          {loginForm.demoCredentials.emailPrefix} <strong>{DEMO_CREDENTIALS.email}</strong>
        </p>
        <p>
          {loginForm.demoCredentials.passwordPrefix} <strong>{DEMO_CREDENTIALS.password}</strong>
        </p>
      </div>
    </>
  );
}

export default LoginForm;
