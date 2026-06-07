import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import './AIInsightPanel.css';

const AIInsightPanel = ({ metrics }) => {
  const navigate = useNavigate();
  let message = "";
  let actions = [];

  // If metrics are not passed correctly, fallback to basic logic
  if (!metrics) {
    return null;
  }

  const { attendance, marks, assignments, reports, leaderboard, success } = metrics;
  
  // Find weakest area
  const scores = [
    { name: 'attendance', value: attendance },
    { name: 'marks', value: marks },
    { name: 'assignments', value: assignments },
    { name: 'reports', value: reports },
    { name: 'leaderboard', value: leaderboard }
  ];
  
  scores.sort((a, b) => a.value - b.value);
  const weakest = scores[0];

  // Generate dynamic text based on weakest metric
  if (success >= 90 && weakest.value >= 75) {
    message = "Student is performing well overall and maintaining strong academic progress.";
    actions = ["Maintain Performance", "View Growth", "View Full Profile"];
  } else {
    switch(weakest.name) {
      case 'attendance':
        message = "Attendance is the weakest area. Student should attend more classes to improve academic consistency.";
        actions = ["Improve Attendance", "View Attendance"];
        break;
      case 'marks':
        message = "Marks need improvement. Student should focus on subject-wise preparation and revision.";
        actions = ["View Marks Analysis", "Improve Marks"];
        break;
      case 'assignments':
        message = "Assignment completion is low. Student should submit pending work on time.";
        actions = ["Complete Assignments", "View Progress"];
        break;
      case 'reports':
        message = "Report performance needs attention. Student should improve report quality and submission.";
        actions = ["Improve Reports", "View Progress"];
        break;
      case 'leaderboard':
        message = "Leaderboard rank can improve with better consistency in marks, attendance, and assignments.";
        actions = ["View Progress", "Improve Marks"];
        break;
      default:
        message = "Needs attention across various areas. Immediate support recommended.";
        actions = ["Schedule Counseling", "View Full Profile"];
    }
  }

  return (
    <div className="ai-insight-panel glass-panel">
      <div className="ai-header">
        <Sparkles className="ai-icon" size={24} />
        <h3>AI Insights</h3>
      </div>
      <div className="ai-body">
        <p className="ai-message">"{message}"</p>
      </div>
      <div className="ai-actions">
        <h4>Recommended Actions</h4>
        <div className="action-buttons">
          {actions.map((action, index) => (
            <button 
              key={index} 
              className="ai-action-btn"
              onClick={() => {
                if (action === "View Full Profile" || action === "Edit Setting") {
                  navigate('/dashboard/settings');
                }
              }}
            >
              {action} <ArrowRight size={14} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIInsightPanel;
