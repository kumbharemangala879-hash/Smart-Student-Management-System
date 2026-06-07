import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import './Leaderboard.css';

const Leaderboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get('/extra/leaderboard');
        setStudents(res.data?.data || []);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load leaderboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading Mission Ranks...</div>;

  const safeStudents = Array.isArray(students) ? students : [];

  return (
    <div className="leaderboard-page mission-control">
      <div className="page-header text-center">
        <h1 className="page-title">Mission Ranking Board</h1>
        <p className="page-subtitle">Top Academic Performers</p>
      </div>

      <div className="podium-section">
        {safeStudents.slice(0, 3).map((leader, index) => {
          const rank = index + 1;
          const height = rank === 1 ? 180 : rank === 2 ? 140 : 100;
          const order = rank === 1 ? 2 : rank === 2 ? 1 : 3;
          
          return (
            <motion.div 
              key={leader._id} 
              className={`podium-spot rank-${rank}`}
              style={{ order }}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: rank * 0.2 }}
            >
              <div className="podium-avatar">
                <img src={`https://ui-avatars.com/api/?name=${leader.name}&background=00c6ff&color=fff`} alt={leader.name} />
                {rank === 1 && <Trophy className="podium-icon gold" size={28} />}
                {rank === 2 && <Medal className="podium-icon silver" size={28} />}
                {rank === 3 && <Award className="podium-icon bronze" size={28} />}
              </div>
              <div className="podium-info">
                <h4>{leader.name}</h4>
                <span>{(leader.score || 0).toFixed(1)} pts</span>
              </div>
              <div className="podium-block" style={{ height: `${height}px` }}>
                <span className="rank-num">{rank}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="leaderboard-list glass-panel">
        <div className="list-header">
          <span>Rank</span>
          <span>Agent</span>
          <span>Department</span>
          <span>Score</span>
        </div>
        {safeStudents.slice(3).map((leader, index) => (
          <motion.div 
            key={leader._id} 
            className="list-row"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
          >
            <span className="rank-badge">{index + 4}</span>
            <div className="student-info">
              <img src={`https://ui-avatars.com/api/?name=${leader.name}&background=00c6ff&color=fff`} alt={leader.name} />
              <div>
                <h4>{leader.name}</h4>
                <span className="roll-no">{leader.studentId}</span>
              </div>
            </div>
            <span><span className="status-badge badge-primary">{leader.department}</span></span>
            <span className="score">{(leader.score || 0).toFixed(1)}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
