import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import AnimatedBackground from './AnimatedBackground';
import './Layout.css';

const Layout = () => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const [userProfile, setUserProfile] = useState(JSON.parse(localStorage.getItem('userProfile') || '{}'));

  useEffect(() => {
    if (user && user.role === 'student' && user.email) {
      import('../utils/api').then(({ default: api }) => {
        api.get('/students').then(res => {
          if (res.data?.data) {
            const myStudent = res.data.data.find(s => s.email === user.email);
            if (myStudent) {
              setUserProfile(prev => ({ ...prev, ...myStudent }));
            }
          }
        }).catch(err => console.error("Failed to fetch layout profile", err));
      });
    }
  }, []);

  // Simple auth check
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-layout">
      <AnimatedBackground />
      <Sidebar />
      <main className="main-content">
        <div className="topbar glass-panel">
          <div className="topbar-search">
            {/* Search component could go here */}
          </div>
          <div className="topbar-profile">
            <div className="avatar" style={{ overflow: 'hidden' }}>
              {userProfile.photo ? (
                <img src={userProfile.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                user ? user.name?.charAt(0) : 'A'
              )}
            </div>
            <span>{userProfile.name || (user ? user.name : 'Admin User')}</span>
          </div>
        </div>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
