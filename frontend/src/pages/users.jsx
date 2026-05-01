import React, { useState, useEffect } from 'react';
import { userAPI } from '../api';
import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', icon: '▦', label: 'Dashboard' },
  { to: '/projects', icon: '◈', label: 'Projects' },
  { to: '/tasks', icon: '✓', label: 'Tasks' },
  { to: '/users', icon: '◎', label: 'Users' },
];

const avatarColors = ['#00d4aa','#38bdf8','#818cf8','#fb923c','#f472b6','#a3e635','#e879f9','#facc15'];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; }
  body { margin: 0; }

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
    display: none; align-items: center; justify-content: space-between;
    padding: 1rem 1.25rem; background: #060810;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    position: sticky; top: 0; z-index: 50;
  }
  .logout-btn {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 14px; border-radius: 12px;
    background: transparent; border: 1px solid transparent;
    color: #475569; font-size: 14px; cursor: pointer;
    transition: all 0.15s; width: 100%;
    font-family: inherit; text-align: left;
  }
  .logout-btn:hover { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.2); color: #fca5a5; }

  .users-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; gap: 1rem; flex-wrap: wrap; }

  .users-table { width: 100%; border-collapse: collapse; }
  .users-table th, .users-table td { padding: 14px 20px; text-align: left; }
  .users-table thead tr { border-bottom: 1px solid rgba(255,255,255,0.06); }
  .users-table tbody tr { border-bottom: 1px solid rgba(255,255,255,0.04); transition: background 0.15s; }
  .users-table tbody tr:hover { background: rgba(255,255,255,0.025); }

  .user-input {
    width: 100%; box-sizing: border-box;
    background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px; padding: 12px 14px;
    color: #f1f5f9; font-size: 14px; outline: none; font-family: inherit;
    transition: border-color 0.2s;
  }
  .user-input:focus { border-color: rgba(0,212,170,0.5); }
  .user-input::placeholder { color: #334155; }

  /* Mobile card view for users table */
  .user-card { display: none; }

  @media (max-width: 768px) {
    .devora-sidebar {
      position: fixed; top: 0; left: 0; bottom: 0;
      z-index: 100; transform: translateX(-100%);
      transition: transform 0.3s ease; width: 260px;
    }
    .devora-sidebar.open { transform: translateX(0); }
    .sidebar-overlay { display: block; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 99; }
    .menu-btn { display: flex; align-items: center; justify-content: center; width: 38px; height: 38px; background: rgba(0,212,170,0.1); border: 1px solid rgba(0,212,170,0.2); border-radius: 10px; cursor: pointer; color: #00d4aa; font-size: 18px; }
    .devora-topbar { display: flex !important; }
    .devora-main { padding: 1.5rem 1rem; }
    .table-wrapper { display: none; }
    .user-card { display: flex; flex-direction: column; gap: 12px; }
    .user-card-item {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      border-radius: 16px; padding: 1.25rem;
      display: flex; justify-content: space-between; align-items: center; gap: 1rem;
    }
  }
`;

const Sidebar = ({ isOpen, onClose, onLogout }) => (
  <>
    {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
    <div className={`devora-sidebar${isOpen ? ' open' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '2.5rem', paddingLeft: 4 }}>
        <div style={{ width: 34, height: 34, background: 'linear-gradient(135deg,#00d4aa,#00b894)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, boxShadow: '0 4px 16px rgba(0,212,170,0.4)', color: '#001a14' }}>◆</div>
        <span style={{ fontWeight: 800, fontSize: 18, color: '#f1f5f9', letterSpacing: '-0.5px', fontFamily: "'Syne', sans-serif" }}>Devora</span>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        {navItems.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} onClick={onClose} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 12, textDecoration: 'none',
            color: isActive ? '#b8fff4' : '#64748b', background: isActive ? 'rgba(0,212,170,0.15)' : 'transparent',
            border: isActive ? '1px solid rgba(0,212,170,0.25)' : '1px solid transparent',
            fontSize: 14, fontWeight: isActive ? 600 : 400, transition: 'all 0.15s',
          })}>
            <span style={{ fontSize: 14, width: 18, textAlign: 'center', color: '#00d4aa' }}>{icon}</span>{label}
          </NavLink>
        ))}
      </nav>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem', marginTop: '1rem' }}>
        <button className="logout-btn" onClick={onLogout}>
          <span style={{ fontSize: 14, width: 18, textAlign: 'center' }}>⎋</span> Logout
        </button>
      </div>
    </div>
  </>
);

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', email: '', password: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await userAPI.getAll();
        setUsers(res.data.data);
      } catch { alert('Failed to load users'); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleLogout = () => { localStorage.removeItem('token'); navigate('/login'); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const payload = { name: formData.name, email: formData.email };
        if (formData.password.trim()) payload.password = formData.password;
        await userAPI.update(formData.id, payload);
      } else {
        await userAPI.create({ name: formData.name, email: formData.email, password: formData.password });
      }
      setShowModal(false);
      const res = await userAPI.getAll(); setUsers(res.data.data);
    } catch (err) { alert(err.response?.data?.message || 'Operation failed'); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this user?')) {
      try { await userAPI.delete(id); setUsers(users.filter(u => u._id !== id)); }
      catch { alert('Delete failed'); }
    }
  };

  const openEditModal = (u) => {
    setFormData({ id: u._id, name: u.name, email: u.email, password: '' });
    setIsEditing(true); setShowModal(true);
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#060810', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ width: 40, height: 40, border: '3px solid rgba(0,212,170,0.2)', borderTopColor: '#00d4aa', borderRadius: '50%' }} />
    </div>
  );

  const ActionBtns = ({ u }) => (
    <div style={{ display: 'flex', gap: 12 }}>
      <button onClick={() => openEditModal(u)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: 15, padding: 4, transition: 'color 0.15s' }}
        onMouseEnter={e => e.target.style.color = '#38bdf8'} onMouseLeave={e => e.target.style.color = '#475569'}>✎</button>
      <button onClick={() => handleDelete(u._id)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: 15, padding: 4, transition: 'color 0.15s' }}
        onMouseEnter={e => e.target.style.color = '#ef4444'} onMouseLeave={e => e.target.style.color = '#475569'}>✕</button>
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div style={{ display: 'flex', minHeight: '100vh', background: '#060810', fontFamily: "'DM Sans','Inter',sans-serif", color: '#f1f5f9', flexDirection: 'column' }}>
        <div className="devora-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 30, height: 30, background: 'linear-gradient(135deg,#00d4aa,#00b894)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#001a14' }}>◆</div>
            <span style={{ fontWeight: 800, fontSize: 16, fontFamily: "'Syne', sans-serif", color: '#f1f5f9' }}>Devora</span>
          </div>
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
        </div>

        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onLogout={handleLogout} />

          <div className="devora-main">
            <div className="users-header">
              <div>
                <h1 style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, margin: 0, letterSpacing: '-0.5px', color: '#f8fafc', fontFamily: "'Syne', sans-serif" }}>Users</h1>
                <p style={{ color: '#475569', fontSize: 14, marginTop: 6 }}>{users.length} team members</p>
              </div>
              <button
                onClick={() => { setIsEditing(false); setFormData({ name: '', email: '', password: '' }); setShowModal(true); }}
                style={{ background: 'linear-gradient(135deg,#00d4aa,#00b894)', border: 'none', borderRadius: 14, padding: '11px 22px', color: '#001a14', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 20px rgba(0,212,170,0.3)', fontFamily: 'inherit', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span style={{ fontSize: 16 }}>+</span> Add User
              </button>
            </div>

            {/* Desktop table */}
            <div className="table-wrapper" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 22, overflow: 'hidden' }}>
              <table className="users-table">
                <thead>
                  <tr>
                    {['Member', 'Email', 'Role', 'Actions'].map(h => (
                      <th key={h} style={{ color: '#475569', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={u._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 36, height: 36, borderRadius: '50%', background: avatarColors[i % avatarColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#fff', textTransform: 'uppercase', flexShrink: 0 }}>{u.name[0]}</div>
                          <span style={{ fontSize: 14, fontWeight: 500, color: '#f1f5f9' }}>{u.name}</span>
                        </div>
                      </td>
                      <td style={{ color: '#64748b', fontSize: 13, fontFamily: 'monospace' }}>{u.email}</td>
                      <td>
                        <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 8, background: 'rgba(0,212,170,0.1)', color: '#00d4aa', border: '1px solid rgba(0,212,170,0.2)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          User
                        </span>
                      </td>
                      <td><ActionBtns u={u} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="user-card">
              {users.map((u, i) => (
                <div key={u._id} className="user-card-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: avatarColors[i % avatarColors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, color: '#fff', textTransform: 'uppercase', flexShrink: 0 }}>{u.name[0]}</div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: '#f1f5f9', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.name}</p>
                      <p style={{ margin: 0, fontSize: 12, color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.email}</p>
                    </div>
                  </div>
                  <ActionBtns u={u} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {showModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 50 }}>
            <div style={{ background: '#0a0d14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 28, padding: '2rem', width: '100%', maxWidth: 440, boxShadow: '0 40px 80px rgba(0,0,0,0.6)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: '#f8fafc', fontFamily: "'Syne', sans-serif" }}>{isEditing ? 'Edit User' : 'New User'}</h2>
                <button onClick={() => setShowModal(false)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', cursor: 'pointer', width: 30, height: 30, borderRadius: 8, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
              </div>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { label: 'Full Name', key: 'name', type: 'text', placeholder: 'John Doe', required: true },
                  { label: 'Email', key: 'email', type: 'email', placeholder: 'john@example.com', required: true },
                  { label: isEditing ? 'Password (leave blank to keep)' : 'Password', key: 'password', type: 'password', placeholder: '••••••••', required: !isEditing },
                ].map(({ label, key, type, placeholder, required }) => (
                  <div key={key}>
                    <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
                    <input type={type} value={formData[key]} onChange={e => setFormData({ ...formData, [key]: e.target.value })} placeholder={placeholder} required={required}
                      className="user-input" />
                  </div>
                ))}
                <div style={{ display: 'flex', gap: 12, marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px', color: '#94a3b8', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
                  <button type="submit" style={{ flex: 1, background: 'linear-gradient(135deg,#00d4aa,#00b894)', border: 'none', borderRadius: 12, padding: '12px', color: '#001a14', fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,212,170,0.3)', fontFamily: 'inherit' }}>
                    {isEditing ? 'Update User' : 'Create User'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Users;