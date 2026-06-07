import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const Marks = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const res = await api.get('/extra/marks');
        setStudents(res.data?.data || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load marks data');
      } finally {
        setLoading(false);
      }
    };
    fetchMarks();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading mission analytics...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  const safeStudents = Array.isArray(students) ? students : [];
  const topPerformers = [...safeStudents].sort((a, b) => (b.gpa || 0) - (a.gpa || 0)).slice(0, 5);

  return (
    <div className="attendance-page mission-control">
      <div className="page-header text-center">
        <h1 className="page-title">Marks & Performance Analytics</h1>
        <p className="page-subtitle">Mission Performance Distribution</p>
      </div>

      <div className="attendance-dashboard">
        <motion.div className="glass-panel chart-card" style={{ gridColumn: 'span 2' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h3>Top 5 Agents GPA</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <BarChart data={topPerformers}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" domain={[0, 10]} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--primary)' }} />
                <Bar dataKey="gpa" fill="var(--accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div className="glass-panel data-table-container" style={{ gridColumn: 'span 1' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3>Top Agents List</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Agent</th>
                <th>GPA</th>
              </tr>
            </thead>
            <tbody>
              {topPerformers.map((student, index) => (
                <tr key={index}>
                  <td>{student.name}</td>
                  <td className="text-primary font-bold">{student.gpa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>

      <div className="glass-panel data-table-container">
        <h3>All Agents Mission Scores</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Internal</th>
              <th>Mid-Sem</th>
              <th>Semester</th>
              <th>Average</th>
              <th>GPA</th>
            </tr>
          </thead>
          <tbody>
            {safeStudents.length > 0 ? safeStudents.map((student, index) => (
              <tr key={index}>
                <td className="text-muted">{student.studentId}</td>
                <td>{student.name}</td>
                <td>{student.internalMarks || '-'}</td>
                <td>{student.midSemMarks || '-'}</td>
                <td>{student.semesterMarks || '-'}</td>
                <td>{student.average || '-'}</td>
                <td className="text-accent font-bold">{student.gpa || '-'}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="7" className="text-center py-4 text-muted">No marks data found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Marks;
