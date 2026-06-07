import React from 'react';

const StatusBadge = ({ status }) => {
  let badgeClass = '';
  
  const s = status.toLowerCase();
  if (s.includes('excellent') || s.includes('star')) {
    badgeClass = 'badge-success';
  } else if (s.includes('good') || s.includes('growing')) {
    badgeClass = 'badge-primary';
  } else if (s.includes('average') || s.includes('focus')) {
    badgeClass = 'badge-warning';
  } else {
    badgeClass = 'badge-danger';
  }

  return (
    <span className={`status-badge ${badgeClass}`} style={{
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      {status}
    </span>
  );
};

export default StatusBadge;
