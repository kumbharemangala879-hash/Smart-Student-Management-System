import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, GraduationCap, FileBarChart, BookOpen, Medal, ArrowRight, Info } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import SuccessRadar from '../components/SuccessRadar';
import PerformanceCard from '../components/PerformanceCard';
import AIInsightPanel from '../components/AIInsightPanel';
import './Dashboard.css';

// Helper function to clamp score
const clampScore = (value) => {
  if (value === null || value === undefined || isNaN(value)) return 0;
  return Math.max(0, Math.min(100, Number(value)));
};

// Helper function for academic status
const getAcademicStatus = (score) => {
  if (score >= 90) return { label: 'Academic Star', color: 'var(--success)' };
  if (score >= 75) return { label: 'Growing Performer', color: 'var(--primary)' };
  if (score >= 50) return { label: 'Needs Focus', color: 'var(--warning)' };
  return { label: 'At Risk', color: 'var(--danger)' };
};

const Dashboard = () => {
  const [stats, setStats] = useState({
    averageAttendance: 0,
    topPerformer: null,
    recentActivities: []
  });
  
  const [showFormula, setShowFormula] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isStudent = user.role === 'student';
  const dashboardPrefs = JSON.parse(localStorage.getItem('dashboardPrefs') || '{"showAttendance":true,"showMarks":true,"showAssignments":true,"showReports":true,"showLeaderboard":true}');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        if (res.data?.data) {
          setStats(res.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch stats', error);
      }
    };
    if (!isStudent) fetchStats();
  }, [isStudent]);

  // Determine base values based on role
  // If student, take from user object, else take from stats (mocked if missing)
  const attendanceRaw = isStudent ? (user.attendance || 85) : (stats.averageAttendance || 92);
  // Simulating marks based on GPA if student, else generic average
  const marksRaw = isStudent ? ((user.gpa || 8) * 10) : 84; 
  const assignmentsRaw = isStudent ? 88 : 90; // Fallback
  const reportsRaw = isStudent ? 78 : 76; // Fallback
  // Mocking leaderboard rank score based on generic logic
  const rank = isStudent ? 12 : 3;
  const totalStudents = 120;
  const leaderboardRaw = ((totalStudents - rank + 1) / totalStudents) * 100;

  // Clamping all scores
  const attendanceVal = clampScore(attendanceRaw);
  const marksVal = clampScore(marksRaw); 
  const assignmentsVal = clampScore(assignmentsRaw);
  const reportsVal = clampScore(reportsRaw);
  const leaderboardVal = clampScore(leaderboardRaw);

  const successScore = Math.round(
    (attendanceVal * 0.30) + 
    (marksVal * 0.35) + 
    (assignmentsVal * 0.20) + 
    (reportsVal * 0.10) + 
    (leaderboardVal * 0.05)
  );

  const statusObj = getAcademicStatus(successScore);

  // Risk Level Logic
  let riskLevel = "Low";
  let riskClass = "text-success";
  if (successScore < 50 || attendanceVal < 50 || marksVal < 40 || assignmentsVal < 40) {
    riskLevel = "High";
    riskClass = "text-danger";
  } else if (successScore < 75 || attendanceVal < 75 || marksVal < 60 || assignmentsVal < 60) {
    riskLevel = "Medium";
    riskClass = "text-warning";
  }

  // Passing metrics to Insight Panel
  const metrics = {
    attendance: attendanceVal,
    marks: marksVal,
    assignments: assignmentsVal,
    reports: reportsVal,
    leaderboard: leaderboardVal,
    success: successScore
  };

  return (
    <div className="dashboard mission-control">
      <div className="dashboard-header">
        <h1 className="page-title">Academic Mission Control</h1>
        <p className="page-subtitle">Student Success Radar {isStudent ? `for ${user.name}` : '(All Students Aggregate)'}</p>
      </div>

      <div className="radar-section">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          transition={{ duration: 0.5 }}
          className="radar-center relative"
        >
          <SuccessRadar 
            score={successScore} 
            healthScore={`${successScore}/100`} 
            status={statusObj.label} 
            riskLevel={riskLevel} 
          />
          <button 
            className="formula-toggle btn secondary-btn glass-panel" 
            onClick={() => setShowFormula(!showFormula)}
            style={{ position: 'absolute', top: '10px', right: '10px', padding: '6px 12px', fontSize: '0.8rem', zIndex: 10 }}
          >
            <Info size={14} className="mr-2" style={{ display: 'inline' }} /> 
            {showFormula ? 'Hide Formula' : 'Show Formula'}
          </button>
          
          {showFormula && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="formula-tooltip glass-panel p-4 mt-4 text-sm"
            >
              <h4 className="mb-2 font-medium">Calculation Breakdown</h4>
              <p>Attendance (30%): {attendanceVal} × 0.30 = {(attendanceVal * 0.30).toFixed(1)}</p>
              <p>Marks (35%): {marksVal} × 0.35 = {(marksVal * 0.35).toFixed(1)}</p>
              <p>Assignments (20%): {assignmentsVal} × 0.20 = {(assignmentsVal * 0.20).toFixed(1)}</p>
              <p>Reports (10%): {reportsVal} × 0.10 = {(reportsVal * 0.10).toFixed(1)}</p>
              <p>Leaderboard (5%): {leaderboardVal.toFixed(1)} × 0.05 = {(leaderboardVal * 0.05).toFixed(1)}</p>
              <hr className="my-2 border-gray-600" />
              <p className="font-medium text-primary">Final Score = {successScore}%</p>
            </motion.div>
          )}
        </motion.div>

        <div className="performance-cards-grid">
          {dashboardPrefs.showAttendance && (
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
              <PerformanceCard title="Attendance" icon={CalendarCheck} percentage={attendanceVal} status={attendanceVal >= 90 ? "Excellent" : (attendanceVal >= 75 ? "Good" : "Needs Focus")} />
            </motion.div>
          )}
          {dashboardPrefs.showMarks && (
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
              <PerformanceCard title="Marks" icon={GraduationCap} percentage={marksVal} status={marksVal >= 80 ? "Good" : "Needs Improvement"} />
            </motion.div>
          )}
          {dashboardPrefs.showReports && (
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
              <PerformanceCard title="Reports" icon={FileBarChart} percentage={reportsVal} status={reportsVal >= 75 ? "Good" : "Needs Focus"} />
            </motion.div>
          )}
          {dashboardPrefs.showAssignments && (
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
              <PerformanceCard title="Assignments" icon={BookOpen} percentage={assignmentsVal} status={assignmentsVal >= 85 ? "Excellent" : "Needs Focus"} />
            </motion.div>
          )}
          {dashboardPrefs.showLeaderboard && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ gridColumn: '1 / -1' }}>
              <PerformanceCard title="Leaderboard Rank" icon={Medal} percentage={leaderboardVal} rank={rank} status={leaderboardVal >= 90 ? "Academic Star" : "Growing Performer"} />
            </motion.div>
          )}
        </div>
      </div>

      <div className="insights-section">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
          <AIInsightPanel metrics={metrics} />
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
