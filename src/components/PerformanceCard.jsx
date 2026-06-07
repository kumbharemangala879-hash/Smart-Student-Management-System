import React from 'react';
import StatusBadge from './StatusBadge';
import './PerformanceCard.css';

const PerformanceCard = ({ title, icon: Icon, percentage, status, rank }) => {
  return (
    <div className="performance-card glass-card">
      <div className="pc-header">
        <div className="pc-icon-wrapper">
          <Icon size={20} />
        </div>
        <h3 className="pc-title">{title}</h3>
      </div>
      
      <div className="pc-body">
        <div className="pc-value">
          {rank ? `#${rank}` : `${percentage}%`}
        </div>
        <StatusBadge status={status} />
      </div>
      
      {!rank && (
        <div className="pc-progress-container">
          <div 
            className={`pc-progress-bar status-${status.toLowerCase().replace(/\s+/g, '-')}`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default PerformanceCard;
