import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Database, Shield, Zap } from 'lucide-react';
import './Landing.css';

const Landing = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="landing-container">
      {/* Dynamic Background Glow based on mouse position */}
      <div 
        className="mouse-glow"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      />
      
      {/* Fixed Animated Elements */}
      <div className="landing-background">
        <div className="gradient-orb orb-top-left" />
        <div className="gradient-orb orb-bottom-right" />
        <div className="grid-overlay" />
      </div>

      <nav className="landing-nav glass-panel-flat">
        <div className="logo-section">
          <div className="logo-mark">E</div>
          <span className="logo-text">EduTrack</span>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/login" className="login-link">Sign In</Link>
          <Link to="/login" className="get-started-btn">Get Started <ChevronRight size={16} /></Link>
        </div>
      </nav>

      <main className="landing-main">
        <motion.div 
          className="hero-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="badge-pill">
            <span className="badge-dot"></span>
            EduTrack 2.0 is now available
          </div>
          <h1 className="hero-title">
            The intelligent operating system for <br />
            <span className="text-gradient">modern education</span>
          </h1>
          <p className="hero-subtitle">
            Seamlessly manage students, automate attendance parsing, and generate powerful insights with our blazing fast, AI-ready platform.
          </p>
          <div className="hero-cta">
            <Link to="/login" className="primary-cta">Start Building <ChevronRight size={18} /></Link>
            <a href="#features" className="secondary-cta">Explore Features</a>
          </div>
        </motion.div>

        <div id="features" className="features-grid">
          <motion.div 
            className="feature-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Zap className="feature-icon text-accent" />
            <h3>Real-time Analytics</h3>
            <p>Live dashboard updates with MongoDB aggregation pipelines. Track performance instantly.</p>
          </motion.div>
          <motion.div 
            className="feature-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Database className="feature-icon text-primary" />
            <h3>Smart PDF Import</h3>
            <p>Upload PDF datasets and let the system extract and link attendance, marks, and activities automatically.</p>
          </motion.div>
          <motion.div 
            className="feature-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Shield className="feature-icon text-secondary" />
            <h3>Enterprise Grade</h3>
            <p>Secure JWT authentication, scalable MERN architecture, and precise role-based access control.</p>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Landing;
