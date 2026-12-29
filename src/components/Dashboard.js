import React from 'react';
import MetricsDisplay from './MetricsDisplay';
import AttendanceChart from './AttendanceChart';

const Dashboard = ({ sessions = [] }) => {
  const safeSessions = Array.isArray(sessions) ? sessions : [];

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