import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './i18n'; // Initialize i18n

console.log('main.jsx: Pokrećem React...');

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) throw new Error("Element 'root' nije pronađen!");

  const root = ReactDOM.createRoot(rootElement);
  console.log('main.jsx: React root je stvoren.');

  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log('main.jsx: App komponenta je renderirana.');
} catch (error) {
  console.error('Greška u main.jsx:', error);
  document.body.innerHTML = `<div style="color: red; padding: 20px;">
    <h1>Greška u Reactu!</h1>
    <pre>${error.stack}</pre>
  </div>`;
}