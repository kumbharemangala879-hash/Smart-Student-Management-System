import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import StatusBadge from '../components/StatusBadge';
import './Attendance.css';

const Attendance = () => {
  const [data, setData] = useState({ students: [], records: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await api.get('/extra/attendance');
        setData(res.data?.data || { students: [], records: [] });
      } catch (err) {
        console.error(err);
        setError('Failed to load attendance data');
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  // Mock trend data for chart
  const trendData = [
    { month: 'Jan', attendance: 85 },
    { month: 'Feb', attendance: 88 },
    { month: 'Mar', attendance: 82 },
    { month: 'Apr', attendance: 90 },
    { month: 'May', attendance: 86 }
  ];

  if (loading) return <div className="p-8 text-center">Loading attendance radar...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  const records = data?.records || [];

  return (
    <div className="attendance-page mission-control">
      <div className="page-header text-center">
        <h1 className="page-title">Attendance Radar</h1>
        <p className="page-subtitle">Monitor Mission Presence</p>
      </div>

      <div className="attendance-dashboard">
        <motion.div className="glass-panel stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h3>Overall Average</h3>
          <div className="stat-value text-primary">86%</div>
        </motion.div>
        <motion.div className="glass-panel stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3>Total Records</h3>
          <div className="stat-value">{records.length}</div>
        </motion.div>
        
        <motion.div className="glass-panel chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3>Attendance Trend</h3>
          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" domain={[0, 100]} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--primary)' }} />
                <Line type="monotone" dataKey="attendance" stroke="var(--primary)" strokeWidth={3} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="glass-panel data-table-container">
        <h3>Recent Attendance Logs</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Agent Name</th>
              <th>Roll No</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.slice(0, 20).map((record, index) => (
              <tr key={index}>
                <td>{new Date(record.date).toLocaleDateString()}</td>
                <td>{record.studentId?.name || 'N/A'}</td>
                <td>{record.studentId?.studentId || 'N/A'}</td>
                <td>
                  <StatusBadge status={record.status === 'Present' ? 'Excellent' : record.status === 'Absent' ? 'At Risk' : 'Needs Focus'} />
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-muted py-4">No attendance logs found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
