import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App';
import { AuthProvider } from '../../auth/AuthContext';
import { clearAuthenticatedUser } from '../../auth/authSession';
import LoginForm from './LoginForm';

beforeEach(() => {
  clearAuthenticatedUser();
});

test('shows error status for invalid credentials', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  fireEvent.click(within(screen.getByLabelText(/main menu/i)).getByRole('link', { name: /host/i }));
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'wrong@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'bad-pass' },
  });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/invalid host credentials/i);
});

test('autofills demo credentials and logs in successfully', () => {
  render(
    <MemoryRouter initialEntries={['/host']}>
      <App />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: /autofill demo credentials/i }));

  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument();
  expect(screen.getByText(/logged in as demo@doyouknow\.app/i)).toBeInTheDocument();
});

test('supports custom form class name', () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <LoginForm className="custom-class" />
      </AuthProvider>
    </MemoryRouter>
  );

  const form = screen.getByRole('button', { name: /login/i }).closest('form');
  expect(form).toHaveClass('custom-class');
});
