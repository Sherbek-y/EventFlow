import React from 'react';
import './MetricsDisplay.css';

const MetricsDisplay = ({ totalSessions = 0, totalAttendance = 0, averageAttendance = 0 }) => {
  const safeAverage =
    typeof averageAttendance === 'number' && !Number.isNaN(averageAttendance)
      ? averageAttendance.toFixed(1)
      : '0.0';

  return (
    <div className="metrics-container">
      <div className="metric-card">
        <h4>Total Sessions</h4>
        <p className="metric-value">{totalSessions}</p>
      </div>
      <div className="metric-card">
        <h4>Total Attendance</h4>
        <p className="metric-value">{Number(totalAttendance ?? 0).toLocaleString()}</p>
      </div>
      <div className="metric-card">
        <h4>Average Attendance</h4>
        <p className="metric-value">{safeAverage}</p>
      </div>
    </div>
  );
};

export default MetricsDisplay;