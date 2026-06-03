import React from "react";
import "./Certifications.css";
import { HiOutlineExternalLink, HiOutlineBadgeCheck } from "react-icons/hi";

const Certifications = () => {
  const certs = [
    {
      title: "Mastering Data Structures and Algorithms using C and C++",
      issuer: "Udemy",
      id: "UC-16a84f09-0788-4c93-aa58-f689eb1b742c",
      date: "Mar 2025",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg",
      color: "#a435f0",
      link: "https://www.udemy.com/certificate/UC-16a84f09-0788-4c93-aa58-f689eb1b742c/"
    },
    {
      title: "SQL Basic",
      issuer: "HackerRank",
      id: "374a007544e0",
      date: "2025",
      image: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
      color: "#2ec866",
      link: "https://www.hackerrank.com/certificates/374a007544e0"
    },
    {
      title: "The Complete Java Programming Mastery",
      issuer: "Udemy",
      id: "UC-27cfd2a5-7702-43d1-ab04-3b3128bbd83c",
      date: "2025",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg",
      color: "#a435f0",
      link: "https://www.udemy.com/certificate/UC-27cfd2a5-7702-43d1-ab04-3b3128bbd83c/"
    },
    {
      title: "Top DBMS Interview Questions",
      issuer: "CodeChef",
      id: "9723a41",
      date: "2025",
      image: "https://cdn.codechef.com/images/cc-logo.svg",
      color: "#5b4638",
      link: "https://www.codechef.com/certificates/public/9723a41" 
    },
    {
      title: "Certificate for C & C++ Training",
      issuer: "IIT Bombay",
      id: "Spoken Tutorial",
      date: "2025",
      image: "https://upload.wikimedia.org/wikipedia/en/1/1d/IIT_Bombay_Logo.svg",
      color: "#1e3a8a",
      link: "#"
    }
  ];

  return (
    <div className="cert-page">
      <div className="full-viewport-container">
        {/* HEADING SECTION */}
        <div className="cert-header-section">
          <h1>Professional Certifications</h1>
          <p>Verified technical credentials and academic milestones</p>
        </div>

        {/* BENTO GRID */}
        <div className="cert-grid">
          {certs.map((cert, index) => (
            <div key={index} className="cert-card" style={{"--accent": cert.color}}>
              <div className="cert-badge-icon">
                <HiOutlineBadgeCheck />
              </div>
              
              <div className="cert-image-container">
                <img src={cert.image} alt={cert.issuer} className="issuer-img" />
              </div>

              <div className="cert-content">
                <h3>{cert.title}</h3>
                <span className="issuer-name">{cert.issuer}</span>
                
                <div className="cert-meta-info">
                  <div className="meta-block">
                    <span className="m-label">Issued Date</span>
                    <span className="m-val">{cert.date}</span>
                  </div>
                  <div className="meta-block">
                    <span className="m-label">Credential ID</span>
                    <span className="m-val">{cert.id}</span>
                  </div>
                </div>

                {/* THE WORKING LINK */}
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="view-cert-btn"
                >
                  Verify Record <HiOutlineExternalLink />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;