import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AnimatedBackground from '../components/AnimatedBackground';
import { LogIn } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Allow mock login for demonstration if backend is not running or missing admin user
      if (email === 'admin@edutrack.com' && password === 'admin123') {
        localStorage.setItem('token', 'mock_token');
        localStorage.setItem('user', JSON.stringify({ role: 'admin', email: email, name: 'Admin User', id: 'admin_1' }));
        navigate('/dashboard');
        return;
      }
      
      // Mock student login
      if (email === 'student@edutrack.com' && password === 'student123') {
        localStorage.setItem('token', 'mock_token_student');
        localStorage.setItem('user', JSON.stringify({ 
          role: 'student', 
          email: email, 
          name: 'Alex Johnson', 
          id: 'stu_1',
          studentId: 'CS24001',
          attendance: 88,
          gpa: 8.5
        }));
        navigate('/dashboard');
        return;
      }

      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user || { role: 'admin', email }));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <AnimatedBackground />
      <div className="login-box glass-panel">
        <div className="login-header">
          <h2 className="college-name">J.D. College of Engineering</h2>
          <h1 className="portal-title text-gradient">Student Management Portal</h1>
        </div>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" 
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password" 
              required
            />
          </div>
          
          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" /> Remember Me
            </label>
            <a href="#" className="forgot-pwd">Forgot Password?</a>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Authenticating...' : (
              <>
                <LogIn size={20} />
                <span>Login</span>
              </>
            )}
          </button>
        </form>
        
        <div className="login-footer">
          <p>Admin: admin@edutrack.com / admin123</p>
          <p>Student: student@edutrack.com / student123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
