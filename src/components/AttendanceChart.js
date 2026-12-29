import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const AttendanceChart = ({ data = [] }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <XAxis
          dataKey="name"
          angle={-45}
          textAnchor="end"
          height={80}
          interval={0}
        />
        <YAxis />
        <Tooltip
          formatter={(value) => [value, 'Attendance']}
          labelFormatter={(label, payload) => {
            const item = payload && payload[0] && payload[0].payload;
            return item ? item.fullTitle : label;
          }}
        />
        <Bar dataKey="attendance" fill="#2c3e50" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AttendanceChart;