import { fireEvent, render, screen } from '@testing-library/react';
import SegmentedRadio from './SegmentedRadio';

const options = [
  { label: 'Rapid', value: 'rapid', hint: '10s' },
  { label: 'Regular', value: 'regular', hint: '15s' },
  { label: 'Per question', value: 'question', hint: 'Set in each question' },
];

test('renders radio group options with hint text', () => {
  render(
    <SegmentedRadio
      name="quiz-time"
      ariaLabel="Time per question"
      options={options}
      value="regular"
      onChange={() => {}}
    />
  );

  expect(screen.getByRole('radiogroup', { name: /time per question/i })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: /rapid/i })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: /regular/i })).toBeChecked();
  expect(screen.getByText(/set in each question/i)).toBeInTheDocument();
});

test('calls onChange with selected value', () => {
  const onChange = jest.fn();

  render(
    <SegmentedRadio
      name="quiz-time"
      ariaLabel="Time per question"
      options={options}
      value="regular"
      onChange={onChange}
    />
  );

  fireEvent.click(screen.getByRole('radio', { name: /rapid/i }));

  expect(onChange).toHaveBeenCalledWith('rapid');
});

test('applies compact class when size is compact', () => {
  render(
    <SegmentedRadio
      name="quiz-time"
      ariaLabel="Time per question"
      options={options}
      value="rapid"
      onChange={() => {}}
      className="custom-radio-class"
      size="compact"
    />
  );

  expect(screen.getByRole('radiogroup', { name: /time per question/i })).toHaveClass(
    'segmented-radio',
    'segmented-radio-compact',
    'custom-radio-class'
  );
});

test('supports configurable defaultValue in uncontrolled mode', () => {
  const onChange = jest.fn();

  render(
    <SegmentedRadio
      name="quiz-time"
      ariaLabel="Time per question"
      options={options}
      defaultValue="question"
      onChange={onChange}
    />
  );

  expect(screen.getByRole('radio', { name: /per question/i })).toBeChecked();

  fireEvent.click(screen.getByRole('radio', { name: /rapid/i }));

  expect(screen.getByRole('radio', { name: /rapid/i })).toBeChecked();
  expect(onChange).toHaveBeenCalledWith('rapid');
});

test('does not preselect any option when caller does not provide value or defaultValue', () => {
  render(
    <SegmentedRadio
      name="quiz-time"
      ariaLabel="Time per question"
      options={options}
    />
  );

  expect(screen.getByRole('radio', { name: /rapid/i })).not.toBeChecked();
  expect(screen.getByRole('radio', { name: /regular/i })).not.toBeChecked();
  expect(screen.getByRole('radio', { name: /per question/i })).not.toBeChecked();
});
