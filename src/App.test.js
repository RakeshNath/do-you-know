import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { clearAuthenticatedUser, setAuthenticatedUser } from './auth/authSession';
import config from './config/config';

beforeEach(() => {
  clearAuthenticatedUser();
});

test('renders home route inside standard template panes', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /do you know/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/main menu/i)).toBeInTheDocument();
  expect(screen.getByText(/do you know quiz service/i)).toBeInTheDocument();
  expect(screen.getByText(/fast quizzes\. live energy\. zero boredom\./i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /enter a game code to join instantly/i })).toBeInTheDocument();

  const menu = screen.getByLabelText(/main menu/i);
  const homeLink = within(menu).getByRole('link', { name: /home/i });
  const joinLink = within(menu).getByRole('link', { name: /join/i });
  const hostLink = within(menu).getByRole('link', { name: /host/i });

  expect(homeLink).toHaveClass('active');
  expect(joinLink).not.toHaveClass('active');
  expect(hostLink).not.toHaveClass('active');
});

test('renders join route and toggles active menu link', () => {
  render(
    <MemoryRouter initialEntries={['/join']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /join a live quiz/i })).toBeInTheDocument();

  const menu = screen.getByLabelText(/main menu/i);
  const homeLink = within(menu).getByRole('link', { name: /home/i });
  const joinLink = within(menu).getByRole('link', { name: /join/i });
  const hostLink = within(menu).getByRole('link', { name: /host/i });

  expect(homeLink).not.toHaveClass('active');
  expect(joinLink).toHaveClass('active');
  expect(hostLink).not.toHaveClass('active');
});

test('renders help route and toggles active menu link', () => {
  render(
    <MemoryRouter initialEntries={['/help']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /how to play/i })).toBeInTheDocument();

  const menu = screen.getByLabelText(/main menu/i);
  const homeLink = within(menu).getByRole('link', { name: /home/i });
  const helpLink = within(menu).getByRole('link', { name: /help/i });

  expect(homeLink).not.toHaveClass('active');
  expect(helpLink).toHaveClass('active');
});

test('renders host route and toggles active menu link', () => {
  render(
    <MemoryRouter initialEntries={['/host']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /host access/i })).toBeInTheDocument();

  const menu = screen.getByLabelText(/main menu/i);
  const homeLink = within(menu).getByRole('link', { name: /home/i });
  const joinLink = within(menu).getByRole('link', { name: /join/i });
  const hostLink = within(menu).getByRole('link', { name: /host/i });

  expect(homeLink).not.toHaveClass('active');
  expect(joinLink).not.toHaveClass('active');
  expect(hostLink).toHaveClass('active');
});

test('redirects unauthenticated dashboard access to host login', () => {
  render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /host access/i })).toBeInTheDocument();
});

test('renders auth dashboard when the session is authenticated', () => {
  setAuthenticatedUser({ email: config.demoEmail, role: 'host' });

  render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/auth menu/i)).toBeInTheDocument();
});

test('renders create quiz page for authenticated user', () => {
  setAuthenticatedUser({ email: config.demoEmail, role: 'host' });

  render(
    <MemoryRouter initialEntries={['/dashboard/create']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /create quiz/i })).toBeInTheDocument();
});

test('renders active games page for authenticated user', () => {
  setAuthenticatedUser({ email: config.demoEmail, role: 'host' });

  render(
    <MemoryRouter initialEntries={['/dashboard/active']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /active games/i })).toBeInTheDocument();
});
