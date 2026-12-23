// One habit on the Today page: a big tick button, the name, the streaks and an edit button.
import './HabitCard.css';

function HabitCard({ habit, onToggle, onEdit }) {
  const { name, emoji, colour, doneToday, currentStreak, bestStreak } = habit;

  return (
    // --habit-colour passes this habit's own colour to the CSS file
    <article className="habit-card" style={{ '--habit-colour': colour }}>
      <button
        type="button"
        className="habit-card__tick"
        aria-pressed={doneToday}
        aria-label={`${name}: done today`}
        onClick={onToggle}
      >
        {doneToday ? '✓' : emoji}
      </button>

      <div className="habit-card__text">
        <h2>{name}</h2>
        <p>
          <strong>{currentStreak} day streak</strong> · Best {bestStreak}
        </p>
      </div>

      <button
        type="button"
        className="habit-card__edit"
        aria-label={`Edit ${name}`}
        onClick={onEdit}
      >
        Edit
      </button>
    </article>
  );
}

export default HabitCard;