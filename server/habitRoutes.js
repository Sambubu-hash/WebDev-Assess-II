// All the /api/habits routes: what the server does for each type of request.
import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { readHabits, saveHabits } from './store.js';
import { addDetails, dateText, getStats } from './streaks.js';

const router = Router();

// Check the details sent by the form. Returns an error message, or null if all is well.
function checkHabit({ name, emoji, colour }) {
  if (typeof name !== 'string' || !name.trim()) return 'Please give your habit a name.';
  if (name.trim().length > 40) return 'Please keep the name under 40 characters.';
  if (typeof emoji !== 'string' || !emoji) return 'Please choose an icon.';
  if (!/^#[0-9a-f]{6}$/i.test(colour)) return 'Please choose a colour.';
  return null;
}

// GET /api/habits: send back every habit with its streaks and history
router.get('/', (req, res) => {
  res.json(readHabits().map(addDetails));
});

// GET /api/habits/stats: send back the summary numbers
router.get('/stats', (req, res) => {
  res.json(getStats(readHabits()));
});

// POST /api/habits: create a new habit
router.post('/', (req, res) => {
  const details = req.body ?? {};
  const error = checkHabit(details);
  if (error) return res.status(400).json({ error });

  const newHabit = {
    id: randomUUID(),
    name: details.name.trim(),
    emoji: details.emoji,
    colour: details.colour,
    completedDates: [],
  };

  const habits = readHabits();
  habits.push(newHabit);
  saveHabits(habits);
  res.status(201).json(addDetails(newHabit));
});

// PUT /api/habits/:id: edit a habit
router.put('/:id', (req, res) => {
  const details = req.body ?? {};
  const error = checkHabit(details);
  if (error) return res.status(400).json({ error });

  const habits = readHabits();
  const habit = habits.find((item) => item.id === req.params.id);
  if (!habit) return res.status(404).json({ error: 'Habit not found.' });

  habit.name = details.name.trim();
  habit.emoji = details.emoji;
  habit.colour = details.colour;
  saveHabits(habits);
  res.json(addDetails(habit));
});

// DELETE /api/habits/:id: remove a habit
router.delete('/:id', (req, res) => {
  const habits = readHabits();
  const remaining = habits.filter((item) => item.id !== req.params.id);
  if (remaining.length === habits.length) {
    return res.status(404).json({ error: 'Habit not found.' });
  }

  saveHabits(remaining);
  res.status(204).end();
});

// POST /api/habits/:id/toggle: tick or untick a habit for one day
router.post('/:id/toggle', (req, res) => {
  const date = req.body?.date ?? dateText(0);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > dateText(0)) {
    return res.status(400).json({ error: 'That date is not valid.' });
  }

  const habits = readHabits();
  const habit = habits.find((item) => item.id === req.params.id);
  if (!habit) return res.status(404).json({ error: 'Habit not found.' });

  // If the day is already ticked, remove it. If not, add it.
  if (habit.completedDates.includes(date)) {
    habit.completedDates = habit.completedDates.filter((item) => item !== date);
  } else {
    habit.completedDates.push(date);
  }
  saveHabits(habits);
  res.json(addDetails(habit));
});

export default router;