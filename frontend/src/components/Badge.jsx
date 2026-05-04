import React from 'react';
import './Badge.css';

const Badge = ({ status }) => {
  let statusClass = 'badge-default';
  
  switch(status.toLowerCase()) {
    case 'terkonfirmasi':
      statusClass = 'badge-success';
      break;
    case 'menunggu':
      statusClass = 'badge-warning';
      break;
    case 'selesai':
      statusClass = 'badge-neutral';
      break;
    default:
      break;
  }

  return (
    <span className={`badge ${statusClass}`}>
      {statusClass === 'badge-success' && <span className="badge-dot"></span>}
      {status}
    </span>
  );
};

export default Badge;
