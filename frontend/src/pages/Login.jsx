import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate API call and redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-left" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop")' }}>
        <div className="login-left-content">
          <h1 className="login-brand">PHOTOGRAPHE</h1>
          <p className="login-tagline">EDITORIAL EXCELLENCE</p>
        </div>
      </div>
      
      <div className="login-right">
        <div className="login-form-container">
          <h2 className="login-title">Masuk</h2>
          <p className="login-subtitle">Selamat datang kembali. Masukkan detail Anda di bawah ini.</p>
          
          <form onSubmit={handleLogin} className="login-form">
            <Input 
              label="Email" 
              id="email" 
              type="email" 
              placeholder="email@anda.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            
            <div className="password-header">
              <label htmlFor="password" className="input-label">Kata Sandi</label>
              <Link to="#" className="forgot-password">Lupa Kata Sandi?</Link>
            </div>
            <Input 
              id="password" 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
            <Button type="submit" fullWidth className="mt-4">
              MASUK <span className="ml-2">→</span>
            </Button>
          </form>

          <div className="divider">
            <span>ATAU</span>
          </div>

          <div className="social-login">
            <Button variant="outline" fullWidth className="social-btn">
              <span className="social-icon">G</span> Lanjutkan dengan Google
            </Button>
            <Button variant="outline" fullWidth className="social-btn">
              <span className="social-icon">🍎</span> Lanjutkan dengan Apple
            </Button>
          </div>

          <p className="register-link">
            Belum punya akun? <Link to="/register">Daftar di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
