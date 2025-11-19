// src/App.js
import React from 'react';
import './App.css'; // CSS for styling
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import Register from './pages/Register'; // Register component
import AdminCVs from './pages/AdminCVs';
import UploadCV from './pages/UploadCV';
import Dashboard from './pages/Dashboard'; // <-- import Dashboard

function App() {
  return (
    <Router>
      <div className="App">
        {/* NAVBAR */}
        <nav style={{ padding: "15px", background: "#f5f5f5", marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: 20 }}>Home</Link>
          <Link to="/jobs" style={{ marginRight: 20 }}>Jobs</Link>
          <Link to="/upload-cv" style={{ marginRight: 20 }}>Upload CV</Link>
          <Link to="/dashboard" style={{ marginRight: 20 }}>Dashboard</Link> {/* <-- link to dashboard */}
          <Link to="/login" style={{ marginRight: 20 }}>Login</Link>
          <Link to="/register" style={{ marginRight: 20 }}>Register</Link>
          <Link to="/admin/cvs">Admin CVs</Link>
        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/upload-cv" element={<UploadCV />} />
          <Route path="/dashboard" element={<Dashboard />} /> {/* <-- dashboard route */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/cvs" element={<AdminCVs />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
