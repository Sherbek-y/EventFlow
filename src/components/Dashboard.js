import React, { useEffect, useMemo } from 'react';
import MetricsDisplay from './MetricsDisplay';
import AttendanceChart from './AttendanceChart';
import './Dashboard.css';

const Dashboard = ({ sessions = [] }) => {
  console.log('%cDashboard Component Rendered', 'color: blue; font-weight: bold;');

  useEffect(() => {
    console.log('Dashboard component has mounted. Starting timer.');
    const intervalId = setInterval(() => {
      console.log('Dashboard is active...');
    }, 3000);

    return () => {
      console.log('Cleaning up the dashboard interval.');
      clearInterval(intervalId);
    };
  }, []);

  const analytics = useMemo(() => {
    console.log('Calculating dashboard analytics...');
    const analyticsStartTime = performance.now();

    const getAttendanceCount = (session) =>
      Array.isArray(session?.attendees)
        ? session.attendees.length
        : (session?.currentAttendees ?? 0);

    const totalAttendance = sessions.reduce(
      (sum, session) => sum + getAttendanceCount(session),
      0
    );

    const averageAttendance = sessions.length > 0 ? totalAttendance / sessions.length : 0;

    const chartData = sessions.map((session) => {
      const title = session?.title || 'Nomsiz';
      return {
        name: title.length > 15 ? title.substring(0, 15) + '...' : title,
        fullTitle: title,
        attendance: getAttendanceCount(session),
      };
    });

    const analyticsEndTime = performance.now();
    console.log(
      `-> Dashboard analytics calculation took: ${(analyticsEndTime - analyticsStartTime).toFixed(2)} ms`
    );

    return { totalAttendance, averageAttendance, chartData };
  }, [sessions]);

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Analytics Dashboard</h2>
      <MetricsDisplay
        totalSessions={sessions.length}
        totalAttendance={analytics.totalAttendance}
        averageAttendance={analytics.averageAttendance}
      />
      <div className="chart-container">
        <h3>Session Popularity</h3>
        <AttendanceChart data={analytics.chartData} />
      </div>
    </div>
  );
};

export default Dashboard;