import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
// Import Python, React, and C++ from Simple Icons
import { SiPython, SiReact, SiCplusplus } from 'react-icons/si';
// Import Java and AWS from different sets for better compatibility
import { DiJava } from 'react-icons/di'; 
import { FaAws } from 'react-icons/fa'; 
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-split">
      <div className="hero-content-left">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">
            Hi, I'm <br />
            <span className="accent-text">Gopika S</span>
          </h1>
          <h2 className="hero-subtitle">Software Developer | AI & ML Enthusiast</h2>
          <p className="hero-description">
            Computer Science and Engineering student at **SECE**. 
            Building scalable applications with **Java, Python, and React**.
          </p>
          
          <div className="hero-cta-group">
            <button className="btn-primary">View My Work <FiArrowRight /></button>
            <button className="btn-secondary">Get in Touch</button>
          </div>
        </motion.div>
      </div>

      <div className="hero-visual-right">
        <motion.div 
          className="profile-frame"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="profile-image-container">
            <img src="/profile.jpg" alt="Gopika S" />
          </div>
          
          {/* Using the updated icon variables */}
          <div className="floating-icon icon-1" title="Python"><SiPython /></div>
          <div className="floating-icon icon-2" title="React"><SiReact /></div>
          <div className="floating-icon icon-3" title="AWS"><FaAws /></div>
          <div className="floating-icon icon-4" title="Java"><DiJava /></div>
          
          <div className="glow-circle"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;