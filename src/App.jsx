import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Leaderboard from './pages/Leaderboard';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Marks from './pages/Marks';
import Activities from './pages/Activities';
import Departments from './pages/Departments';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';

import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
  return (
    <ThemeProvider>
    <ErrorBoundary>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ className: 'glass-panel', style: { background: 'rgba(15, 23, 42, 0.9)', color: '#fff', border: '1px solid rgba(124, 58, 237, 0.3)' } }} />
        <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes inside Layout */}
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="marks" element={<Marks />} />
          <Route path="activities" element={<Activities />} />
          <Route path="departments" element={<Departments />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
    </ThemeProvider>
  );
};

export default App;
