import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './AnimatedBackground.css';

const AnimatedBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="animated-bg-container">
      {/* Background Gradient */}
      <div className="bg-gradient-layer"></div>

      {/* Floating Orbs */}
      <motion.div 
        className="glow-orb orb-1"
        animate={{
          x: [0, 100, 0, -100, 0],
          y: [0, 50, 100, 50, 0],
          scale: [1, 1.2, 1, 0.8, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="glow-orb orb-2"
        animate={{
          x: [0, -120, 0, 120, 0],
          y: [0, -80, -150, -80, 0],
          scale: [1, 1.5, 1, 1.2, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="glow-orb orb-3"
        animate={{
          x: [0, 80, -80, 0],
          y: [0, -100, 100, 0],
          scale: [1, 0.9, 1.1, 1]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      {/* Mouse Tracking Glass Reflection Layer */}
      <motion.div 
        className="mouse-glow"
        animate={{
          x: mousePosition.x - 250,
          y: mousePosition.y - 250,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      />

      {/* Particles Layer */}
      <div className="particles">
        {[...Array(40)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}vw`,
            top: `${Math.random() * 100}vh`,
            animationDuration: `${Math.random() * 10 + 10}s`,
            animationDelay: `-${Math.random() * 20}s`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            opacity: Math.random() * 0.5 + 0.2
          }}></div>
        ))}
      </div>

      {/* Neural Network Dots layer (implemented via CSS pseudo elements) */}
      <div className="neural-grid"></div>
    </div>
  );
};

export default AnimatedBackground;
