
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SentimentAnalyzer from './pages/SentimentAnalyzer';
import About from './pages/About';
import Contact from './pages/Contact';
import Support from './pages/Support';
import Feedback from './pages/Feedback';

export default function App(){
  return (
    <div className="min-h-screen" style={{background:'var(--bg)', color:'var(--text)'}}>
      <Navbar />
      <main className="w-full px-10 py-8 overflow-x-hidden">

        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/analyzer" element={<SentimentAnalyzer />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/support" element={<Support />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
    </div>
  );
}
