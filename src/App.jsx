import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import HomePage from './pages/homepage';
import AboutPage from './pages/aboutpage';
import ContactPage from './pages/contactpage';

const App = () => {
  const redirect = useNavigate();
  return (
    <div>
        <ul>
          <li>Home</li>
          <li>about</li>
          <li>contact</li>
          <li><button onClick={() => redirect('/about')}>About</  button></li>
        </ul>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  );
};

export default App;