// Top-level component. For now it just proves the setup works.
// Later it will load habits from the Express server and hold the main layout.
function App() {
  return (
    <main className="app">
      <h1>Streakly</h1>
      <p>Build good habits, one day at a time.</p>
    </main>
  );
}

export default App;