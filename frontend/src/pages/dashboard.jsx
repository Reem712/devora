import React, { useState, useEffect } from 'react';
import { projectAPI, taskAPI } from '../api';
import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', icon: '▦', label: 'Dashboard' },
  { to: '/projects', icon: '◈', label: 'Projects' },
  { to: '/tasks', icon: '✓', label: 'Tasks' },
  { to: '/users', icon: '◎', label: 'Users' },
];

const statCards = [
  { key: 'projects', label: 'Projects', color: '#00d4aa', bg: 'rgba(0,212,170,0.1)', icon: '◈' },
  { key: 'totalTasks', label: 'Total Tasks', color: '#38bdf8', bg: 'rgba(56,189,248,0.1)', icon: '✦' },
  { key: 'todo', label: 'To Do', color: '#fb923c', bg: 'rgba(251,146,60,0.1)', icon: '○' },
  { key: 'inProgress', label: 'In Progress', color: '#818cf8', bg: 'rgba(129,140,248,0.1)', icon: '◑' },
  { key: 'completed', label: 'Completed', color: '#00d4aa', bg: 'rgba(0,212,170,0.1)', icon: '●' },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; }
  body { margin: 0; }

  .devora-sidebar {
    width: 240px;
    flex-shrink: 0;
    background: rgba(255,255,255,0.018);
    border-right: 1px solid rgba(255,255,255,0.06);
    padding: 1.75rem 1.25rem;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .devora-main {
    flex: 1;
    padding: 2.5rem;
    overflow-y: auto;
    min-width: 0;
  }

  .sidebar-overlay {
    display: none;
  }

  .menu-btn { display: none; }

  @media (max-width: 768px) {
    .devora-sidebar {
      position: fixed;
      top: 0; left: 0; bottom: 0;
      z-index: 100;
      transform: translateX(-100%);
      transition: transform 0.3s ease;
      width: 260px;
    }
    .devora-sidebar.open {
      transform: translateX(0);
    }
    .sidebar-overlay {
      display: block;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      z-index: 99;
    }
    .devora-main {
      padding: 1.5rem 1rem;
    }
    .menu-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 38px; height: 38px;
      background: rgba(0,212,170,0.1);
      border: 1px solid rgba(0,212,170,0.2);
      border-radius: 10px;
      cursor: pointer;
      color: #00d4aa;
      font-size: 18px;
      flex-shrink: 0;
    }
    .topbar {
      display: flex !important;
    }
    .stat-grid {
      grid-template-columns: repeat(2, 1fr) !important;
    }
  }

  @media (max-width: 480px) {
    .stat-grid {
      grid-template-columns: 1fr !important;
    }
  }

  .topbar {
    display: none;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    background: rgba(255,255,255,0.018);
    border-bottom: 1px solid rgba(255,255,255,0.06);
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .nav-link-active {
    color: #b8fff4 !important;
    background: rgba(0,212,170,0.15) !important;
    border-color: rgba(0,212,170,0.25) !important;
    font-weight: 600 !important;
  }

  .logout-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 12px;
    background: transparent;
    border: 1px solid transparent;
    color: #475569;
    font-size: 14px;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.15s;
    width: 100%;
    font-family: inherit;
    text-align: left;
  }
  .logout-btn:hover {
    background: rgba(239,68,68,0.1);
    border-color: rgba(239,68,68,0.2);
    color: #fca5a5;
  }
`;

const Sidebar = ({ isOpen, onClose, onLogout }) => {
  const navigate = useNavigate();
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <div className={`devora-sidebar${isOpen ? ' open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '2.5rem', paddingLeft: 4 }}>
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #00d4aa, #00b894)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 15, boxShadow: '0 4px 16px rgba(0,212,170,0.4)'
          }}>◆</div>
          <span style={{ fontWeight: 800, fontSize: 18, color: '#f1f5f9', letterSpacing: '-0.5px', fontFamily: "'Syne', sans-serif" }}>Devora</span>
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
          <button className="logout-btn" onClick={onLogout}>
            <span style={{ fontSize: 14, width: 18, textAlign: 'center' }}>⎋</span>
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState({ projects: 0, totalTasks: 0, todo: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [resP, resT] = await Promise.all([projectAPI.getAll(), taskAPI.getAll()]);
        const projects = resP.data.data, tasks = resT.data.data;
        setStats({
          projects: projects.length, totalTasks: tasks.length,
          todo: tasks.filter(t => t.status === 'Todo').length,
          inProgress: tasks.filter(t => t.status === 'In Progress').length,
          completed: tasks.filter(t => t.status === 'Done' || t.status === 'Completed').length,
        });
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const pct = (n) => stats.totalTasks === 0 ? '0%' : `${Math.round((n / stats.totalTasks) * 100)}%`;

  return (
    <>
      <style>{styles}</style>
      <div style={{
        display: 'flex', minHeight: '100vh',
        background: '#060810',
        fontFamily: "'DM Sans', sans-serif", color: '#f1f5f9',
        flexDirection: 'column'
      }}>
        {/* Mobile topbar */}
        <div className="topbar" style={{ background: '#060810' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 30, height: 30, background: 'linear-gradient(135deg,#00d4aa,#00b894)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>◆</div>
            <span style={{ fontWeight: 800, fontSize: 16, fontFamily: "'Syne', sans-serif", color: '#f1f5f9' }}>Devora</span>
          </div>
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
        </div>

        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onLogout={handleLogout} />

          {/* Main */}
          <div className="devora-main">
            <div style={{ marginBottom: '2.5rem' }}>
              <h1 style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, margin: 0, letterSpacing: '-0.5px', color: '#f8fafc', fontFamily: "'Syne', sans-serif" }}>
                Dashboard
              </h1>
              <p style={{ color: '#475569', fontSize: 14, marginTop: 6 }}>Overview of your workspace</p>
            </div>

            {/* Stat Cards */}
            <div className="stat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: '2rem' }}>
              {statCards.map(({ key, label, color, bg, icon }) => (
                <div key={key} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 20, padding: '1.25rem 1.5rem',
                  transition: 'border-color 0.2s, transform 0.2s',
                  cursor: 'default',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}40`; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <p style={{ color: '#64748b', fontSize: 12, fontWeight: 500, margin: 0, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {label}
                      </p>
                      <h3 style={{ fontSize: 32, fontWeight: 800, margin: 0, color: '#f8fafc', letterSpacing: '-1px', fontFamily: "'Syne', sans-serif" }}>
                        {loading ? '—' : stats[key]}
                      </h3>
                    </div>
                    <div style={{
                      width: 38, height: 38, background: bg, borderRadius: 12,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 16, color
                    }}>{icon}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Distribution */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 24, padding: '2rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#f1f5f9', fontFamily: "'Syne', sans-serif" }}>Task Distribution</h4>
                  <p style={{ margin: 0, marginTop: 4, fontSize: 13, color: '#475569' }}>{stats.totalTasks} tasks total</p>
                </div>
              </div>

              <div style={{ height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 99, overflow: 'hidden', display: 'flex', marginBottom: '1.5rem' }}>
                {[
                  { val: stats.todo, color: '#fb923c' },
                  { val: stats.inProgress, color: '#818cf8' },
                  { val: stats.completed, color: '#00d4aa' },
                ].map(({ val, color }, i) => (
                  <div key={i} style={{ width: pct(val), background: color, height: '100%', transition: 'width 0.8s ease' }} />
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'To Do', color: '#fb923c', val: stats.todo },
                  { label: 'In Progress', color: '#818cf8', val: stats.inProgress },
                  { label: 'Done', color: '#00d4aa', val: stats.completed },
                ].map(({ label, color, val }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                    <span style={{ fontSize: 13, color: '#64748b' }}>{label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8' }}>
                      {loading ? '—' : pct(val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;