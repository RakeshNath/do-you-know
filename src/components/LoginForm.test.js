import { fireEvent, render, screen } from '@testing-library/react';
import LoginForm from './LoginForm';
import { DEMO_CREDENTIALS } from '../constants/demoAuth';

test('shows error status for invalid credentials', () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'wrong@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'bad-pass' },
  });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/invalid credentials/i);
});

test('autofills demo credentials and logs in successfully', () => {
  render(<LoginForm className="compact-login-form" />);

  fireEvent.click(screen.getByRole('button', { name: /autofill demo credentials/i }));

  expect(screen.getByLabelText(/email/i)).toHaveValue(DEMO_CREDENTIALS.email);
  expect(screen.getByLabelText(/password/i)).toHaveValue(DEMO_CREDENTIALS.password);

  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/login success/i);
  expect(screen.getByLabelText(/demo login credentials/i)).toBeInTheDocument();
});
