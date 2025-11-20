import React from 'react';
import './StatCard.css';

const StatCard = ({ title, value, subtitle, icon, trend, onClick }) => {
  return (
    <div className={`stat-card ${onClick ? 'stat-card-clickable' : ''}`} onClick={onClick}>
      <div className="stat-card-header">
        {icon && <div className="stat-card-icon">{icon}</div>}
        <div className="stat-card-content">
          <div className="stat-card-title">{title}</div>
          <div className="stat-card-value">{value}</div>
          {subtitle && <div className="stat-card-subtitle">{subtitle}</div>}
          {trend && (
            <div className={`stat-card-trend stat-card-trend-${trend.type}`}>
              {trend.icon} {trend.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;

