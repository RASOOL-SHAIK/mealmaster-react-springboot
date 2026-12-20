import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Remove React.StrictMode for now (it can cause double renders)
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
);