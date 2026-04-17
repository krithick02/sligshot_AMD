'use client';
import { useState } from 'react';
import AdminDashboard from './AdminDashboard';
import { X, Lock, LogIn } from 'lucide-react';

export default function AdminModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOpen = () => { setIsOpen(true); }
  const handleClose = () => {
    setIsOpen(false);
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(res => setTimeout(res, 600));
    setIsLoggedIn(true);
    setIsLoading(false);
  };

  return (
    <>
      <button className="btn btn-outline" onClick={handleOpen} id="admin-dashboard-btn">
        <Lock size={16} /> Dashboard
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100,
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1rem',
          animation: 'fadeIn 0.2s ease'
        }} onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}>
          
          <div className="glass-panel" style={{
            width: '100%',
            maxWidth: isLoggedIn ? '900px' : '420px',
            maxHeight: '90vh',
            overflow: 'auto',
            padding: isLoggedIn ? '2rem' : '3rem',
            position: 'relative',
            transition: 'max-width 0.4s ease, padding 0.3s ease'
          }}>
            {/* Close Button */}
            <button onClick={handleClose} style={{
              position: 'absolute', top: '1.25rem', right: '1.25rem',
              color: 'var(--border)', display: 'flex', alignItems: 'center',
              padding: '0.25rem', borderRadius: '50%',
              transition: 'color 0.2s, background 0.2s'
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--foreground)'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.08)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}>
              <X size={20} />
            </button>

            {!isLoggedIn ? (
              /* Login Form */
              <div className="animate-fade-in">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <div style={{
                    width: '56px', height: '56px', background: 'rgba(139,92,246,0.15)',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 1rem'
                  }}>
                    <Lock size={24} color="var(--primary)" />
                  </div>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Admin Access</h2>
                  <p style={{ color: 'var(--border)', fontSize: '0.95rem' }}>Sign in to access the operational command centre.</p>
                </div>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--border)', fontWeight: 600 }}>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      id="admin-email-input"
                      style={{
                        width: '100%', background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--glass-border)', borderRadius: '10px',
                        padding: '0.75rem 1rem', color: 'var(--foreground)',
                        fontFamily: 'inherit', fontSize: '1rem', outline: 'none'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--border)', fontWeight: 600 }}>Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      id="admin-password-input"
                      style={{
                        width: '100%', background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--glass-border)', borderRadius: '10px',
                        padding: '0.75rem 1rem', color: 'var(--foreground)',
                        fontFamily: 'inherit', fontSize: '1rem', outline: 'none'
                      }}
                    />
                  </div>

                  <button 
                    type="submit" 
                    id="admin-login-btn"
                    className="btn btn-primary"
                    disabled={isLoading}
                    style={{ width: '100%', fontSize: '1rem', padding: '0.875rem', marginTop: '0.5rem' }}
                  >
                    <LogIn size={18} />
                    {isLoading ? 'Authenticating...' : 'Sign In'}
                  </button>
                </form>
              </div>
            ) : (
              /* Dashboard Panel */
              <div className="animate-fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <h2 className="title-gradient" style={{ fontSize: '2rem', fontWeight: 800, margin: 0 }}>
                    Operational Command
                  </h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontSize: '0.85rem', fontWeight: 600 }}>
                    <span style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s infinite' }}></span>
                    Live
                  </div>
                </div>
                <AdminDashboard />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
