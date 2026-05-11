import { fireEvent, render, screen } from '@testing-library/react';
import JoinGameForm from './JoinGameForm';

test('shows error status when no game code is entered', () => {
  render(<JoinGameForm />);

  fireEvent.click(screen.getByRole('button', { name: /join game/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/enter a valid game code/i);
});

test('accepts a game code and shows a join success status', () => {
  render(<JoinGameForm className="compact-join-form" />);

  fireEvent.change(screen.getByLabelText(/game code/i), {
    target: { value: 'ABC123' },
  });

  fireEvent.click(screen.getByRole('button', { name: /join game/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/game code accepted/i);
});