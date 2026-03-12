import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { Analyzer } from './pages/Analyzer';
import { Results } from './pages/Results';
import { Explanation } from './pages/Explanation';
import { Suggestions } from './pages/Suggestions';
import { SafeContent } from './pages/SafeContent';
import { Dashboard } from './pages/Dashboard';
import { SafetyTips } from './pages/SafetyTips';
import { About } from './pages/About';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyzer" element={<Analyzer />} />
            <Route path="/results" element={<Results />} />
            <Route path="/explanation" element={<Explanation />} />
            <Route path="/suggestions" element={<Suggestions />} />
            <Route path="/safe-content" element={<SafeContent />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tips" element={<SafetyTips />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
