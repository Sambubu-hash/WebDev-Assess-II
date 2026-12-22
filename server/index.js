// Starts the Express server and connects the habit routes.
import express from 'express';
import habitRoutes from './habitRoutes.js';

const app = express();
const PORT = 3001;

// Lets Express read JSON sent from the front-end
app.use(express.json());

app.use('/api/habits', habitRoutes);

app.listen(PORT, () => {
  console.log(`Streakly server running on http://localhost:${PORT}`);
});