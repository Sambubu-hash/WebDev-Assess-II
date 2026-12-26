// The last 28 days of one habit, shown as a grid of 4 weeks. Each square can be tapped.
import './Heatmap.css';

function Heatmap({ habit, onToggle }) {
  const { id, name, emoji, colour, history } = habit;
  const doneCount = history.filter((day) => day.done).length;

  return (
    <article className="heatmap" style={{ '--habit-colour': colour }}>
      <header className="heatmap__header">
        <h2>{emoji} {name}</h2>
        <p>{doneCount} of 28 days</p>
      </header>

      <div className="heatmap__grid">
        {/* The first 7 days give us the weekday letters for the columns */}
        {history.slice(0, 7).map((day) => (
          <span key={day.date} className="heatmap__weekday" aria-hidden="true">
            {new Date(day.date).toLocaleDateString('en-GB', { weekday: 'narrow' })}
          </span>
        ))}

        {history.map((day) => {
          const date = new Date(day.date);
          return (
            <button
              key={day.date}
              type="button"
              className="heatmap__day"
              aria-pressed={day.done}
              aria-label={date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
              onClick={() => onToggle(id, day.date)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </article>
  );
}

export default Heatmap;