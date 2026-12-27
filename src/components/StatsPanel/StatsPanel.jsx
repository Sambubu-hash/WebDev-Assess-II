// Summary numbers from the server, with a small bar chart of the last 7 days.
import './StatsPanel.css';

function StatsPanel({ stats }) {
  const { week, totalHabits, completionRate, topHabit } = stats;

  return (
    <section className="stats">
      <h2 className="stats__title">Last 7 days</h2>

      <p className="stats__rate">
        <strong>{completionRate}%</strong> completed
      </p>

      <ol className="stats__chart">
        {week.map((day) => (
          <li key={day.date}>
            <span className="stats__count">{day.done}</span>
            {/* The bar's height is the share of habits done that day */}
            <span className="stats__track">
              <span
                className="stats__bar"
                style={{ height: `${totalHabits ? (day.done / totalHabits) * 100 : 0}%` }}
              />
            </span>
            <span className="stats__day">
              {new Date(day.date).toLocaleDateString('en-GB', { weekday: 'short' })}
            </span>
          </li>
        ))}
      </ol>

      <h2>Longest current streak</h2>
      {topHabit ? (
        <p>
          {topHabit.emoji} {topHabit.name}, {topHabit.currentStreak}{' '}
          {topHabit.currentStreak === 1 ? 'day' : 'days'}
        </p>
      ) : (
        <p className="stats__hint">Tick a habit to start your first streak.</p>
      )}
    </section>
  );
}

export default StatsPanel;