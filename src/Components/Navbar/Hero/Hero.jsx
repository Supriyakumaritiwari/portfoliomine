import React from 'react';
import './Hero.css';
import AnchorLink from 'react-anchor-link-smooth-scroll';

const RESUME_FILE = 'Supriya_Kumari_resume.pdf';
// Works for CRA, Vite, GH Pages, etc.
const BASE =
  (import.meta && import.meta.env && import.meta.env.BASE_URL) ||
  process.env.PUBLIC_URL ||
  '/';
const RESUME_PATH = `${BASE}${RESUME_FILE}`;

const Hero = () => {
  const handleDownload = async () => {
    try {
      const res = await fetch(RESUME_PATH, { cache: 'no-cache' });
      if (!res.ok) throw new Error('Resume not found');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = RESUME_FILE; // forces the filename
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      // Fallback: open in new tab if download fails
      window.open(RESUME_PATH, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div id="home" className="hero">
      <img src="/profile.jpg" alt="Supriya Kumari" />
      <h1><span>I'm Supriya Kumari, </span> Junior Software Developer.</h1>
      <p>
        Passionate junior developer with a focus on building user-friendly, responsive websites and
        digital solutions. I enjoy solving real-world problems through code and design.
      </p>

      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect with me
          </AnchorLink>
        </div>

        {/* Download button */}
        <button onClick={handleDownload} className="hero-resume">
          Download Resume
        </button>
      </div>
    </div>
  );
};

export default Hero;
