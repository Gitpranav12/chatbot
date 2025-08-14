import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Ye error ignore karne ka code imports ke baad likha hai, allowed hai
window.onerror = function (message) {
  if (message === "Script error.") {
    return true; // Ignore karega
  }
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
