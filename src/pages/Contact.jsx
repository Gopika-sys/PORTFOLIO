import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { pageTransition } from '../animations/pageVariants';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Motion.section
      className="section card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={pageTransition}
    >
      <h2 className="section-title">Contact</h2>
      <p className="section-text">I’m currently open to new opportunities. Message me for collaborations, roles, or technical partnerships.</p>
      <p className="contact-meta">Email: <a href="mailto:your-email@example.com">your-email@example.com</a></p>
      <p className="contact-meta">GitHub: <a href="https://github.com/your-username" target="_blank" rel="noreferrer">github.com/your-username</a></p>
      <p className="contact-meta">LinkedIn: <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noreferrer">linkedin.com/in/your-profile</a></p>
      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="form-grid">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
        </div>
        <input type="text" placeholder="Subject" required />
        <textarea rows="5" placeholder="Message" required />
        <button type="submit" className="btn-primary">Send Message</button>
      </form>
      {submitted && <p className="success-note">Thank you! Your message has been sent.</p>}
    </Motion.section>
  );
};

export default Contact;
