import React from 'react';
import './SuccessRadar.css';

const SuccessRadar = ({ score, healthScore, status, riskLevel }) => {
  // Score to angle for conic gradient (0 to 360)
  const angle = (score / 100) * 360;
  
  let riskClass = 'risk-low';
  if (riskLevel === 'High') riskClass = 'risk-high';
  else if (riskLevel === 'Medium') riskClass = 'risk-medium';

  return (
    <div className="success-radar-container glass-panel">
      <div className="radar-header">
        <h2>Student Success Radar</h2>
      </div>
      <div className="radar-wrapper">
        <div className="radar-orbit-ring"></div>
        <div 
          className="radar-circle"
          style={{ background: `conic-gradient(var(--primary) ${angle}deg, transparent 0)` }}
        >
          <div className="radar-scanner"></div>
          <div className="radar-inner">
            <div className="radar-pulse"></div>
            <span className="radar-score">{score}%</span>
            <span className="radar-label">Success Score</span>
          </div>
        </div>
      </div>
      
      <div className="radar-stats">
        <div className="radar-stat-item">
          <span className="stat-label">Academic Health</span>
          <span className="stat-value text-accent">{healthScore}</span>
        </div>
        <div className="radar-stat-item">
          <span className="stat-label">Status</span>
          <span className="stat-value">{status}</span>
        </div>
        <div className="radar-stat-item">
          <span className="stat-label">Risk Level</span>
          <span className={`stat-value ${riskClass}`}>{riskLevel}</span>
        </div>
      </div>
    </div>
  );
};

export default SuccessRadar;
