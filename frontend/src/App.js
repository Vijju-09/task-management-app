import React from 'react';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  // Get the current URL pathname (e.g., "/login" or "/register")
  const path = window.location.pathname;
  
  // Quick auth check: see if token exists
  const token = localStorage.getItem('token');

  // If trying to access dashboard but no token, force them to login page
  if (!token && path !== '/login' && path !== '/register') {
    window.location.pathname = '/login';
    return null;
  }

  // Simple routing condition setup
  if (path === '/login') {
    return <Login />;
  }
  
  if (path === '/register') {
    return <Register />;
  }

  // Default fallback route renders the core application features
  return <Dashboard />;
}

export default App;