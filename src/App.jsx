import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import AnimatedRoutes from './components/AnimatedRoutes';
import './App.css';

function App() {
  return (
    <div className="app-root">
      <ParticlesBackground />
      <Router>
        <Navbar />
        <main className="app-main">
          <div className="container">
            <AnimatedRoutes />
          </div>
        </main>
      </Router>
    </div>
  );
}

export default App;

