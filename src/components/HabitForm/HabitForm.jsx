// The form for adding or editing a habit. Full screen on phones, a pop-up on bigger screens.
import { useEffect, useRef, useState } from 'react';
import './HabitForm.css';

const EMOJIS = ['💧', '📚', '🏃', '🧘', '🥗', '😴', '🎸', '💻', '🧹', '💪', '📝', '🌱'];

const COLOURS = [
  { name: 'Blue', value: '#2563eb' },
  { name: 'Orange', value: '#d9480f' },
  { name: 'Green', value: '#0f8a5f' },
  { name: 'Pink', value: '#c2255c' },
  { name: 'Purple', value: '#7c3aed' },
  { name: 'Teal', value: '#0e7490' },
];

function HabitForm({ habit, onSave, onDelete, onClose }) {
  const dialogRef = useRef(null);
  // When editing, start with the habit's details. When adding, start with defaults.
  const [name, setName] = useState(habit?.name ?? '');
  const [emoji, setEmoji] = useState(habit?.emoji ?? EMOJIS[0]);
  const [colour, setColour] = useState(habit?.colour ?? COLOURS[0].value);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');

  // showModal() is built into the browser: it blocks the page behind and closes with Esc
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // Run an action and show the message if the server refuses it
  async function attempt(action) {
    try {
      await action();
    } catch (problem) {
      setError(problem.message);
    }
  }

  function handleSubmit(event) {
    event.preventDefault(); // stops the browser reloading the page
    attempt(() => onSave({ name, emoji, colour }));
  }

  // The first tap asks for confirmation, the second tap deletes
  function handleDeleteClick() {
    if (confirmDelete) {
      attempt(onDelete);
    } else {
      setConfirmDelete(true);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="habit-form"
      aria-labelledby="form-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <form onSubmit={handleSubmit}>
        <h2 id="form-title">{habit ? 'Edit habit' : 'New habit'}</h2>

        <label className="habit-form__name">
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            placeholder="e.g. Go for a walk"
            required
            autoFocus
          />
        </label>

        <fieldset>
          <legend>Icon</legend>
          <div className="habit-form__options">
            {EMOJIS.map((option) => (
              <label key={option} className="habit-form__option">
                <input
                  type="radio"
                  name="emoji"
                  checked={emoji === option}
                  onChange={() => setEmoji(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Colour</legend>
          <div className="habit-form__options">
            {COLOURS.map((option) => (
              <label key={option.value} className="habit-form__option">
                <input
                  type="radio"
                  name="colour"
                  aria-label={option.name}
                  checked={colour === option.value}
                  onChange={() => setColour(option.value)}
                />
                <span style={{ background: option.value }} />
              </label>
            ))}
          </div>
        </fieldset>

        {error && <p className="habit-form__error" role="alert">{error}</p>}

        <div className="habit-form__actions">
          {habit && (
            <button type="button" className="habit-form__delete" onClick={handleDeleteClick}>
              {confirmDelete ? 'Tap again to delete' : 'Delete'}
            </button>
          )}
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" className="habit-form__save">Save</button>
        </div>
      </form>
    </dialog>
  );
}

export default HabitForm;