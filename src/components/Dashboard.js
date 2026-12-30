import React, { useEffect, useMemo } from 'react';
import MetricsDisplay from './MetricsDisplay';
import AttendanceChart from './AttendanceChart';
import './Dashboard.css';

const Dashboard = ({ sessions = [] }) => {
  useEffect(() => {
    const intervalId = setInterval(() => {
      // Faol holatni kuzatish
    }, 3000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const analytics = useMemo(() => {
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