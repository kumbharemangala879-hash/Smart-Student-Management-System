import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  GraduationCap, 
  Activity, 
  Building2, 
  FileBarChart, 
  Settings, 
  LogOut,
  Medal
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isStudent = user.role === 'student';

  const navItems = [
    { name: 'Mission Control', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Leaderboard', path: '/dashboard/leaderboard', icon: <Medal size={20} /> },
    ...(!isStudent ? [{ name: 'Students', path: '/dashboard/students', icon: <Users size={20} /> }] : []),
    { name: 'Attendance', path: '/dashboard/attendance', icon: <CalendarCheck size={20} /> },
    { name: 'Marks', path: '/dashboard/marks', icon: <GraduationCap size={20} /> },
    { name: 'Activities', path: '/dashboard/activities', icon: <Activity size={20} /> },
    ...(!isStudent ? [{ name: 'Departments', path: '/dashboard/departments', icon: <Building2 size={20} /> }] : []),
    { name: 'Reports', path: '/dashboard/reports', icon: <FileBarChart size={20} /> },
    { name: 'Settings', path: '/dashboard/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
          <span className="text-gradient">EduTrack</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.name} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item logout-btn" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
