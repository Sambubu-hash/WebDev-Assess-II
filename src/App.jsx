// Top-level component: holds the data, talks to the server and lays out the page.
import { useEffect, useState } from 'react';
import * as api from './api.js';
import Nav from './components/Nav/Nav.jsx';
import HabitCard from './components/HabitCard/HabitCard.jsx';
import HabitForm from './components/HabitForm/HabitForm.jsx';
import Heatmap from './components/Heatmap/Heatmap.jsx';
import StatsPanel from './components/StatsPanel/StatsPanel.jsx';
import './App.css';

function App() {
  const [habits, setHabits] = useState(null); // null means "still loading"
  const [stats, setStats] = useState(null);
  const [view, setView] = useState('today'); // 'today', 'history' or 'stats'
  const [form, setForm] = useState(null); // null = closed, otherwise { habit }
  const [error, setError] = useState('');

  // Get the latest habits and stats from the server
  async function loadData() {
    try {
      const [newHabits, newStats] = await Promise.all([api.getHabits(), api.getStats()]);
      setHabits(newHabits);
      setStats(newStats);
      setError('');
    } catch (problem) {
      setError(problem.message);
    }
  }

  // Load the data once, when the app first opens
  useEffect(() => {
    loadData();
  }, []);

  async function handleToggle(id, date) {
    try {
      await api.toggleHabit(id, date);
      await loadData();
    } catch (problem) {
      setError(problem.message);
    }
  }

  // The form shows its own errors, so these two let problems pass through to it
  async function handleSave(details) {
    if (form.habit) {
      await api.updateHabit(form.habit.id, details);
    } else {
      await api.createHabit(details);
    }
    setForm(null);
    await loadData();
  }

  async function handleDelete() {
    await api.deleteHabit(form.habit.id);
    setForm(null);
    await loadData();
  }

  const doneCount = habits?.filter((habit) => habit.doneToday).length ?? 0;
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className={`app app--${view}`}>
      <Nav view={view} onChange={setView} onAdd={() => setForm({ habit: null })} />

      <main className="app__main">
        <header className="app__header">
          <p className="app__date">{today}</p>
          <h1>{view === 'history' ? 'History' : 'Today'}</h1>
          {view !== 'history' && habits?.length > 0 && (
            <>
              <p className="app__summary">
                {doneCount === habits.length
                  ? 'All done. See you tomorrow!'
                  : `${doneCount} of ${habits.length} done`}
              </p>
              <progress value={doneCount} max={habits.length} aria-label="Habits done today" />
            </>
          )}
          {view === 'history' && (
            <p className="app__summary">Your last 4 weeks. Tap a day to fix one you missed.</p>
          )}
        </header>

        {error && (
          <div className="app__error" role="alert">
            <p>{error}</p>
            <button type="button" onClick={loadData}>Try again</button>
          </div>
        )}

        {!habits && !error && <p>Loading your habits...</p>}

        {habits?.length === 0 && (
          <div className="app__empty">
            <h2>No habits yet</h2>
            <p>Start with something small that you can do every day.</p>
            <button type="button" onClick={() => setForm({ habit: null })}>
              Add your first habit
            </button>
          </div>
        )}

        <div className="app__grid">
          {habits?.map((habit) =>
            view === 'history' ? (
              <Heatmap key={habit.id} habit={habit} onToggle={handleToggle} />
            ) : (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={() => handleToggle(habit.id)}
                onEdit={() => setForm({ habit })}
              />
            )
          )}
        </div>
      </main>

      <aside className="app__stats">{stats && <StatsPanel stats={stats} />}</aside>

      {form && (
        <HabitForm
          habit={form.habit}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setForm(null)}
        />
      )}
    </div>
  );
}

export default App;