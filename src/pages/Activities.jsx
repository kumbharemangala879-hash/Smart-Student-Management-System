import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';

const Activities = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await api.get('/extra/activities');
        setStudents(res.data?.data || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load activities data');
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading activities data...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  const safeStudents = Array.isArray(students) ? students : [];

  return (
    <div className="attendance-page">
      <div className="page-header">
        <h1 className="page-title">Extracurricular Activities</h1>
        <p className="page-subtitle">Track workshops, hackathons, and certifications</p>
      </div>

      <div className="glass-panel data-table-container">
        <h3>Recent Student Activities</h3>
        {safeStudents.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No activities logged yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Activities Logged</th>
              </tr>
            </thead>
            <tbody>
              {safeStudents.map((student, index) => (
                <tr key={index}>
                  <td>{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {(student.activities || []).map((act, i) => (
                        <span key={i} className="badge" style={{ background: 'rgba(124, 58, 237, 0.2)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                          {act}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Activities;
