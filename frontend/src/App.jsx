import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

import Landing from './pages/Landing';
import Home from './pages/Home';
import NoPage from './pages/NoPage';
import SignUp from './pages/signUp';
import Login from './pages/Login';
import Editor from './pages/Editor';
import About from './pages/About';
import Contact from './pages/Contact';

const App = () => {
  // ✅ Check login status
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page (always visible to all users) */}
        <Route path="/" element={<Landing />} />

        {/* Home — only for logged-in users */}
        <Route
          path="/home"
          element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
        />

        {/* About & Contact — accessible only when logged in */}
        <Route
          path="/about"
          element={isLoggedIn ? <About /> : <Navigate to="/login" />}
        />
        <Route
          path="/contact"
          element={isLoggedIn ? <Contact /> : <Navigate to="/login" />}
        />

        {/* Auth pages */}
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        {/* Project Editor */}
        <Route
          path="/editor/:projectID"
          element={isLoggedIn ? <Editor /> : <Navigate to="/login" />}
        />

        {/* 404 / NoPage */}
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
