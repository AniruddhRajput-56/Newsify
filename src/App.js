import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// Import styles
import './styles.css';

/**
 * App Component
 * Main component that manages routing and language state
 */
function App() {
  // State to manage current language
  const [language, setLanguage] = useState('en');

  // Handle language change
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Navigation Bar */}
        <Navbar language={language} onLanguageChange={handleLanguageChange} />

        {/* Main Content */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home language={language} />} />
            <Route path="/category/:category" element={<Home language={language} />} />
            <Route path="/search/:query" element={<Home language={language} />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
