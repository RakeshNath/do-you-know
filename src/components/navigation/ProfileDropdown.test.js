import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../../auth/AuthContext';
import { setAuthenticatedUser, clearAuthenticatedUser } from '../../auth/authSession';
import ProfileDropdown from './ProfileDropdown';

function renderWithProviders() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <ProfileDropdown />
      </AuthProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  setAuthenticatedUser({ email: 'demo@doyouknow.app', role: 'host' });
});

afterEach(() => {
  clearAuthenticatedUser();
});

test('opens and closes dropdown from user menu button', () => {
  renderWithProviders();

  const menuButton = screen.getByRole('button', { name: /user menu/i });

  fireEvent.click(menuButton);
  expect(screen.getByText(/profile/i)).toBeInTheDocument();
  expect(screen.getByText(/settings/i)).toBeInTheDocument();

  fireEvent.mouseDown(menuButton);
  expect(screen.getByText(/profile/i)).toBeInTheDocument();

  fireEvent.mouseDown(document.body);
  expect(screen.queryByText(/profile/i)).not.toBeInTheDocument();
});

test('handles profile and settings option clicks', () => {
  renderWithProviders();

  fireEvent.click(screen.getByRole('button', { name: /user menu/i }));
  fireEvent.click(screen.getByRole('link', { name: /profile/i }));
  expect(screen.queryByText(/settings/i)).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /user menu/i }));
  fireEvent.click(screen.getByRole('link', { name: /settings/i }));
  expect(screen.queryByText(/profile/i)).not.toBeInTheDocument();
});

test('logs out from dropdown action', () => {
  renderWithProviders();

  fireEvent.click(screen.getByRole('button', { name: /user menu/i }));
  fireEvent.click(screen.getByRole('button', { name: /logout/i }));

  expect(screen.queryByText(/profile/i)).not.toBeInTheDocument();
});
