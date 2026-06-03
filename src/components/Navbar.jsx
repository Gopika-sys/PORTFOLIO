import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';

const items = [
  { label: 'Home', path: '/' },
  { label: 'Certificates', path: '/certificates' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <Motion.nav
      className="app-navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      <div className="navbar-inner">
        <div className="navbar-brand">
          <Link to="/">Gopika S</Link>
          <span>Software Developer | AI & ML Enthusiast</span>
        </div>
        <ul className="navbar-links">
          {items.map((item) => (
            <li key={item.path}>
              <Link className={location.pathname === item.path ? 'active' : ''} to={item.path}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Motion.nav>
  );
};

export default Navbar;