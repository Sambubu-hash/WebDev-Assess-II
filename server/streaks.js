// All the date and streak calculations live here.

// Turn a date into text like "2026-12-22", going back a number of days if needed
export function dateText(daysAgo = 0) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// Count back day by day until we reach a day that was missed
function currentStreak(dates) {
  // If today isn't ticked yet, start from yesterday so the streak isn't lost early
  let daysAgo = dates.includes(dateText(0)) ? 0 : 1;
  let streak = 0;
  while (dates.includes(dateText(daysAgo))) {
    streak += 1;
    daysAgo += 1;
  }
  return streak;
}

// Go through every completed day in order and remember the longest run
function bestStreak(dates) {
  const oneDay = 24 * 60 * 60 * 1000;
  let best = 0;
  let run = 0;
  let previous = null;

  for (const text of [...dates].sort()) {
    const time = Date.parse(text);
    run = time - previous === oneDay ? run + 1 : 1;
    best = Math.max(best, run);
    previous = time;
  }
  return best;
}

// Add the calculated details to a habit before it is sent to the front-end
export function addDetails(habit) {
  const { completedDates, ...basics } = habit;

  // The last 28 days, oldest first, for the history grid
  const history = [];
  for (let daysAgo = 27; daysAgo >= 0; daysAgo -= 1) {
    const date = dateText(daysAgo);
    history.push({ date, done: completedDates.includes(date) });
  }

  return {
    ...basics,
    doneToday: completedDates.includes(dateText(0)),
    currentStreak: currentStreak(completedDates),
    bestStreak: bestStreak(completedDates),
    history,
  };
}

// Work out the summary numbers for the stats panel
export function getStats(habits) {
  const week = [];
  for (let daysAgo = 6; daysAgo >= 0; daysAgo -= 1) {
    const date = dateText(daysAgo);
    const done = habits.filter((habit) => habit.completedDates.includes(date)).length;
    week.push({ date, done });
  }

  const totalDone = week.reduce((sum, day) => sum + day.done, 0);
  const possible = habits.length * 7;

  // Put the longest current streak first, then take that habit
  const [top] = habits.map(addDetails).sort((a, b) => b.currentStreak - a.currentStreak);

  return {
    week,
    totalHabits: habits.length,
    completionRate: possible === 0 ? 0 : Math.round((totalDone / possible) * 100),
    topHabit: top?.currentStreak > 0 ? top : null,
  };
}