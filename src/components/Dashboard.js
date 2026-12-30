import React, { useEffect } from 'react';
import MetricsDisplay from './MetricsDisplay';
import AttendanceChart from './AttendanceChart';
import './Dashboard.css';

const Dashboard = ({ sessions = [] }) => { // sessions kelmasa bo'sh massiv oladi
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

  const getAttendanceCount = (session) =>
    Array.isArray(session?.attendees)
      ? session.attendees.length
      : (session?.currentAttendees ?? 0);

  // 1-TUZATISH: attendees massiv bo'lsa length, bo'lmasa currentAttendees olinadi
  const totalAttendance = sessions.reduce(
    (sum, session) => sum + getAttendanceCount(session), 
    0
  );
  
  const averageAttendance = sessions.length > 0 ? totalAttendance / sessions.length : 0;

  // 2-TUZATISH: chartData ichida ham xuddi shu himoya + tooltip uchun fullTitle qo'shildi
  const chartData = sessions.map(session => {
    const title = session?.title || 'Nomsiz';
    return {
      name: title.length > 15 ? title.substring(0, 15) + '...' : title,
      fullTitle: title,
      attendance: getAttendanceCount(session),
    };
  });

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