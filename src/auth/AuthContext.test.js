import { fireEvent, render, screen } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import { clearAuthenticatedUser, readAuthenticatedUser } from './authSession';

function AuthHarness() {
  const { user, isAuthenticated, login, logout } = useAuth();

  return (
    <div>
      <p data-testid="auth-state">{String(isAuthenticated)}</p>
      <p data-testid="auth-user">{user ? user.email : 'none'}</p>
      <button type="button" onClick={() => login({ email: 'demo@doyouknow.app', role: 'host' })}>
        Login
      </button>
      <button type="button" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

beforeEach(() => {
  clearAuthenticatedUser();
});

test('supports login and logout lifecycle through context', () => {
  render(
    <AuthProvider>
      <AuthHarness />
    </AuthProvider>
  );

  expect(screen.getByTestId('auth-state')).toHaveTextContent('false');
  expect(screen.getByTestId('auth-user')).toHaveTextContent('none');

  fireEvent.click(screen.getByRole('button', { name: /login/i }));
  expect(screen.getByTestId('auth-state')).toHaveTextContent('true');
  expect(screen.getByTestId('auth-user')).toHaveTextContent('demo@doyouknow.app');
  expect(readAuthenticatedUser()).toEqual({ email: 'demo@doyouknow.app', role: 'host' });

  fireEvent.click(screen.getByRole('button', { name: /logout/i }));
  expect(screen.getByTestId('auth-state')).toHaveTextContent('false');
  expect(screen.getByTestId('auth-user')).toHaveTextContent('none');
  expect(readAuthenticatedUser()).toBeNull();
});

test('throws when useAuth is called outside AuthProvider', () => {
  function InvalidHookUse() {
    useAuth();
    return null;
  }

  expect(() => render(<InvalidHookUse />)).toThrow(/useauth must be used within an authprovider/i);
});
