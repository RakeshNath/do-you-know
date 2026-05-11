import { useState } from 'react';
import content from '../../constants/content.json';
import { Button } from '../ui';

const { joinForm } = content;

function JoinGameForm({ className = '' }) {
  const [gameCode, setGameCode] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const formClass = className ? `join-form ${className}` : 'join-form';

  const handleSubmit = (event) => {
    event.preventDefault();

    if (gameCode.trim()) {
      setStatus({
        type: 'success',
        message: joinForm.messages.success,
      });
      return;
    }

    setStatus({
      type: 'error',
      message: joinForm.messages.error,
    });
  };

  return (
    <>
      <form className={formClass} onSubmit={handleSubmit}>
        <label htmlFor="game-code">{joinForm.codeLabel}</label>
        <input
          id="game-code"
          name="game-code"
          type="text"
          placeholder={joinForm.codePlaceholder}
          value={gameCode}
          onChange={(event) => setGameCode(event.target.value)}
          required
        />

        <Button type="submit" variant="primary" block>
          {joinForm.joinButton}
        </Button>
      </form>

      {status.type !== 'idle' && (
        <p className={`login-status login-status-${status.type}`} role="status" aria-live="polite">
          {status.message}
        </p>
      )}
    </>
  );
}

export default JoinGameForm;