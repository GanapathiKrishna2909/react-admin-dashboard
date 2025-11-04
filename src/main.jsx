import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { store } from './store/store.js';
import './index.css';

// Initialize dark mode from user preference
const initDarkMode = () => {
  const stored = localStorage.getItem('darkMode');
  if (stored === 'true' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
};

initDarkMode();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
);

// Updated: 2023-10-10

// Updated: 2023-10-16

// Updated: 2023-11-13

// Updated: 2023-12-06

// Updated: 2024-02-12

// Updated: 2024-04-24

// Updated: 2024-05-09

// Updated: 2024-05-13

// Updated: 2024-07-24

// Updated: 2024-09-20

// Updated: 2024-10-25

// Updated: 2024-12-05

// Updated: 2025-01-01

// Updated: 2025-01-07

// Updated: 2025-02-13

// Updated: 2025-08-27

// Updated: 2025-09-24

// Updated: 2025-09-30

// Updated: 2025-10-02

// Updated: 2025-11-04
