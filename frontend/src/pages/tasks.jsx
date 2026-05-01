import React, { useState, useEffect } from 'react';
import { taskAPI, projectAPI, userAPI } from '../api';
import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', icon: '▦', label: 'Dashboard' },
  { to: '/projects', icon: '◈', label: 'Projects' },
  { to: '/tasks', icon: '✓', label: 'Tasks' },
  { to: '/users', icon: '◎', label: 'Users' },
];

const columns = ['Todo', 'In Progress', 'Done'];
const colConfig = {
  'Todo':        { color: '#fb923c', bg: 'rgba(251,146,60,0.1)',  dot: '#fb923c' },
  'In Progress': { color: '#818cf8', bg: 'rgba(129,140,248,0.1)', dot: '#818cf8' },
  'Done':        { color: '#00d4aa', bg: 'rgba(0,212,170,0.1)',   dot: '#00d4aa' },
};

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

  .board-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .tasks-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; gap: 1rem; flex-wrap: wrap; }

  .task-input {
    width: 100%; box-sizing: border-box;
    background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px; padding: 12px 14px;
    color: #f1f5f9; font-size: 14px; outline: none; font-family: inherit;
    transition: border-color 0.2s;
  }
  .task-input:focus { border-color: rgba(0,212,170,0.5); }
  .task-input::placeholder { color: #334155; }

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
    .board-grid { grid-template-columns: 1fr; }
  }

  @media (min-width: 769px) and (max-width: 1100px) {
    .board-grid { grid-template-columns: repeat(2, 1fr); }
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

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'Todo', project: '', assignedTo: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [resT, resP, resU] = await Promise.all([taskAPI.getAll(), projectAPI.getAll(), userAPI.getAll()]);
        setTasks(resT.data.data); setProjects(resP.data.data); setUsers(resU.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const handleLogout = () => { localStorage.removeItem('token'); navigate('/login'); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      formData.id ? await taskAPI.update(formData.id, formData) : await taskAPI.create(formData);
      setShowModal(false);
      setFormData({ title: '', description: '', status: 'Todo', project: '', assignedTo: '' });
      const res = await taskAPI.getAll(); setTasks(res.data.data);
    } catch (err) { alert(err.response?.data?.message || 'Failed'); }
  };

  const deleteTask = async (id) => {
    if (window.confirm('Delete this task?')) {
      try { await taskAPI.delete(id); setTasks(tasks.filter(t => t._id !== id)); }
      catch { alert('Delete failed'); }
    }
  };

  const openEditModal = (task) => {
    setFormData({ id: task._id, title: task.title, description: task.description, status: task.status, project: task.project?._id || '', assignedTo: task.assignedTo?._id || '' });
    setShowModal(true);
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await taskAPI.update(id, { status: newStatus });
      setTasks(tasks.map(t => t._id === id ? { ...t, status: newStatus } : t));
    } catch { alert('Update failed'); }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#060810', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ width: 40, height: 40, border: '3px solid rgba(0,212,170,0.2)', borderTopColor: '#00d4aa', borderRadius: '50%' }} />
    </div>
  );

  const selectStyle = { width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 14px', color: '#f1f5f9', fontSize: 13, outline: 'none', fontFamily: 'inherit', cursor: 'pointer' };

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
            <div className="tasks-header">
              <div>
                <h1 style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, margin: 0, letterSpacing: '-0.5px', color: '#f8fafc', fontFamily: "'Syne', sans-serif" }}>Tasks</h1>
                <p style={{ color: '#475569', fontSize: 14, marginTop: 6 }}>{tasks.length} tasks tracked</p>
              </div>
              <button
                onClick={() => { setFormData({ title: '', description: '', status: 'Todo', project: '', assignedTo: '' }); setShowModal(true); }}
                style={{ background: 'linear-gradient(135deg,#00d4aa,#00b894)', border: 'none', borderRadius: 14, padding: '11px 22px', color: '#001a14', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 20px rgba(0,212,170,0.3)', fontFamily: 'inherit', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span style={{ fontSize: 16 }}>+</span> New Task
              </button>
            </div>

            <div className="board-grid">
              {columns.map(col => {
                const cfg = colConfig[col];
                const colTasks = tasks.filter(t => t.status === col);
                return (
                  <div key={col} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 22, padding: '1.25rem', minHeight: 400 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.dot }} />
                        <h2 style={{ fontSize: 14, fontWeight: 700, margin: 0, color: '#e2e8f0', fontFamily: "'Syne', sans-serif" }}>{col}</h2>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 20, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}30` }}>
                        {colTasks.length}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {colTasks.map(task => (
                        <div key={task._id} style={{
                          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
                          borderRadius: 16, padding: '1rem', transition: 'all 0.2s',
                        }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                            <h3 style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9', margin: 0, flex: 1, marginRight: 8, lineHeight: 1.4 }}>{task.title}</h3>
                            <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
                              <button onClick={() => openEditModal(task)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: 13, padding: 2, transition: 'color 0.15s' }}
                                onMouseEnter={e => e.target.style.color = '#38bdf8'} onMouseLeave={e => e.target.style.color = '#475569'}>✎</button>
                              <button onClick={() => deleteTask(task._id)} style={{ background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: 13, padding: 2, transition: 'color 0.15s' }}
                                onMouseEnter={e => e.target.style.color = '#ef4444'} onMouseLeave={e => e.target.style.color = '#475569'}>✕</button>
                            </div>
                          </div>
                          <p style={{ color: '#475569', fontSize: 12, lineHeight: 1.6, margin: '0 0 12px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                            {task.description}
                          </p>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'linear-gradient(135deg,#00d4aa,#00b894)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#001a14' }}>
                                {task.assignedTo?.name?.[0] || '?'}
                              </div>
                              <span style={{ fontSize: 11, color: '#64748b' }}>{task.assignedTo?.name || 'Unknown'}</span>
                            </div>
                            <select value={task.status} onChange={e => updateStatus(task._id, e.target.value)}
                              style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${cfg.color}30`, borderRadius: 8, padding: '4px 8px', color: cfg.color, fontSize: 11, fontWeight: 600, outline: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                              {columns.map(c => <option key={c} value={c} style={{ background: '#0a0d14', color: '#f1f5f9' }}>{c}</option>)}
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {showModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 50 }}>
            <div style={{ background: '#0a0d14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 28, padding: '2rem', width: '100%', maxWidth: 460, boxShadow: '0 40px 80px rgba(0,0,0,0.6)', maxHeight: '90vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: '#f8fafc', fontFamily: "'Syne', sans-serif" }}>{formData.id ? 'Edit Task' : 'New Task'}</h2>
                <button onClick={() => setShowModal(false)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', cursor: 'pointer', width: 30, height: 30, borderRadius: 8, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
              </div>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Task Title</label>
                  <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="What needs to be done?" required
                    className="task-input" />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Description</label>
                  <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Add details..."
                    className="task-input" style={{ resize: 'none', height: 80 }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</label>
                    <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} style={selectStyle}>
                      {columns.map(c => <option key={c} value={c} style={{ background: '#0a0d14' }}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Project</label>
                    <select value={formData.project} onChange={e => setFormData({ ...formData, project: e.target.value })} required style={selectStyle}>
                      <option value="" style={{ background: '#0a0d14' }}>Select project</option>
                      {projects.map(p => <option key={p._id} value={p._id} style={{ background: '#0a0d14' }}>{p.name}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', color: '#64748b', fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Assignee</label>
                  <select value={formData.assignedTo} onChange={e => setFormData({ ...formData, assignedTo: e.target.value })} required style={selectStyle}>
                    <option value="" style={{ background: '#0a0d14' }}>Select user</option>
                    {users.map(u => <option key={u._id} value={u._id} style={{ background: '#0a0d14' }}>{u.name}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px', color: '#94a3b8', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
                  <button type="submit" style={{ flex: 1, background: 'linear-gradient(135deg,#00d4aa,#00b894)', border: 'none', borderRadius: 12, padding: '12px', color: '#001a14', fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,212,170,0.3)', fontFamily: 'inherit' }}>
                    {formData.id ? 'Save Changes' : 'Create Task'}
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

export default Tasks;