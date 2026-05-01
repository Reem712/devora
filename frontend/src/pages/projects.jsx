import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { projectAPI, userAPI } from '../api';

const navItems = [
  { to: '/dashboard', icon: '▦', label: 'Dashboard' },
  { to: '/projects', icon: '◈', label: 'Projects' },
  { to: '/tasks', icon: '✓', label: 'Tasks' },
  { to: '/users', icon: '◎', label: 'Users' },
];

const statusConfig = {
  'Completed':   { color: '#00d4aa', bg: 'rgba(0,212,170,0.12)', border: 'rgba(0,212,170,0.2)' },
  'In Progress': { color: '#38bdf8', bg: 'rgba(56,189,248,0.12)', border: 'rgba(56,189,248,0.2)' },
  'Not Started': { color: '#fb923c', bg: 'rgba(251,146,60,0.12)', border: 'rgba(251,146,60,0.2)' },
};

const avatarColors = ['#00d4aa','#38bdf8','#818cf8','#fb923c','#f472b6','#a3e635'];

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
    color: #475569; font-size: 14px; font-weight: 400;
    cursor: pointer; transition: all 0.15s;
    width: 100%; font-family: inherit; text-align: left;
  }
  .logout-btn:hover { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.2); color: #fca5a5; }
  .proj-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
  .proj-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; gap: 1rem; flex-wrap: wrap; }
  .modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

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
    .proj-grid { grid-template-columns: 1fr; }
    .modal-grid { grid-template-columns: 1fr; }
  }

  .proj-card-input {
    width: 100%; box-sizing: border-box;
    background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px; padding: 12px 14px;
    color: #f1f5f9; font-size: 14px; outline: none; font-family: inherit;
    transition: border-color 0.2s;
  }
  .proj-card-input:focus { border-color: rgba(0,212,170,0.5); }
  .proj-card-input::placeholder { color: #334155; }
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

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', description: '', status: 'Not Started', assignedTo: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      const [resP, resU] = await Promise.all([projectAPI.getAll(), userAPI.getAll()]);
      setProjects(resP.data.data);
      setUsers(resU.data.data);
    } catch { alert('Failed to load data'); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, []);

  const handleLogout = () => { localStorage.removeItem('token'); navigate('/login'); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { name: formData.name, description: formData.description, status: formData.status, assignedTo: formData.assignedTo };
      isEditing ? await projectAPI.update(formData.id, payload) : await projectAPI.create(payload);
      setShowModal(false); loadData();
    } catch (err) { alert(err.response?.data?.message || 'Operation failed'); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this project?')) {
      try { await projectAPI.delete(id); loadData(); }
      catch { alert('Delete failed'); }
    }
  };

  const openEditModal = (p) => {
    setFormData({ id: p._id, name: p.name, description: p.description, status: p.status, assignedTo: p.assignedTo?._id || '' });
    setIsEditing(true); setShowModal(true);
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#060810', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f1f5f9', fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 40, height: 40, border: '3px solid rgba(0,212,170,0.2)', borderTopColor: '#00d4aa', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
        <p style={{ color: '#475569', fontSize: 14 }}>Loading...</p>
      </div>
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div style={{ display: 'flex', minHeight: '100vh', background: '#060810', fontFamily: "'DM Sans','Inter',sans-serif", color: '#f1f5f9', flexDirection: 'column' }}>
        {/* Mobile topbar */}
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
            <div className="proj-header">
              <div>
                <h1 style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, margin: 0, letterSpacing: '-0.5px', color: '#f8fafc', fontFamily: "'Syne', sans-serif" }}>Projects</h1>
                <p style={{ color: '#475569', fontSize: 14, marginTop: 6 }}>{projects.length} active projects</p>
              </div>
              <button
                onClick={() => { setIsEditing(false); setFormData({ name: '', description: '', status: 'Not Started', assignedTo: '' }); setShowModal(true); }}
                style={{ background: 'linear-gradient(135deg,#00d4aa,#00b894)', border: 'none', borderRadius: 14, padding: '11px 22px', color: '#001a14', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 20px rgba(0,212,170,0.3)', fontFamily: 'inherit', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span style={{ fontSize: 16 }}>+</span> New Project
              </button>
            </div>

            <div className="proj-grid">
              {projects.map((p, i) => {
                const sc = statusConfig[p.status] || statusConfig['Not Started'];
                const avatarColor = avatarColors[i % avatarColors.length];
                return (
                  <div key={p._id} style={{
                    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 22, padding: '1.5rem', transition: 'all 0.2s', cursor: 'default',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,212,170,0.3)'; e.currentTarget.style.background = 'rgba(0,212,170,0.04)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', margin: 0, flex: 1, marginRight: 12, fontFamily: "'Syne', sans-serif" }}>{p.name}</h3>
                      <span style={{
                        fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 8, whiteSpace: 'nowrap',
                        color: sc.color, background: sc.bg, border: `1px solid ${sc.border}`,
                        textTransform: 'uppercase', letterSpacing: '0.5px'
                      }}>{p.status}</span>
                    </div>
                    <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.6, margin: '0 0 1.25rem', height: 40, overflow: 'hidden' }}>{p.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', textTransform: 'uppercase' }}>{p.assignedTo?.name?.[0] || '?'}</div>
                        <span style={{ fontSize: 12, color: '#64748b', maxWidth: 80, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{p.assignedTo?.name || 'Unassigned'}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 16 }}>
                        <button onClick={() => openEditModal(p)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: 14, padding: 4, transition: 'color 0.15s' }}
                          onMouseEnter={e => e.target.style.color = '#38bdf8'} onMouseLeave={e => e.target.style.color = '#475569'}>✎</button>
                        <button onClick={() => handleDelete(p._id)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: 14, padding: 4, transition: 'color 0.15s' }}
                          onMouseEnter={e => e.target.style.color = '#ef4444'} onMouseLeave={e => e.target.style.color = '#475569'}>✕</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 50 }}>
            <div style={{ background: '#0a0d14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 28, padding: '2rem', width: '100%', maxWidth: 460, boxShadow: '0 40px 80px rgba(0,0,0,0.6)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: '#f8fafc', fontFamily: "'Syne', sans-serif" }}>{isEditing ? 'Edit Project' : 'New Project'}</h2>
                <button onClick={() => setShowModal(false)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', cursor: 'pointer', width: 30, height: 30, borderRadius: 8, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
              </div>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                {[{ label: 'Project Name', key: 'name', type: 'text', placeholder: 'Enter project name' }, { label: 'Description', key: 'description', type: 'textarea', placeholder: 'Brief description...' }].map(({ label, key, type, placeholder }) => (
                  <div key={key}>
                    <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
                    {type === 'textarea' ? (
                      <textarea value={formData[key]} onChange={e => setFormData({ ...formData, [key]: e.target.value })} placeholder={placeholder}
                        className="proj-card-input" style={{ resize: 'none', height: 90 }} />
                    ) : (
                      <input type={type} value={formData[key]} onChange={e => setFormData({ ...formData, [key]: e.target.value })} placeholder={placeholder} required
                        className="proj-card-input" />
                    )}
                  </div>
                ))}
                <div className="modal-grid">
                  {[{ label: 'Status', key: 'status', options: [{ v: 'Not Started', l: 'Not Started' }, { v: 'In Progress', l: 'In Progress' }, { v: 'Completed', l: 'Completed' }] },
                  { label: 'Assigned To', key: 'assignedTo', options: [{ v: '', l: 'Select user' }, ...users.map(u => ({ v: u._id, l: u.name }))] }].map(({ label, key, options }) => (
                    <div key={key}>
                      <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
                      <select value={formData[key]} onChange={e => setFormData({ ...formData, [key]: e.target.value })} required={key === 'assignedTo'}
                        className="proj-card-input" style={{ cursor: 'pointer' }}>
                        {options.map(o => <option key={o.v} value={o.v} style={{ background: '#0a0d14' }}>{o.l}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px', color: '#94a3b8', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
                  <button type="submit" style={{ flex: 1, background: 'linear-gradient(135deg,#00d4aa,#00b894)', border: 'none', borderRadius: 12, padding: '12px', color: '#001a14', fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,212,170,0.3)', fontFamily: 'inherit' }}>
                    {isEditing ? 'Update' : 'Create Project'}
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

export default Projects;