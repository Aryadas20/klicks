import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <nav style={navStyle}>
        <Link to="/login" style={linkStyle}>Login</Link>
        <Link to="/register" style={linkStyle}>Register</Link>
        <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
      </nav>
      <div style={containerStyle}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

const Home = () => (
  <div>
    <h2>Welcome to the Klickks Auth System</h2>
    <p>Please use the navigation bar to log in or register.</p>
  </div>
);

const navStyle = {
  backgroundColor: '#333',
  padding: '10px 20px',
  display: 'flex',
  justifyContent: 'flex-start',
  gap: '20px'
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1.2rem'
};

const containerStyle = {
  padding: '20px',
  maxWidth: '600px',
  margin: 'auto',
  textAlign: 'center'
};

export default App;
