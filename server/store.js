// Reads and saves the habits file, so the rest of the server never touches it directly.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('./data/habits.json', import.meta.url);

// Load the file and turn the JSON text into a JavaScript array
export function readHabits() {
  return JSON.parse(readFileSync(FILE, 'utf-8'));
}

// Turn the array back into JSON text and save it
export function saveHabits(habits) {
  writeFileSync(FILE, JSON.stringify(habits, null, 2));
}