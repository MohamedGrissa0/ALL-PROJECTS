// src/redux/store.js
import { createStore, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';
import { thunk } from 'redux-thunk'; // Named import
import authReducer from './authReducer';

// Create the Redux store with the authReducer and apply the thunk middleware
const store = createStore(authReducer, applyMiddleware(thunk));

// Create a Redux provider component to wrap your app
export const ReduxProvider = ({ children }) => (
  <Provider store={store}>{children}</Provider>
);

export default store; // Optionally export the store for direct access if needed
