// Top-level component: holds the data, talks to the server and lays out the page.
import { useEffect, useState } from 'react';
import * as api from './api.js';
import HabitCard from './components/HabitCard/HabitCard.jsx';
import HabitForm from './components/HabitForm/HabitForm.jsx';
import './App.css';

function App() {
  const [habits, setHabits] = useState(null); // null means "still loading"
  const [form, setForm] = useState(null); // null = closed, otherwise { habit }
  const [error, setError] = useState('');

  // Get the latest habits from the server
  async function loadData() {
    try {
      setHabits(await api.getHabits());
      setError('');
    } catch (problem) {
      setError(problem.message);
    }
  }

  // Load the data once, when the app first opens
  useEffect(() => {
    loadData();
  }, []);

  async function handleToggle(id) {
    try {
      await api.toggleHabit(id);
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

  return (
    <main className="app">
      <header className="app__header">
        <h1>Today</h1>
        <button type="button" onClick={() => setForm({ habit: null })}>
          Add habit
        </button>
      </header>

      {error && <p role="alert">{error}</p>}
      {!habits && !error && <p>Loading your habits...</p>}

      <div className="app__grid">
        {habits?.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={() => handleToggle(habit.id)}
            onEdit={() => setForm({ habit })}
          />
        ))}
      </div>

      {form && (
        <HabitForm
          habit={form.habit}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setForm(null)}
        />
      )}
    </main>
  );
}

export default App;