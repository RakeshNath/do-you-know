import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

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

  const menu = screen.getByLabelText(/main menu/i);
  const homeLink = within(menu).getByRole('link', { name: /home/i });
  const loginLink = within(menu).getByRole('link', { name: /login/i });

  expect(homeLink).toHaveClass('active');
  expect(loginLink).not.toHaveClass('active');
});

test('renders login route and toggles active menu link', () => {
  render(
    <MemoryRouter initialEntries={['/login']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();

  const menu = screen.getByLabelText(/main menu/i);
  const homeLink = within(menu).getByRole('link', { name: /home/i });
  const loginLink = within(menu).getByRole('link', { name: /login/i });

  expect(homeLink).not.toHaveClass('active');
  expect(loginLink).toHaveClass('active');
});
