import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './Pages/LoginPage';
import Home from './Pages/Home';
import ProfilePage from './Pages/ProfilePage';
import ProfileSettings from './Pages/ProfileSettings';
import { ToastContainer, c, toast } from 'react-toastify';
import Search from './Pages/Search';
import { Provider } from 'react-redux';
import store from './store';
import ChatOnline from './Pages/ChatOnline';
import Auth from "./Pages/Auth"


function App() {
  const userToken = localStorage.getItem("user")
  return (
    <Provider store={store}>
      <div className="b">
        <Router>
          <Routes>
            <Route path="/" element={userToken ? <Home/> : <Auth />} />
            <Route path="/login" element={userToken ? <Home/> :<Auth />} />
            <Route path="/profile" element={userToken? <ProfilePage/> :<Auth />} />
            <Route path="/setting" element={userToken? <ProfileSettings/> :<Auth />} />
            <Route path="/search" element={userToken? <Search/> :<Auth />} />
            <Route path="/chat" element={userToken? <ChatOnline/> :<Auth />} />

            
          </Routes>
        </Router>
        <ToastContainer/>
      </div>
    </Provider>
  );
}

export default App;
