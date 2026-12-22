// Entry point: finds the #root div in index.html and renders my App component into it.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  // StrictMode adds extra warnings during development to help catch mistakes
  <StrictMode>
    <App />
  </StrictMode>
);