import React from 'react';
import './SessionCard.css';

const SessionCard = ({ session, onUpdateAttendance }) => {
  if (!session) return null;

  const attendanceCount = Array.isArray(session.attendees)
    ? session.attendees.length
    : (session.currentAttendees ?? 0);

  const handleAttendanceChange = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      onUpdateAttendance?.(session.id, 0);
      return;
    }

    const newCount = parseInt(raw, 10);
    if (!Number.isNaN(newCount) && newCount >= 0) {
      onUpdateAttendance?.(session.id, newCount);
    }
  };

  return (
    <div className="session-card">
      <div className="session-header">
        <h3 className="session-title">{session.title}</h3>
        <span className="session-time">{session.time}</span>
      </div>

      <div className="session-details">
        <p className="session-speaker">
          <strong>Speaker:</strong> {session.speaker}
        </p>
        <p className="session-description">{session.description}</p>
      </div>

      <div className="session-attendance">
        <label htmlFor={`attendance-${session.id}`} className="attendance-label">
          Current Attendance:
        </label>
        <input
          id={`attendance-${session.id}`}
          type="number"
          min="0"
          value={attendanceCount}
          onChange={handleAttendanceChange}
          className="attendance-input"
        />
        <span className="attendance-unit">attendees</span>
      </div>
    </div>
  );
};

export default SessionCard;