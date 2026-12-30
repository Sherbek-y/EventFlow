import React from 'react';
import MetricsDisplay from './MetricsDisplay';
import AttendanceChart from './AttendanceChart';

const Dashboard = ({ sessions = [] }) => {
  console.log('%cDashboard Component Rendered', 'color: blue; font-weight: bold;');

  const safeSessions = Array.isArray(sessions) ? sessions : [];

  console.log('Calculating dashboard analytics...');
  const analyticsStartTime = performance.now();

  const totalAttendance = safeSessions.reduce((sum, session) => {
    const count = Array.isArray(session.attendees)
      ? session.attendees.length
      : (session.currentAttendees ?? 0);
    return sum + count;
  }, 0);

  const averageAttendance =
    safeSessions.length > 0
      ? Math.round((totalAttendance / safeSessions.length) * 10) / 10
      : 0;

  const chartData = safeSessions.map((session) => {
    const count = Array.isArray(session.attendees)
      ? session.attendees.length
      : (session.currentAttendees ?? 0);
    const title = session.title || '';

    return {
      name: title.length > 20 ? `${title.substring(0, 20)}...` : title,
      attendance: count,
      fullTitle: title,
    };
  });

  const analyticsEndTime = performance.now();
  const analyticsDuration = analyticsEndTime - analyticsStartTime;
  console.log(
    `-> Dashboard analytics calculation took: ${analyticsDuration.toFixed(2)} ms`
  );

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">EventFlow Analytics Dashboard</h2>
      <MetricsDisplay
        totalSessions={safeSessions.length}
        totalAttendance={totalAttendance}
        averageAttendance={averageAttendance}
      />
      <div className="chart-container">
        <h3>Session Popularity</h3>
        <AttendanceChart data={chartData} />
      </div>
    </div>
  );
};

export default Dashboard;