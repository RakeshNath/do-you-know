import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Button from './Button';

test('renders a native button with block and custom class', () => {
  const onClick = jest.fn();

  render(
    <Button type="submit" variant="secondary" block className="custom-class" onClick={onClick}>
      Submit now
    </Button>
  );

  const button = screen.getByRole('button', { name: /submit now/i });
  expect(button).toHaveAttribute('type', 'submit');
  expect(button).toHaveClass('button', 'button-secondary', 'button-block', 'custom-class');

  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('renders as router link when to is provided', () => {
  render(
    <MemoryRouter>
      <Button to="/login" variant="primary">
        Go login
      </Button>
    </MemoryRouter>
  );

  const link = screen.getByRole('link', { name: /go login/i });
  expect(link).toHaveAttribute('href', '/login');
  expect(link).toHaveClass('button', 'button-primary');
});

test('uses default type and primary variant when not provided', () => {
  render(<Button>Default button</Button>);

  const button = screen.getByRole('button', { name: /default button/i });
  expect(button).toHaveAttribute('type', 'button');
  expect(button).toHaveClass('button', 'button-primary');
});
