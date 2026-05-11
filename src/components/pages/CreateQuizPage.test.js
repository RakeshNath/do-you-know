import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../../auth/AuthContext';
import { setAuthenticatedUser, clearAuthenticatedUser } from '../../auth/authSession';
import CreateQuizPage from './CreateQuizPage';

function renderPage() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CreateQuizPage />
      </AuthProvider>
    </MemoryRouter>
  );
}

function fillSettings() {
  fireEvent.change(screen.getByLabelText(/quiz title/i), {
    target: { value: 'Friday Trivia Night' },
  });
  fireEvent.change(screen.getByLabelText(/^topic$/i), {
    target: { value: 'General knowledge' },
  });
}

function fillQuestionOne() {
  const questionImage = new File(['question image'], 'question-1.png', { type: 'image/png' });
  const optionImage = new File(['option image'], 'option-2.png', { type: 'image/png' });

  fireEvent.change(screen.getAllByLabelText(/^question$/i)[0], {
    target: { value: 'What is the capital of France?' },
  });
  fireEvent.change(screen.getByLabelText(/question image 1/i), { target: { files: [questionImage] } });

  fireEvent.change(screen.getByLabelText(/option text 1 1/i), { target: { value: 'Paris' } });
  fireEvent.change(screen.getByLabelText(/option image 2 1/i), { target: { files: [optionImage] } });
  fireEvent.change(screen.getByLabelText(/option text 3 1/i), { target: { value: 'Berlin' } });
  fireEvent.change(screen.getByLabelText(/option text 4 1/i), { target: { value: 'Madrid' } });
  fireEvent.click(screen.getByLabelText(/correct answer 1 1/i));
}

beforeEach(() => {
  setAuthenticatedUser({ email: 'demo@doyouknow.app', role: 'host' });
});

afterEach(() => {
  clearAuthenticatedUser();
});

test('starts with settings accordion open', () => {
  renderPage();

  expect(screen.getByRole('button', { name: /quiz settings/i })).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByLabelText(/quiz title/i)).toBeInTheDocument();
  expect(screen.queryByLabelText(/quiz questions/i)).not.toBeInTheDocument();
});

test('blocks moving to questions when settings are incomplete', () => {
  renderPage();

  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));

  expect(screen.getByRole('status')).toHaveTextContent(
    /complete quiz title and topic before moving to questions/i
  );
  expect(screen.getByRole('button', { name: /quiz settings/i })).toHaveAttribute('aria-expanded', 'true');
});

test('moves to questions after settings are complete', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));

  expect(screen.getByRole('button', { name: /^questions$/i })).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByLabelText(/quiz questions/i)).toBeInTheDocument();
});

test('adds question blocks in questions step', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));

  const questions = screen.getByLabelText(/quiz questions/i);
  expect(within(questions).getAllByRole('button', { name: /^q \d+/i })).toHaveLength(1);

  const actionsBar = screen.getByText(/continue/i).closest('.create-quiz-actions');
  fireEvent.click(within(actionsBar).getByRole('button', { name: /^add question$/i }));
  expect(within(questions).getAllByRole('button', { name: /^q \d+/i })).toHaveLength(2);
  // bin button appears immediately when there are multiple questions
  expect(screen.getByRole('button', { name: /remove question 1/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /remove question 2/i })).toBeInTheDocument();

  // Q2 auto-opens after adding, so Q2 inputs are visible
  fireEvent.change(screen.getByLabelText(/option text 1 2/i), {
    target: { value: 'Second question option' },
  });
  fireEvent.click(screen.getByLabelText(/correct answer 1 2/i));
  expect(screen.getByLabelText(/option text 1 2/i)).toHaveValue('Second question option');
  expect(screen.getByLabelText(/correct answer 1 2/i)).toBeChecked();

  // Click Confirm button to close Q2 editing panel before removing
  fireEvent.click(screen.getByRole('button', { name: /confirm question/i }));

  fireEvent.click(screen.getByRole('button', { name: /remove question 2/i }));
  expect(within(questions).getAllByRole('button', { name: /^q \d+/i })).toHaveLength(1);
  // bin disappears when only 1 question remains
  expect(screen.queryByRole('button', { name: /remove question 1/i })).not.toBeInTheDocument();

  fireEvent.click(within(actionsBar).getByRole('button', { name: /^add question$/i }));
  expect(within(questions).getAllByRole('button', { name: /^q \d+/i })).toHaveLength(2);
});

test('updates question text only for targeted question', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fireEvent.click(screen.getByRole('button', { name: /^add question$/i }));
  // Q2 auto-opens after add

  fireEvent.change(screen.getByLabelText(/^question$/i), {
    target: { value: 'Second question prompt' },
  });

  fireEvent.click(screen.getByRole('button', { name: /^q 1/i }));
  expect(screen.getByLabelText(/^question$/i)).toHaveValue('');

  fireEvent.click(screen.getByRole('button', { name: /second question prompt/i }));
  expect(screen.getByLabelText(/^question$/i)).toHaveValue('Second question prompt');
});

test('shows add action for a new draft question card', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  expect(screen.getByRole('button', { name: /^add question$/i })).toBeInTheDocument();
});

test('updates question image only for targeted question', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fireEvent.click(screen.getByRole('button', { name: /^add question$/i }));
  // Q2 auto-opens after add

  const questionImage = new File(['q2 image'], 'question-2.png', { type: 'image/png' });
  fireEvent.change(screen.getByLabelText(/question image 2/i), { target: { files: [questionImage] } });

  expect(screen.queryByText(/question-2\.png/i)).toBeInTheDocument();
  expect(screen.queryAllByText(/question-2\.png/i)).toHaveLength(1);
});

test('updates option image only for targeted question', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fireEvent.click(screen.getByRole('button', { name: /^add question$/i }));
  // Q2 auto-opens after add

  const optionImage = new File(['option image'], 'option-2-2.png', { type: 'image/png' });
  fireEvent.change(screen.getByLabelText(/option image 2 2/i), { target: { files: [optionImage] } });

  expect(screen.queryByText(/option-2-2\.png/i)).toBeInTheDocument();
  expect(screen.queryAllByText(/option-2-2\.png/i)).toHaveLength(1);
});

test('supports clearing uploaded image files for question and option', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));

  const questionImage = new File(['question image'], 'question-clear.png', { type: 'image/png' });
  const optionImage = new File(['option image'], 'option-clear.png', { type: 'image/png' });

  fireEvent.change(screen.getByLabelText(/question image 1/i), { target: { files: [questionImage] } });
  fireEvent.change(screen.getByLabelText(/option image 1 1/i), { target: { files: [optionImage] } });

  expect(screen.getByText(/question-clear\.png/i)).toBeInTheDocument();
  expect(screen.getByText(/option-clear\.png/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/question image 1/i), { target: { files: [] } });
  fireEvent.change(screen.getByLabelText(/option image 1 1/i), { target: { files: [] } });

  expect(screen.queryByText(/question-clear\.png/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/option-clear\.png/i)).not.toBeInTheDocument();
});

test('blocks moving to publish when questions are invalid', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  // Partially fill question (text only, no options, no correct answer) so it is "touched" but invalid
  fireEvent.change(screen.getAllByLabelText(/^question$/i)[0], { target: { value: 'Incomplete question' } });
  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));

  expect(screen.getByRole('status')).toHaveTextContent(
    /complete all questions and choose at least one correct answer before publishing/i
  );
});

test('allows proceeding to publish when all questions are empty', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));

  expect(screen.getByRole('button', { name: /^publish$/i })).toHaveAttribute('aria-expanded', 'true');
});

test('opens publish step when questions are valid', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fillQuestionOne();
  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));

  expect(screen.getByRole('button', { name: /^publish$/i })).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('button', { name: /preview payload/i })).toBeInTheDocument();
});

test('allows toggling between accordion headers once prerequisites are met', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /^questions$/i }));
  expect(screen.getByRole('button', { name: /^questions$/i })).toHaveAttribute('aria-expanded', 'true');

  fillQuestionOne();
  fireEvent.click(screen.getByRole('button', { name: /^publish$/i }));
  expect(screen.getByRole('button', { name: /^publish$/i })).toHaveAttribute('aria-expanded', 'true');

  fireEvent.click(screen.getByRole('button', { name: /quiz settings/i }));
  expect(screen.getByRole('button', { name: /quiz settings/i })).toHaveAttribute('aria-expanded', 'true');
});

test('toggles preview payload with uploaded file names', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fillQuestionOne();
  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));

  fireEvent.click(screen.getByRole('button', { name: /preview payload/i }));
  expect(screen.getByRole('heading', { name: /preview db payload/i })).toBeInTheDocument();
  expect(screen.getByText(/question-1\.png/i)).toBeInTheDocument();
  expect(screen.getByText(/option-2\.png/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /preview payload/i }));
  expect(screen.queryByRole('heading', { name: /preview db payload/i })).not.toBeInTheDocument();
});

test('shows Rapid time limit (10s) in payload preview when Rapid is selected', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('radio', { name: /rapid/i }));
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fillQuestionOne();
  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));
  fireEvent.click(screen.getByRole('button', { name: /preview payload/i }));

  expect(screen.getByText(/"timeLimitSeconds": 10/i)).toBeInTheDocument();
});

test('shows three time mode options in settings', () => {
  renderPage();

  expect(screen.getByRole('radio', { name: /rapid/i })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: /regular/i })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: /per question/i })).toBeInTheDocument();
});

test('shows Regular time limit (15s) in payload preview by default', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fillQuestionOne();
  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));
  fireEvent.click(screen.getByRole('button', { name: /preview payload/i }));

  expect(screen.getByText(/"timeLimitSeconds": 15/i)).toBeInTheDocument();
});

test('uses question-level time limit when Per question mode is selected', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('radio', { name: /per question/i }));
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));

  fireEvent.change(screen.getAllByLabelText(/^question$/i)[0], {
    target: { value: 'What is the capital of France?' },
  });
  fireEvent.change(screen.getByLabelText(/answer time for this question/i), {
    target: { value: '22' },
  });

  fireEvent.change(screen.getByLabelText(/option text 1 1/i), { target: { value: 'Paris' } });
  fireEvent.change(screen.getByLabelText(/option text 2 1/i), { target: { value: 'Rome' } });
  fireEvent.change(screen.getByLabelText(/option text 3 1/i), { target: { value: 'Berlin' } });
  fireEvent.change(screen.getByLabelText(/option text 4 1/i), { target: { value: 'Madrid' } });
  fireEvent.click(screen.getByLabelText(/correct answer 1 1/i));

  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));
  fireEvent.click(screen.getByRole('button', { name: /preview payload/i }));

  expect(screen.getByText(/"timeMode": "question"/i)).toBeInTheDocument();
  expect(screen.getByText(/"timeLimitSeconds": 22/i)).toBeInTheDocument();
});

test('falls back to regular time when per-question input is not a number', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('radio', { name: /per question/i }));
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));

  fireEvent.change(screen.getAllByLabelText(/^question$/i)[0], {
    target: { value: 'What is the capital of France?' },
  });
  fireEvent.change(screen.getByLabelText(/answer time for this question/i), {
    target: { value: undefined },
  });

  fireEvent.change(screen.getByLabelText(/option text 1 1/i), { target: { value: 'Paris' } });
  fireEvent.change(screen.getByLabelText(/option text 2 1/i), { target: { value: 'Rome' } });
  fireEvent.change(screen.getByLabelText(/option text 3 1/i), { target: { value: 'Berlin' } });
  fireEvent.change(screen.getByLabelText(/option text 4 1/i), { target: { value: 'Madrid' } });
  fireEvent.click(screen.getByLabelText(/correct answer 1 1/i));

  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));
  fireEvent.click(screen.getByRole('button', { name: /preview payload/i }));

  expect(screen.getByText(/"timeLimitSeconds": 15/i)).toBeInTheDocument();
});

test('saves draft successfully from publish step', () => {
  renderPage();

  fillSettings();
  fireEvent.click(screen.getByRole('radio', { name: /rapid/i }));
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fireEvent.click(screen.getByRole('radio', { name: /hard/i }));
  fillQuestionOne();
  fireEvent.click(screen.getByRole('button', { name: /^continue$/i }));
  fireEvent.click(screen.getByLabelText(/shuffle question order/i));

  fireEvent.click(screen.getByRole('button', { name: /save quiz draft/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/quiz draft saved locally/i);
});

test('shows generic submit error when publishing with invalid form data', () => {
  const view = renderPage();

  fireEvent.submit(view.container.querySelector('form'));

  expect(screen.getByRole('status')).toHaveTextContent(
    /add a quiz title, choose a topic, and complete each question with four valid options and at least one correct answer/i
  );
});

test('does not open publish accordion directly when prerequisites are incomplete', () => {
  renderPage();

  // No settings filled: publish stays closed
  fireEvent.click(screen.getByRole('button', { name: /^publish$/i }));
  expect(screen.getByRole('button', { name: /^publish$/i })).toHaveAttribute('aria-expanded', 'false');

  // Settings filled but question is touched and invalid: publish stays closed
  fillSettings();
  fireEvent.click(screen.getByRole('button', { name: /continue to questions/i }));
  fireEvent.change(screen.getAllByLabelText(/^question$/i)[0], { target: { value: 'Partial question' } });
  fireEvent.click(screen.getByRole('button', { name: /^publish$/i }));
  expect(screen.getByRole('button', { name: /^publish$/i })).toHaveAttribute('aria-expanded', 'false');
});
