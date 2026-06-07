import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { User, Moon, Sun, Lock, Bell, LayoutDashboard, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import './Settings.css';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  
  const [studentId, setStudentId] = useState(null);
  
  // Settings States
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    location: '',
    photo: '',
    bio: ''
  });
  const [account, setAccount] = useState({
    email: '',
    role: ''
  });
  const [notifications, setNotifications] = useState({
    attendance: true,
    assignments: true,
    reports: true,
    leaderboard: false
  });
  const [dashboardPrefs, setDashboardPrefs] = useState({
    showAttendance: true,
    showMarks: true,
    showAssignments: true,
    showReports: true,
    showLeaderboard: true
  });

  useEffect(() => {
    // Load data from localStorage
    const savedProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const savedNotifs = JSON.parse(localStorage.getItem('notifications') || 'null');
    const savedDashPrefs = JSON.parse(localStorage.getItem('dashboardPrefs') || 'null');

    if (savedProfile.name) setProfile(savedProfile);
    else if (user.name) setProfile(prev => ({ ...prev, name: user.name }));

    setAccount({ email: user.email || '', role: user.role || '' });

    if (savedNotifs) setNotifications(savedNotifs);
    if (savedDashPrefs) setDashboardPrefs(savedDashPrefs);

    // Try to fetch real student data if student
    if (user.role === 'student' && user.email) {
      import('../utils/api').then(({ default: api }) => {
        api.get('/students').then(res => {
          if (res.data?.data) {
            const myStudent = res.data.data.find(s => s.email === user.email);
            if (myStudent) {
              setStudentId(myStudent._id);
              setProfile({
                name: myStudent.name || savedProfile.name || '',
                phone: myStudent.phone || savedProfile.phone || '',
                location: myStudent.location || savedProfile.location || '',
                photo: myStudent.photo || savedProfile.photo || '',
                bio: myStudent.bio || savedProfile.bio || ''
              });
            }
          }
        }).catch(err => console.error("Failed to fetch user profile", err));
      });
    }
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (studentId) {
      try {
        const { default: api } = await import('../utils/api');
        await api.put(`/students/${studentId}`, profile);
        toast.success('Database profile updated!');
      } catch (err) {
        toast.error('Failed to update database profile');
      }
    }
    localStorage.setItem('userProfile', JSON.stringify(profile));
    toast.success('Profile settings saved locally');
  };

  const handleNotifToggle = (key) => {
    const newNotifs = { ...notifications, [key]: !notifications[key] };
    setNotifications(newNotifs);
    localStorage.setItem('notifications', JSON.stringify(newNotifs));
    toast.success('Notification preferences updated');
  };

  const handleDashPrefToggle = (key) => {
    const newPrefs = { ...dashboardPrefs, [key]: !dashboardPrefs[key] };
    setDashboardPrefs(newPrefs);
    localStorage.setItem('dashboardPrefs', JSON.stringify(newPrefs));
    toast.success('Dashboard preferences updated');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="settings-section animate-fade-in">
            <h2>Profile Information</h2>
            <p className="text-muted mb-6">Manage your individual profile and personal details here.</p>
            
            <div className="profile-edit-container glass-panel p-6 mb-6">
              <div className="profile-image-edit" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div className="avatar-preview" style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--primary)', background: '#1a1f3c' }}>
                  {profile.photo ? (
                    <img src={profile.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', color: '#fff' }}>
                      {profile.name ? profile.name.charAt(0) : 'U'}
                    </div>
                  )}
                </div>
                <div className="image-url-input" style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Profile Photo URL</label>
                  <input 
                    type="text" 
                    value={profile.photo} 
                    onChange={(e) => setProfile({ ...profile, photo: e.target.value })} 
                    placeholder="Paste image URL here (e.g. https://imgur.com/your-photo.png)" 
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: '#fff' }}
                  />
                  <p className="text-muted mt-2" style={{ fontSize: '12px' }}>Paste a link to your photo. It will appear on your dashboard and topbar.</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleProfileSave} className="settings-form glass-panel p-6">
              <div className="form-group">
                <label>Display Name</label>
                <input type="text" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Enter your name" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="Enter phone number" />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} placeholder="City, Country" />
              </div>
              <div className="form-group">
                <label>Short Bio</label>
                <textarea value={profile.bio || ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} placeholder="Write a short bio about yourself..." rows={3} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: '#fff', resize: 'vertical' }} />
              </div>
              <button type="submit" className="btn primary-btn mt-4">
                <Save size={18} className="mr-2" /> Save Changes
              </button>
            </form>
          </div>
        );
      case 'theme':
        return (
          <div className="settings-section animate-fade-in">
            <h2>Theme Preferences</h2>
            <p className="text-muted mb-6">Customize the look and feel of Academic Mission Control.</p>
            <div className="theme-toggle-container glass-panel p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-medium">Dark / Light Mode</h3>
                  <p className="text-muted text-sm mt-1">Switch between space navy dark mode and clean light mode.</p>
                </div>
                <button onClick={toggleTheme} className="theme-btn">
                  {theme === 'dark' ? <Sun size={24} className="text-warning" /> : <Moon size={24} className="text-primary" />}
                </button>
              </div>
            </div>
          </div>
        );
      case 'account':
        return (
          <div className="settings-section animate-fade-in">
            <h2>Account Security</h2>
            <p className="text-muted mb-6">Manage your account details and security.</p>
            <div className="glass-panel p-6 mb-6">
              <h3 className="text-lg font-medium">Current Account</h3>
              <p className="mt-2 text-muted"><strong>Email:</strong> {account.email || 'Not logged in'}</p>
              <p className="text-muted"><strong>Role:</strong> <span className="capitalize">{account.role || 'Guest'}</span></p>
            </div>
            <div className="glass-panel p-6">
              <h3 className="text-lg font-medium mb-4">Change Password</h3>
              <form onSubmit={(e) => { e.preventDefault(); toast.error('Password change requires backend implementation'); }} className="settings-form">
                <div className="form-group">
                  <label>Current Password</label>
                  <input type="password" placeholder="••••••••" required />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" placeholder="••••••••" required />
                </div>
                <button type="submit" className="btn secondary-btn mt-4">Update Password</button>
              </form>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="settings-section animate-fade-in">
            <h2>Notification Preferences</h2>
            <p className="text-muted mb-6">Choose what you want to be notified about.</p>
            <div className="toggle-list">
              {Object.keys(notifications).map((key) => (
                <div key={key} className="toggle-item glass-panel">
                  <div>
                    <h3 className="capitalize font-medium">{key} Alerts</h3>
                    <p className="text-sm text-muted">Receive notifications about {key} updates.</p>
                  </div>
                  <label className="switch">
                    <input type="checkbox" checked={notifications[key]} onChange={() => handleNotifToggle(key)} />
                    <span className="slider round"></span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
      case 'dashboard':
        return (
          <div className="settings-section animate-fade-in">
            <h2>Dashboard Preferences</h2>
            <p className="text-muted mb-6">Show or hide specific cards on your radar dashboard.</p>
            <div className="toggle-list">
              {Object.keys(dashboardPrefs).map((key) => {
                const label = key.replace('show', '');
                return (
                  <div key={key} className="toggle-item glass-panel">
                    <div>
                      <h3 className="capitalize font-medium">{label} Card</h3>
                      <p className="text-sm text-muted">Toggle visibility on the dashboard.</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" checked={dashboardPrefs[key]} onChange={() => handleDashPrefToggle(key)} />
                      <span className="slider round"></span>
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'theme', label: 'Theme', icon: <Moon size={18} /> },
    { id: 'account', label: 'Account', icon: <Lock size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'dashboard', label: 'Dashboard Layout', icon: <LayoutDashboard size={18} /> }
  ];

  return (
    <div className="settings-page">
      <div className="page-header mb-8">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account and preferences</p>
      </div>
      
      <div className="settings-layout">
        <div className="settings-sidebar glass-panel">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        <div className="settings-content glass-panel p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Settings;
