import React, { useEffect } from 'react';
import MetricsDisplay from './MetricsDisplay';
import AttendanceChart from './AttendanceChart';
import './Dashboard.css';

const Dashboard = ({ sessions }) => {
  // FIXED FEATURE:
  // This effect now correctly cleans up the interval when the component unmounts.
  useEffect(() => {
    console.log('Dashboard component has mounted. Starting timer.');
    const intervalId = setInterval(() => {
      console.log('Dashboard is active...');
    }, 3000);

    // The cleanup function is returned from the effect.
    // React will run this when the component unmounts.
    return () => {
      console.log('Cleaning up the dashboard interval.');
      clearInterval(intervalId);
    };
  }, []); // The empty dependency array ensures this effect runs only once on mount.

  // The rest of the component's logic is unchanged.
  const totalAttendance = sessions.reduce((sum, session) => sum + session.attendees.length, 0);
  const averageAttendance = sessions.length > 0 ? totalAttendance / sessions.length : 0;

  const chartData = sessions.map(session => ({
    name: session.title.length > 15 ? session.title.substring(0, 15) + '...' : session.title,
    attendance: session.attendees.length,
  }));

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Analytics Dashboard</h2>
      <MetricsDisplay
        totalSessions={sessions.length}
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