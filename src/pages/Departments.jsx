import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDepts = async () => {
      try {
        const res = await api.get('/extra/departments');
        setDepartments(res.data?.data || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load department data');
      } finally {
        setLoading(false);
      }
    };
    fetchDepts();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading department data...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  const safeDepartments = Array.isArray(departments) ? departments : [];

  return (
    <div className="attendance-page">
      <div className="page-header">
        <h1 className="page-title">Departments Overview</h1>
        <p className="page-subtitle">Statistics grouped by academic department</p>
      </div>

      <div className="features-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {safeDepartments.length === 0 ? (
          <p className="text-secondary col-span-full">No department data available.</p>
        ) : safeDepartments.map((dept, index) => (
          <motion.div 
            key={dept._id || index}
            className="feature-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <h3 className="text-primary" style={{ fontSize: '24px', marginBottom: '20px' }}>{dept._id || 'Unknown'}</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Students</span>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{dept.studentCount || 0}</div>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Avg Attendance</span>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{dept.avgAttendance?.toFixed(1) || 0}%</div>
              </div>
              <div>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Avg GPA</span>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent)' }}>{dept.avgGpa?.toFixed(2) || 0}</div>
              </div>
            </div>

            {dept.topPerformer && (
              <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Top Performer</span>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                  <span>{dept.topPerformer.name}</span>
                  <span className="text-accent">{dept.topPerformer.gpa}</span>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Departments;
