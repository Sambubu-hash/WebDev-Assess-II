# Streakly - Habit Tracker

A responsive single page application for building daily habits, made with React (front-end) and Express.js (back-end) for Web Dev II (CCO5104-20).

## Features

- Add, edit and delete habits, each with its own icon and colour
- Tick off habits each day and build up streaks
- See the last 4 weeks of each habit, and tap a day to correct it
- View weekly statistics and the longest current streak
- Layouts for phone, tablet and desktop, with light and dark mode

## How to run

You need Node.js 22.12 or newer.

1. Install the dependencies:
   ```
   npm install
   ```
2. Start the app (this runs the server and the front-end together):
   ```
   npm run dev
   ```
3. Open http://localhost:5173 in your browser.

Ports 5173 and 3001 need to be free.

## Project structure

```
server/
  index.js          Starts the Express server
  habitRoutes.js    The API routes
  streaks.js        Streak and statistics calculations
  store.js          Reads and saves the data file
  data/habits.json  The saved habits
src/
  main.jsx          Starts React
  App.jsx           Holds the data and lays out the page
  api.js            Sends requests to the server
  index.css         Global colours, spacing and fonts
  App.css           Page layout for each screen size
  components/       Nav, HabitCard, HabitForm, Heatmap and StatsPanel
```

## API routes

| Method | Route | What it does |
|---|---|---|
| GET | `/api/habits` | Gets all habits with their streaks and history |
| GET | `/api/habits/stats` | Gets the weekly statistics |
| POST | `/api/habits` | Creates a habit |
| PUT | `/api/habits/:id` | Edits a habit |
| DELETE | `/api/habits/:id` | Deletes a habit |
| POST | `/api/habits/:id/toggle` | Ticks or unticks a habit for a day |

## AI acknowledgement

Parts of this project were developed with help from Claude (Anthropic). 