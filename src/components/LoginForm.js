import { useState } from 'react';
import { DEMO_CREDENTIALS } from '../constants/demoAuth';
import { Button } from './ui';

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
        message: 'Login success! You can now continue wiring your real backend auth.',
      });
      return;
    }

    setStatus({
      type: 'error',
      message: 'Invalid credentials. Use the demo credentials shown below.',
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
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <Button type="submit" variant="primary" block>
          Login
        </Button>
      </form>

      <Button type="button" variant="secondary" block onClick={applyDemoCredentials}>
        Autofill demo credentials
      </Button>

      {status.type !== 'idle' && (
        <p className={`login-status login-status-${status.type}`} role="status" aria-live="polite">
          {status.message}
        </p>
      )}

      <div className="demo-credentials" aria-label="Demo login credentials">
        <p>Demo login credentials</p>
        <p>
          Email: <strong>{DEMO_CREDENTIALS.email}</strong>
        </p>
        <p>
          Password: <strong>{DEMO_CREDENTIALS.password}</strong>
        </p>
      </div>
    </>
  );
}

export default LoginForm;
