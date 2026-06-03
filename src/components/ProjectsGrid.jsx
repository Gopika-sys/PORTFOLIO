import React from 'react';
import { motion as Motion } from 'framer-motion';
import { staggerCards, cardVariant } from '../animations/pageVariants';

const projects = [
  {
    title: 'Employee Retention Prediction System',
    description: 'A predictive analytics tool for HR teams to identify employee churn risk using scikit-learn, feature engineering, and explainability reports, wrapped in a Streamlit dashboard.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=500&fit=crop'
  },
  {
    title: 'Blood Donation Management System',
    description: 'Full-stack platform for donor registration, inventory tracking, and blood bank workflows using Django and MongoDB, with user authentication and admin operations.',
    tech: ['Django', 'MongoDB', 'REST APIs', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1584467735870-f207a96aad90?w=800&h=500&fit=crop'
  },
  {
    title: 'Bank Management System',
    description: 'CLI and GUI Java application implementing account operations, transaction history, authentication, and multi-user handling using OOP design patterns.',
    tech: ['Java', 'JavaFX', 'OOP', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1534691571224-68f9c02b84bf?w=800&h=500&fit=crop'
  },
  {
    title: 'PDF Merger',
    description: 'Utility script to merge multiple PDF documents with command-line options, error validation, and file management for batch processing.',
    tech: ['Python', 'PyPDF2', 'CLI', 'Scripting'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=500&fit=crop'
  },
  {
    title: 'iPhone UI Clone',
    description: 'Responsive prototype of iPhone app UI built using React and Tailwind CSS, featuring interactive components and state-driven navigation experiences.',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'Responsive Design'],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=500&fit=crop'
  },
];

const ProjectCard = ({ project }) => (
  <Motion.article
    className="project-card"
    variants={cardVariant}
    whileHover={{
      translateY: -8,
      boxShadow: '0 20px 40px rgba(18, 60, 139, 0.2)',
      scale: 1.02
    }}
    transition={{ type: 'spring', stiffness: 260, damping: 25 }}
  >
    <div className="project-image">
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        width="400"
        height="250"
      />
    </div>
    <div className="project-content">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-tech">
        {project.tech.map((tech) => (
          <span key={tech} className="tech-tag">{tech}</span>
        ))}
      </div>
    </div>
  </Motion.article>
);

const ProjectsGrid = () => (
  <Motion.div className="projects-grid" variants={staggerCards} initial="initial" animate="animate">
    {projects.map((project) => (
      <ProjectCard key={project.title} project={project} />
    ))}
  </Motion.div>
);

export default ProjectsGrid;