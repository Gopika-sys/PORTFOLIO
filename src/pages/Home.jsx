import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import Hero from '../components/Hero'; 
import ProjectsGrid from '../components/ProjectsGrid';
import './Home.css'; // CRITICAL: This file must exist in src/pages/

const Home = () => {
  return (
    <div className="home-container">
      {/* SECTION 1: THE HERO (Visual Branding) */}
      <Hero />

      {/* SECTION 2: OVERVIEW & STATS */}
      <section className="home-section about-preview">
        <div className="section-content">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="about-text-wrapper"
          >
            <span className="section-tag">01. Overview</span>
            <h2 className="display-title">Software Developer & <br/><span>AI/ML Enthusiast</span></h2>
            <p className="lead-text">
              I’m <strong>Gopika S</strong>, a Computer Science student at SECE. I specialize in bridging 
              the gap between complex data and intuitive user experiences using <strong>Java, Python, and React.js</strong>.
            </p>
            
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-num">213</span>
                <span className="stat-label">LeetCode Solved</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">Gold</span>
                <span className="stat-label">SQL Achievement</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: FEATURED PROJECTS */}
      <section className="home-section projects-featured">
        <div className="section-content">
          <div className="section-header-flex">
            <div>
              <span className="section-tag">02. Selected Work</span>
              <h2 className="display-title">Featured Projects</h2>
            </div>
            <a href="/projects" className="text-link">Explore Gallery <FiArrowRight /></a>
          </div>
          {/* Displays top projects like EcoSortAI and ShowTime */}
          <ProjectsGrid limit={3} />
        </div>
      </section>

      {/* SECTION 4: CONTACT CALL-TO-ACTION */}
      <section className="home-section contact-cta" id="contact">
        <div className="cta-box">
          <h2 className="cta-title">Let’s build something <br/>extraordinary.</h2>
          <p className="cta-sub">Open for full-time roles, internships, and freelance collaborations.</p>
          
          <div className="cta-socials">
            <a href="mailto:gopika@example.com" title="Email"><FiMail /></a>
            <a href="https://github.com/Gopikacs24" target="_blank" rel="noreferrer" title="GitHub"><FiGithub /></a>
            <a href="https://linkedin.com/in/gopika" target="_blank" rel="noreferrer" title="LinkedIn"><FiLinkedin /></a>
          </div>
          
          <a href="mailto:gopika@example.com" className="primary-cta-button">
            Start a Conversation
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;