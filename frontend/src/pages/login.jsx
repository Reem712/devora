import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; }
  body { margin: 0; }
  .login-input {
    width: 100%; box-sizing: border-box;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px; padding: 12px 16px;
    color: #f1f5f9; font-size: 14px;
    outline: none; transition: border-color 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .login-input:focus { border-color: rgba(0,212,170,0.6); }
  .login-input::placeholder { color: #334155; }
  .login-btn {
    width: 100%;
    background: linear-gradient(135deg, #00d4aa, #00b894);
    border: none; border-radius: 12px;
    padding: 13px; color: #001a14;
    font-size: 15px; font-weight: 700;
    cursor: pointer; transition: all 0.2s;
    box-shadow: 0 4px 20px rgba(0,212,170,0.3);
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.2px;
  }
  .login-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 8px 28px rgba(0,212,170,0.4); }
  .login-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  @media (max-width: 480px) {
    .login-card { padding: 1.5rem !important; }
    .login-wrapper { padding: 1rem !important; }
  }
`;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:3000/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="login-wrapper" style={{
        minHeight: '100vh',
        background: '#060810',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'DM Sans', sans-serif",
        padding: '2rem 1rem',
        position: 'relative', overflow: 'hidden'
      }}>
        {/* Ambient blobs */}
        <div style={{
          position: 'absolute', top: '10%', left: '5%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(0,212,170,0.07) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none'
        }}/>
        <div style={{
          position: 'absolute', bottom: '5%', right: '5%',
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(129,140,248,0.06) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none'
        }}/>

        {/* Subtle grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: `linear-gradient(rgba(0,212,170,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}/>

        <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{
              width: 56, height: 56,
              background: 'linear-gradient(135deg, #00d4aa, #00b894)',
              borderRadius: 18,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.25rem',
              boxShadow: '0 8px 32px rgba(0,212,170,0.35)',
              fontSize: 24, color: '#001a14', fontWeight: 800
            }}>◆</div>
            <h1 style={{ color: '#f8fafc', fontSize: 28, fontWeight: 800, margin: 0, letterSpacing: '-0.5px', fontFamily: "'Syne', sans-serif" }}>
              Welcome back
            </h1>
            <p style={{ color: '#64748b', fontSize: 14, marginTop: 8 }}>Sign in to your Devora workspace</p>
          </div>

          {/* Card */}
          <div className="login-card" style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 24, padding: '2rem',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 32px 64px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)'
          }}>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: 13, fontWeight: 500, marginBottom: 8, letterSpacing: '0.3px' }}>
                  Email address
                </label>
                <input
                  className="login-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div style={{ marginBottom: '1.75rem' }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: 13, fontWeight: 500, marginBottom: 8, letterSpacing: '0.3px' }}>
                  Password
                </label>
                <input
                  className="login-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              <button className="login-btn" type="submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          </div>

          <p style={{ textAlign: 'center', color: '#475569', fontSize: 13, marginTop: '1.5rem' }}>
            Don't have an account?{' '}
            <span
              onClick={() => navigate('/register')}
              style={{ color: '#00d4aa', cursor: 'pointer', fontWeight: 600 }}
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;