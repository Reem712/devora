// shared/Sidebar.jsx — Devora shared sidebar with logout + responsive
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

export const navItems = [
  { to: '/dashboard', icon: '▦', label: 'Dashboard' },
  { to: '/projects', icon: '◈', label: 'Projects' },
  { to: '/tasks', icon: '✓', label: 'Tasks' },
  { to: '/users', icon: '◎', label: 'Users' },
];

export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; }
  body { margin: 0; }

  .devora-layout { display: flex; min-height: 100vh; background: #060810; font-family: 'DM Sans', sans-serif; color: #f1f5f9; flex-direction: column; }
  .devora-body { display: flex; flex: 1; overflow: hidden; }

  .devora-sidebar {
    width: 240px; flex-shrink: 0;
    background: rgba(255,255,255,0.018);
    border-right: 1px solid rgba(255,255,255,0.06);
    padding: 1.75rem 1.25rem;
    display: flex; flex-direction: column;
  }

  .devora-main { flex: 1; padding: 2.5rem; overflow-y: auto; min-width: 0; }

  .sidebar-overlay { display: none; }
  .menu-btn { display: none; }

  .devora-topbar {
    display: none;
    align-items: center; justify-content: space-between;
    padding: 1rem 1.25rem;
    background: #060810;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    position: sticky; top: 0; z-index: 50;
  }

  @media (max-width: 768px) {
    .devora-sidebar {
      position: fixed; top: 0; left: 0; bottom: 0;
      z-index: 100; transform: translateX(-100%);
      transition: transform 0.3s ease; width: 260px;
    }
    .devora-sidebar.open { transform: translateX(0); }
    .sidebar-overlay { display: block; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 99; }
    .menu-btn { display: flex; align-items: center; justify-content: center; width: 38px; height: 38px; background: rgba(0,212,170,0.1); border: 1px solid rgba(0,212,170,0.2); border-radius: 10px; cursor: pointer; color: #00d4aa; font-size: 18px; flex-shrink: 0; }
    .devora-topbar { display: flex !important; }
    .devora-main { padding: 1.5rem 1rem; }
  }

  .logout-btn {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 14px; border-radius: 12px;
    background: transparent; border: 1px solid transparent;
    color: #475569; font-size: 14px; font-weight: 400;
    cursor: pointer; transition: all 0.15s;
    width: 100%; font-family: inherit; text-align: left;
  }
  .logout-btn:hover { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.2); color: #fca5a5; }

  .devora-logo-text { font-weight: 800; font-size: 18px; color: #f1f5f9; letter-spacing: -0.5px; font-family: 'Syne', sans-serif; }
  .devora-logo-icon { width: 34px; height: 34px; background: linear-gradient(135deg, #00d4aa, #00b894); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 15px; box-shadow: 0 4px 16px rgba(0,212,170,0.4); color: #fff; }
`;

export const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <div className={`devora-sidebar${isOpen ? ' open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '2.5rem', paddingLeft: 4 }}>
          <div className="devora-logo-icon">◆</div>
          <span className="devora-logo-text">Devora</span>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
          {navItems.map(({ to, icon, label }) => (
            <NavLink key={to} to={to} onClick={onClose} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 14px', borderRadius: 12, textDecoration: 'none',
              color: isActive ? '#b8fff4' : '#64748b',
              background: isActive ? 'rgba(0,212,170,0.15)' : 'transparent',
              border: isActive ? '1px solid rgba(0,212,170,0.25)' : '1px solid transparent',
              fontSize: 14, fontWeight: isActive ? 600 : 400, transition: 'all 0.15s',
            })}>
              <span style={{ fontSize: 14, width: 18, textAlign: 'center', color: '#00d4aa' }}>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem', marginTop: '1rem' }}>
          <button className="logout-btn" onClick={handleLogout}>
            <span style={{ fontSize: 14, width: 18, textAlign: 'center' }}>⎋</span>
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export const Topbar = ({ onMenuOpen }) => (
  <div className="devora-topbar">
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 30, height: 30, background: 'linear-gradient(135deg,#00d4aa,#00b894)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#fff' }}>◆</div>
      <span style={{ fontWeight: 800, fontSize: 16, fontFamily: "'Syne', sans-serif", color: '#f1f5f9' }}>Devora</span>
    </div>
    <button className="menu-btn" onClick={onMenuOpen}>☰</button>
  </div>
);