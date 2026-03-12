import React from 'react';
import { createRoot } from 'react-dom/client';
// Using App.js from components folder assuming it exists, or provide a basic fallback if it doesn't run.

const AppFallback = () => (
  <div>
    <h1>Welcome to CourseNest (Frontend)</h1>
    <p>React is connected successfully!</p>
  </div>
);

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<AppFallback />);
