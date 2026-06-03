import React from 'react';
import { motion as Motion } from 'framer-motion';
import './projects.css';

const featuredProjects = [
  {
    title: 'Employee Retention Prediction System',
    description: 'Predict employee churn risk using ML and deliver actionable HR insights via a Streamlit dashboard.',
    tech: ['Python', 'scikit-learn', 'Streamlit', 'Pandas'],
    github: 'https://github.com/Gopika-sys/EMPLOYEE-RETENTION-PREDICTION-SYSTEM',
  },
  {
    title: 'PDF Merger',
    description: 'Utility to combine multiple PDFs with error handling and bulk processing support.',
    tech: ['Python', 'PyPDF2', 'CLI'],
    github: 'https://github.com/Gopika-sys/PDF-MERGER',
  },
  {
    title: 'iPhone UI Clone',
    description: 'Responsive prototype of iPhone app UI built with React and Tailwind CSS.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/Gopika-sys/IPHONE',
  },
];

const aiMlProjects = [
  {
    title: 'Employee Retention Prediction',
    description: 'Machine learning model for predicting employee retention with performance metrics and feature insights.',
    tech: ['Python', 'scikit-learn', 'Data Analysis'],
    github: 'https://github.com/Gopika-sys/EMPLOYEE-RETENTION-PREDICTION',
  },
  {
    title: 'Employee Retention Analysis',
    description: 'Data analytics pipelines for retention trends, visualization, and HR optimization guidance.',
    tech: ['Python', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/Gopika-sys/Employee-Retention-Analaysis',
  },
];

const otherProjects = [
  {
    title: 'Movie Watchlist',
    description: 'Web app to save and review movies with watchlist and rating features.',
    tech: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/Gopika-sys/MOVIE-WATCHLIST',
  },
  {
    title: 'Time Traveler Chatbot',
    description: 'A fun AI chatbot that simulates conversations across different historical eras.',
    tech: ['JavaScript', 'Node.js', 'Express'],
    github: 'https://github.com/Gopika-sys/Time_Traveler_Chatbot',
  },
  {
    title: 'Student Form',
    description: 'Student information form with validation and a clean dashboard view.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Gopika-sys/Student-Form',
  },
  {
    title: 'QuickShow',
    description: 'Fast and interactive web app for event listing and management.',
    tech: ['React', 'CSS'],
    github: 'https://github.com/Gopika-sys/QuickShow',
  },
  {
    title: 'ShowTime',
    description: 'Schedule management application for screenings and events.',
    tech: ['React', 'Tailwind CSS'],
    github: 'https://github.com/Gopika-sys/ShowTime',
  },
  {
    title: 'foodconnect',
    description: 'Community-driven platform for sharing and discovering food events.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Gopika-sys/foodconnect',
  },
];

const fullStackProjects = [
  {
    title: 'Seva Food Sharing Frontend',
    description: 'Frontend for a food sharing network using modern UI patterns and real-time updates.',
    tech: ['React', 'Tailwind CSS', 'REST API'],
    github: 'https://github.com/Gopika-sys/seva-the-food-sharing-frontend',
  },
  {
    title: 'Seva Food Sharing Backend',
    description: 'Backend API with user management and donation workflows for Food Sharing platform.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Gopika-sys/seva-the-food-sharing-backend',
  },
  {
    title: 'Taxora',
    description: 'Tax services app with calculator and user verification features.',
    tech: ['Django', 'Python', 'JavaScript'],
    github: 'https://github.com/Gopika-sys/taxora',
  },
  {
    title: 'Virus Protect',
    description: 'Security tool suite for threat monitoring and defense protocol demonstration.',
    tech: ['Python', 'Django', 'API'],
    github: 'https://github.com/Gopika-sys/Virus-Protect',
  },
];

const utilitiesProjects = [
  {
    title: 'PDF Merger (Utility)',
    description: 'Script to combine PDFs with file validation and logging support.',
    tech: ['Python', 'PyPDF2'],
    github: 'https://github.com/Gopika-sys/PDF_MERGER_',
  },
];

const projectSections = [
  { title: 'Featured Projects', items: featuredProjects },
  { title: 'AI / ML Projects', items: aiMlProjects },
  { title: 'Other Projects', items: otherProjects },
  { title: 'Full Stack / Web Projects', items: fullStackProjects },
  { title: 'Utilities / Python Tools', items: utilitiesProjects },
];

const getRepoImage = (githubUrl) => {
  try {
    const url = new URL(githubUrl);
    const segments = url.pathname.split('/').filter(Boolean);
    if (segments.length >= 2) {
      const repoName = segments[1];
      return `https://opengraph.githubassets.com/1/Gopika-sys/${repoName}`;
    }
  } catch (e) {
    console.warn('Invalid GitHub URL:', githubUrl);
  }
  return 'https://opengraph.githubassets.com/1/Gopika-sys/EMPLOYEE-RETENTION-PREDICTION-SYSTEM';
};

const ProjectCard = ({ project }) => {
  const imageUrl = getRepoImage(project.github);

  return (
    <article className="project-card link-preview-card">
      <div className="project-image-wrap">
        <img className="project-image" src={imageUrl} alt={`${project.title} screenshot`} loading="lazy" />
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p className="preview-description">{project.description}</p>
        <p className="github-link-text">{project.github}</p>
        <div className="project-meta">
          <div className="project-tech">
            {project.tech.map((item) => (
              <span className="tag" key={`${project.title}-${item}`}>{item}</span>
            ))}
          </div>
          <a href={project.github} target="_blank" rel="noreferrer" className="btn-primary">View Code</a>
        </div>
      </div>
    </article>
  );
};

const Projects = () => (
  <div className="projects-page">
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <p className="section-text">A professional collection of my real-world projects with direct GitHub source links.</p>
      </div>

      {projectSections.map((section) => (
        <div key={section.title} className="projects-section">
          <h3 className="sub-section-title">{section.title}</h3>
          <div className="projects-grid">
            {section.items.map((project) => (
              <ProjectCard key={project.github} project={project} />
            ))}
          </div>
        </div>
      ))}
    </section>
  </div>
);

export default Projects;
