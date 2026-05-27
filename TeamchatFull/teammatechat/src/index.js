// src/index.js
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { ReduxProvider } from './redux/store';

ReactDOM.render(
  <ReduxProvider>
    <App />
  </ReduxProvider>,
  document.getElementById('root')
);
