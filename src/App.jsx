import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjectCaseStudy from './pages/ProjectCaseStudy';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<ProjectCaseStudy />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
