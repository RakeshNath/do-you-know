import { useState } from 'react';
import content from '../../constants/content.json';
import { Button, SegmentedRadio } from '../ui';

const { createQuizPage } = content;
const OPTION_COUNT = createQuizPage.form.optionCount;
const TIME_LIMIT_OPTIONS = createQuizPage.form.settings.timeLimitOptions;
const DIFFICULTY_OPTIONS = createQuizPage.form.settings.difficultyOptions;
const DEFAULT_TIME_MODE = createQuizPage.form.settings.defaultTimeMode;
const TIME_LIMIT_MAP = Object.fromEntries(
  TIME_LIMIT_OPTIONS.map((opt) => [opt.value, opt.seconds])
);
const DEFAULT_QUESTION_TIME_SECONDS = TIME_LIMIT_MAP.regular || 15;
const DEFAULT_QUESTION_DIFFICULTY =
  DIFFICULTY_OPTIONS.find((option) => option === 'Medium') || DIFFICULTY_OPTIONS[0] || '';

const makeOption = () => ({ text: '', imageFile: null, isCorrect: false });

const makeQuestion = () => ({
  text: '',
  imageFile: null,
  difficulty: DEFAULT_QUESTION_DIFFICULTY,
  timeLimitSeconds: DEFAULT_QUESTION_TIME_SECONDS,
  options: Array.from({ length: OPTION_COUNT }, () => makeOption()),
});

const hasQuestionContent = (question) => Boolean(question.text.trim() || question.imageFile);
const hasOptionContent = (option) => Boolean(option.text.trim() || option.imageFile);
const isQuestionAdded = (question, validation) =>
  hasQuestionContent(question) ||
  validation.optionHasContent.some((hasContent) => hasContent) ||
  validation.hasCorrectOption;
const isQuestionComplete = (validation) =>
  validation.hasContent &&
  validation.optionHasContent.every((hasContent) => hasContent) &&
  validation.hasCorrectOption;

function CreateQuizPage() {
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [timeLimit, setTimeLimit] = useState(DEFAULT_TIME_MODE);
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [questions, setQuestions] = useState([makeQuestion()]);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [showPreview, setShowPreview] = useState(false);
  const [showFieldErrors, setShowFieldErrors] = useState(false);
  const [activeStep, setActiveStep] = useState('settings');
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const isPerQuestionTime = timeLimit === 'question';
  const globalTimeLimitSeconds = TIME_LIMIT_MAP[timeLimit];

  const isSettingsValid = Boolean(title.trim() && topic.trim());
  const questionValidation = questions.map((question) => {
    const hasContent = hasQuestionContent(question);
    const optionHasContent = question.options.map((option) => hasOptionContent(option));
    const hasCorrectOption = question.options.some((option) => option.isCorrect);

    return {
      hasContent,
      optionHasContent,
      hasCorrectOption,
    };
  });

  const isQuestionTouched = (question) =>
    hasQuestionContent(question) ||
    question.options.some((option) => hasOptionContent(option) || option.isCorrect);

  const hasInvalidQuestions = questionValidation.some(
    (validation, index) =>
      isQuestionTouched(questions[index]) &&
      (!validation.hasContent ||
        validation.optionHasContent.some((hasContent) => !hasContent) ||
        !validation.hasCorrectOption)
  );
  const isQuestionsValid = !hasInvalidQuestions;

  const updateQuestion = (index, key, value) => {
    setQuestions((prev) =>
      prev.map((question, currentIndex) =>
        currentIndex === index ? { ...question, [key]: value } : question
      )
    );
  };

  const updateOption = (questionIndex, optionIndex, key, value) => {
    setQuestions((prev) =>
      prev.map((question, currentQuestionIndex) => {
        if (currentQuestionIndex !== questionIndex) {
          return question;
        }

        return {
          ...question,
          options: question.options.map((option, currentOptionIndex) =>
            currentOptionIndex === optionIndex ? { ...option, [key]: value } : option
          ),
        };
      })
    );
  };

  const updateQuestionImage = (questionIndex, file) => {
    setQuestions((prev) =>
      prev.map((question, currentQuestionIndex) =>
        currentQuestionIndex === questionIndex ? { ...question, imageFile: file } : question
      )
    );
  };

  const updateOptionImage = (questionIndex, optionIndex, file) => {
    setQuestions((prev) =>
      prev.map((question, currentQuestionIndex) => {
        if (currentQuestionIndex !== questionIndex) {
          return question;
        }

        return {
          ...question,
          options: question.options.map((option, currentOptionIndex) =>
            currentOptionIndex === optionIndex ? { ...option, imageFile: file } : option
          ),
        };
      })
    );
  };

  const toggleCorrectOption = (questionIndex, optionIndex) => {
    setQuestions((prev) =>
      prev.map((question, currentQuestionIndex) => {
        if (currentQuestionIndex !== questionIndex) {
          return question;
        }

        return {
          ...question,
          options: question.options.map((option, currentOptionIndex) =>
            currentOptionIndex === optionIndex
              ? { ...option, isCorrect: !option.isCorrect }
              : option
          ),
        };
      })
    );
  };

  const addQuestion = () => {
    setQuestions((prev) => {
      const nextQuestions = [...prev, makeQuestion()];
      setActiveQuestionIndex(nextQuestions.length - 1);
      return nextQuestions;
    });
    setStatus({ type: 'idle', message: '' });
    setShowFieldErrors(false);
  };

  const confirmQuestion = () => {
    setActiveQuestionIndex(-1);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) {
      return;
    }

    setQuestions((prev) => {
      const nextQuestions = prev.filter((_, currentIndex) => currentIndex !== index);

      setActiveQuestionIndex((currentActiveIndex) => {
        if (nextQuestions.length === 0) {
          return 0;
        }

        if (currentActiveIndex === index) {
          return Math.max(0, index - 1);
        }

        if (currentActiveIndex > index) {
          return currentActiveIndex - 1;
        }

        return currentActiveIndex;
      });

      return nextQuestions;
    });
    setStatus({ type: 'idle', message: '' });
    setShowFieldErrors(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const hasEmptyFields =
      !title.trim() ||
      !topic.trim() ||
      hasInvalidQuestions;

    if (hasEmptyFields) {
      setShowFieldErrors(true);
      setStatus({
        type: 'error',
        message: createQuizPage.form.messages.error,
      });
      return;
    }

    setStatus({
      type: 'success',
      message: createQuizPage.form.messages.success,
    });
  };

  const moveToQuestions = () => {
    if (!isSettingsValid) {
      setStatus({
        type: 'error',
        message: createQuizPage.form.messages.settingsError,
      });
      return;
    }

    setStatus({ type: 'idle', message: '' });
    setActiveStep('questions');
    setActiveQuestionIndex(0);
  };

  const moveToPublish = () => {
    if (!isQuestionsValid) {
      setShowFieldErrors(true);
      setStatus({
        type: 'error',
        message: createQuizPage.form.messages.questionsError,
      });
      return;
    }

    setStatus({ type: 'idle', message: '' });
    setActiveStep('publish');
  };

  const handleStepToggle = (step) => {
    if (step === 'settings') {
      setActiveStep('settings');
      return;
    }

    if (step === 'questions' && isSettingsValid) {
      setActiveStep('questions');
      return;
    }

    if (step === 'publish' && isSettingsValid && isQuestionsValid) {
      setActiveStep('publish');
    }
  };

  const handleQuestionToggle = (index) => {
    setActiveQuestionIndex((prev) => (prev === index ? prev : index));
  };

  const previewPayload = {
    title: title.trim(),
    topic,
    settings: {
      timeMode: timeLimit,
      timeLimitSeconds: isPerQuestionTime ? null : globalTimeLimitSeconds || null,
      shuffleQuestions,
    },
    questions: questions.map((question, questionIndex) => ({
      order: questionIndex + 1,
      text: question.text.trim() || null,
      difficulty: question.difficulty,
      timeLimitSeconds: isPerQuestionTime ? question.timeLimitSeconds : globalTimeLimitSeconds || null,
      imageFileName: question.imageFile ? question.imageFile.name : null,
      options: question.options.map((option, optionIndex) => ({
        order: optionIndex + 1,
        text: option.text.trim() || null,
        imageFileName: option.imageFile ? option.imageFile.name : null,
        isCorrect: option.isCorrect,
      })),
    })),
  };

  return (
    <section className="page page-home">
      <div className="landing-shell">
        <section className="hero-card">
          <p className="eyebrow">HOST TOOLS</p>
          <h1>{createQuizPage.title}</h1>
          <p className="hero-copy">{createQuizPage.copy}</p>

          <form className="create-quiz-form" onSubmit={handleSubmit}>
            <div className="accordion-group" aria-label="Create quiz steps">
              <section className="accordion-item">
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={activeStep === 'settings'}
                  onClick={() => handleStepToggle('settings')}
                >
                  {createQuizPage.form.settings.title}
                </button>
                {activeStep === 'settings' && (
                  <div className="accordion-content">
                    <label htmlFor="quiz-title">{createQuizPage.form.titleLabel}</label>
                    <input
                      id="quiz-title"
                      name="quiz-title"
                      type="text"
                      placeholder={createQuizPage.form.titlePlaceholder}
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                    />

                    <label htmlFor="quiz-topic">{createQuizPage.form.topicLabel}</label>
                    <select
                      id="quiz-topic"
                      name="quiz-topic"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                    >
                      <option value="">{createQuizPage.form.topicPlaceholder}</option>
                      {createQuizPage.form.topicOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    <fieldset className="quiz-time-limit-group">
                      <div className="quiz-time-row">
                        <legend>{createQuizPage.form.settings.timeLimitLegend}</legend>
                        <SegmentedRadio
                          name="quiz-time-limit"
                          ariaLabel={createQuizPage.form.settings.timeLimitLegend}
                          size="compact"
                          options={TIME_LIMIT_OPTIONS.map((opt) => ({
                            ...opt,
                            hint: opt.hint || `${opt.seconds}s`,
                          }))}
                          value={timeLimit}
                          onChange={setTimeLimit}
                        />
                      </div>
                    </fieldset>

                    <Button type="button" variant="secondary" onClick={moveToQuestions}>
                      {createQuizPage.form.settings.continue}
                    </Button>
                  </div>
                )}
              </section>

              <section className="accordion-item">
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={activeStep === 'questions'}
                  onClick={() => handleStepToggle('questions')}
                >
                  {createQuizPage.form.questions.title}
                </button>
                {activeStep === 'questions' && (
                  <div className="accordion-content">
                    <div className="quiz-questions" aria-label="Quiz questions">
                      {questions.map((question, index) => {
                        const questionNumber = index + 1;
                        const currentQuestionValidation = questionValidation[index];
                        const questionWasAdded = isQuestionAdded(question, currentQuestionValidation);
                        const isEditingQuestion = activeQuestionIndex === index;
                        const questionPreviewText = question.text.trim() || 'untitled';

                        return (
                          <section className="accordion-item" key={`question-${questionNumber}`}>
                            <div className="question-accordion-header">
                              <button
                                type="button"
                                className="accordion-trigger"
                                aria-expanded={isEditingQuestion}
                                onClick={() => {
                                  if (isEditingQuestion) {
                                    setActiveQuestionIndex(-1);
                                  } else {
                                    handleQuestionToggle(index);
                                  }
                                }}
                              >
                                <span className="question-header-primary">Q {questionNumber}</span>
                                <span className="question-header-preview">{questionPreviewText}</span>
                              </button>
                              {questions.length > 1 && (
                                <button
                                  type="button"
                                  className="question-remove-button"
                                  aria-label={`Remove question ${questionNumber}`}
                                  onClick={() => removeQuestion(index)}
                                  title="Remove question"
                                >
                                  <span aria-hidden="true">🗑︎</span>
                                </button>
                              )}
                            </div>
                            {isEditingQuestion && (
                              <div className="accordion-content">
                                <div className="quiz-question-card">
                                  <label htmlFor={`question-text-${questionNumber}`}>
                                    Question
                                  </label>
                                  <div className="quiz-question-input-row">
                                    <input
                                      id={`question-text-${questionNumber}`}
                                      name={`question-text-${questionNumber}`}
                                      type="text"
                                      className={showFieldErrors && !currentQuestionValidation.hasContent ? 'input-field-error' : ''}
                                      placeholder="Type your question"
                                      value={question.text}
                                      onChange={(event) => updateQuestion(index, 'text', event.target.value)}
                                    />
                                    <label
                                      className="question-image-button"
                                      htmlFor={`question-image-${questionNumber}`}
                                      aria-label={`Upload image for question ${questionNumber}`}
                                      title="Upload image"
                                    >
                                      <span aria-hidden="true">↑</span>
                                    </label>
                                  </div>

                                  <input
                                    id={`question-image-${questionNumber}`}
                                    name={`question-image-${questionNumber}`}
                                    type="file"
                                    className="question-image-input-hidden"
                                    aria-label={`Question image ${questionNumber}`}
                                    accept="image/*"
                                    onChange={(event) => updateQuestionImage(index, event.target.files?.[0] || null)}
                                  />
                                  {question.imageFile && <p className="file-chip">{question.imageFile.name}</p>}
                                  {showFieldErrors && !currentQuestionValidation.hasContent && (
                                    <p className="field-error" role="alert">Add question text or upload an image.</p>
                                  )}

                                  {isPerQuestionTime && (
                                    <>
                                      <label htmlFor={`question-time-${questionNumber}`}>
                                        {createQuizPage.form.settings.questionTimeLabel}
                                      </label>
                                      <input
                                        id={`question-time-${questionNumber}`}
                                        name={`question-time-${questionNumber}`}
                                        type="number"
                                        min="5"
                                        max="300"
                                        value={question.timeLimitSeconds}
                                        onChange={(event) => {
                                          const parsed = Number(event.target.value);
                                          const nextValue = Number.isNaN(parsed)
                                            ? DEFAULT_QUESTION_TIME_SECONDS
                                            : Math.min(300, Math.max(5, parsed));

                                          updateQuestion(index, 'timeLimitSeconds', nextValue);
                                        }}
                                      />
                                    </>
                                  )}

                                  <div className="quiz-options-grid" aria-label={`Options for question ${questionNumber}`}>
                                    {question.options.map((option, optionIndex) => {
                                      const optionNumber = optionIndex + 1;
                                      const hasOptionContentForValidation = currentQuestionValidation.optionHasContent[optionIndex];

                                      return (
                                        <div className="quiz-option-card" key={`question-${questionNumber}-option-${optionNumber}`}>
                                          <p className="quiz-option-title">Option</p>

                                          <div className="quiz-question-input-row">
                                            <input
                                              id={`option-text-${questionNumber}-${optionNumber}`}
                                              name={`option-text-${questionNumber}-${optionNumber}`}
                                              type="text"
                                              className={showFieldErrors && !hasOptionContentForValidation ? 'input-field-error' : ''}
                                              aria-label={`${createQuizPage.form.optionTextLabelPrefix} ${optionNumber} ${questionNumber}`}
                                              placeholder="Type option"
                                              value={option.text}
                                              onChange={(event) =>
                                                updateOption(index, optionIndex, 'text', event.target.value)
                                              }
                                            />
                                            <label
                                              className="question-image-button"
                                              htmlFor={`option-image-${questionNumber}-${optionNumber}`}
                                              aria-label={`Upload image for option ${optionNumber} question ${questionNumber}`}
                                              title="Upload image"
                                            >
                                              <span aria-hidden="true">↑</span>
                                            </label>
                                          </div>

                                          <input
                                            id={`option-image-${questionNumber}-${optionNumber}`}
                                            name={`option-image-${questionNumber}-${optionNumber}`}
                                            type="file"
                                            className="question-image-input-hidden"
                                            aria-label={`${createQuizPage.form.optionImageLabelPrefix} ${optionNumber} ${questionNumber}`}
                                            accept="image/*"
                                            onChange={(event) =>
                                              updateOptionImage(index, optionIndex, event.target.files?.[0] || null)
                                            }
                                          />
                                          {option.imageFile && <p className="file-chip">{option.imageFile.name}</p>}
                                          {showFieldErrors && !hasOptionContentForValidation && (
                                            <p className="field-error" role="alert">Add option text or upload an image.</p>
                                          )}

                                          <label
                                            className="quiz-correct-toggle"
                                            htmlFor={`correct-option-${questionNumber}-${optionNumber}`}
                                          >
                                            <input
                                              id={`correct-option-${questionNumber}-${optionNumber}`}
                                              name={`correct-option-${questionNumber}-${optionNumber}`}
                                              type="checkbox"
                                              aria-label={`${createQuizPage.form.correctOptionLabelPrefix} ${optionNumber} ${questionNumber}`}
                                              checked={option.isCorrect}
                                              onChange={() => toggleCorrectOption(index, optionIndex)}
                                            />
                                            {createQuizPage.form.correctOptionLabelPrefix}
                                          </label>
                                        </div>
                                      );
                                    })}
                                  </div>

                                  {showFieldErrors && !currentQuestionValidation.hasCorrectOption && (
                                    <p className="field-error" role="alert">Select at least one correct answer.</p>
                                  )}

                                  <fieldset className="quiz-time-limit-group">
                                    <div className="quiz-time-row">
                                      <legend>{createQuizPage.form.settings.difficultyLabel}</legend>
                                      <SegmentedRadio
                                        name={`question-difficulty-${questionNumber}`}
                                        ariaLabel={createQuizPage.form.settings.difficultyLabel}
                                        size="compact"
                                        options={DIFFICULTY_OPTIONS.map((option) => ({
                                          label: option,
                                          value: option,
                                        }))}
                                        value={question.difficulty}
                                        onChange={(nextDifficulty) =>
                                          updateQuestion(index, 'difficulty', nextDifficulty)
                                        }
                                      />
                                    </div>
                                  </fieldset>

                                  <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={confirmQuestion}
                                    aria-label="Confirm question"
                                  >
                                    {createQuizPage.form.addQuestion}
                                  </Button>
                                </div>
                              </div>
                            )}
                          </section>
                        );
                      })}
                    </div>

                    <div className="create-quiz-actions">
                      <Button type="button" variant="secondary" onClick={addQuestion} aria-label={createQuizPage.form.addQuestion}>
                        {createQuizPage.form.addQuestion}
                      </Button>
                      <Button type="button" variant="secondary" onClick={moveToPublish}>
                        {createQuizPage.form.questions.continue}
                      </Button>
                    </div>
                  </div>
                )}
              </section>

              <section className="accordion-item">
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={activeStep === 'publish'}
                  onClick={() => handleStepToggle('publish')}
                >
                  {createQuizPage.form.publish.title}
                </button>
                {activeStep === 'publish' && (
                  <div className="accordion-content">
                    <label className="quiz-correct-toggle" htmlFor="shuffle-questions">
                      <input
                        id="shuffle-questions"
                        name="shuffle-questions"
                        type="checkbox"
                        checked={shuffleQuestions}
                        onChange={(event) => setShuffleQuestions(event.target.checked)}
                      />
                      {createQuizPage.form.settings.shuffleLabel}
                    </label>

                    <div className="create-quiz-actions">
                      <Button type="button" variant="secondary" onClick={() => setShowPreview((prev) => !prev)}>
                        {createQuizPage.form.preview.button}
                      </Button>
                      <Button type="submit" variant="primary">
                        {createQuizPage.form.submit}
                      </Button>
                    </div>
                  </div>
                )}
              </section>
            </div>
          </form>

          {showPreview && (
            <section className="quiz-preview-panel" aria-label={createQuizPage.form.preview.title}>
              <h2>{createQuizPage.form.preview.title}</h2>
              <p>{createQuizPage.form.preview.copy}</p>
              <pre>{JSON.stringify(previewPayload, null, 2)}</pre>
            </section>
          )}

          {status.type !== 'idle' && (
            <p className={`login-status login-status-${status.type}`} role="status" aria-live="polite">
              {status.message}
            </p>
          )}
        </section>
      </div>
    </section>
  );
}

export default CreateQuizPage;