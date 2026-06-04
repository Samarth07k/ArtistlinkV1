import React from 'react';
import { useApp } from '../context/AppContext';
import { Zap, MessageSquare, Shield, User, Building, LogOut, Disc } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeRole, setActiveRole, activeScreen, setActiveScreen, chatThreads } = useApp();

  const totalUnread = chatThreads.reduce((acc, curr) => acc + curr.unreadCount, 0);

  const getRoleLabel = () => {
    switch (activeRole) {
      case 'artist': return 'Artist Mode: Aditi Sharma';
      case 'venue': return 'Venue Mode: High Spirits Cafe';
      case 'admin': return 'Platform Admin';
      default: return 'Visitor Experience';
    }
  };

  const renderNavLinks = () => {
    if (activeRole === 'guest') {
      return (
        <>
          <button onClick={() => setActiveScreen('landing')} className={`nav-link-btn ${activeScreen === 'landing' ? 'active' : ''}`}>Home</button>
          <button onClick={() => setActiveScreen('role-selection')} className={`nav-link-btn ${activeScreen === 'role-selection' ? 'active' : ''}`}>Join Network</button>
        </>
      );
    }

    if (activeRole === 'artist') {
      return (
        <>
          <button onClick={() => setActiveScreen('home-feed')} className={`nav-link-btn ${activeScreen === 'home-feed' ? 'active' : ''}`}>Home Feed</button>
          <button onClick={() => setActiveScreen('artist-profile-self')} className={`nav-link-btn ${activeScreen === 'artist-profile-self' ? 'active' : ''}`}>My Resume</button>
          <button onClick={() => setActiveScreen('collab-hub')} className={`nav-link-btn ${activeScreen === 'collab-hub' ? 'active' : ''}`}>Collaboration Hub</button>
          <button onClick={() => setActiveScreen('open-mic-hub')} className={`nav-link-btn ${activeScreen === 'open-mic-hub' ? 'active' : ''}`}>Open Mics</button>
          <button onClick={() => setActiveScreen('messages')} className={`nav-link-btn ${activeScreen === 'messages' ? 'active' : ''}`}>
            Messages {totalUnread > 0 && <span className="nav-badge-count">{totalUnread}</span>}
          </button>
          <button onClick={() => setActiveScreen('analytics')} className={`nav-link-btn ${activeScreen === 'analytics' ? 'active' : ''}`}>Analytics</button>
        </>
      );
    }

    if (activeRole === 'venue') {
      return (
        <>
          <button onClick={() => setActiveScreen('venue-dashboard')} className={`nav-link-btn ${activeScreen === 'venue-dashboard' ? 'active' : ''}`}>Host Dashboard</button>
          <button onClick={() => setActiveScreen('discovery')} className={`nav-link-btn ${activeScreen === 'discovery' ? 'active' : ''}`}>Find Talent</button>
          <button onClick={() => setActiveScreen('venue-profile-self')} className={`nav-link-btn ${activeScreen === 'venue-profile-self' ? 'active' : ''}`}>Venue Profile</button>
          <button onClick={() => setActiveScreen('messages')} className={`nav-link-btn ${activeScreen === 'messages' ? 'active' : ''}`}>
            Inbox {totalUnread > 0 && <span className="nav-badge-count">{totalUnread}</span>}
          </button>
          <button onClick={() => setActiveScreen('analytics')} className={`nav-link-btn ${activeScreen === 'analytics' ? 'active' : ''}`}>Event Analytics</button>
        </>
      );
    }

    if (activeRole === 'admin') {
      return (
        <>
          <button onClick={() => setActiveScreen('admin-portal')} className={`nav-link-btn ${activeScreen === 'admin-portal' ? 'active' : ''}`}>Admin Control</button>
        </>
      );
    }
  };

  return (
    <header className="navbar-header">
      {/* Simulation controller top bar */}
      <div className="sim-control-bar">
        <div className="sim-control-container">
          <span className="sim-title">⚡ SIMULATOR CONTROL CENTER:</span>
          <div className="sim-buttons">
            <button
              onClick={() => { setActiveRole('guest'); setActiveScreen('landing'); }}
              className={`sim-btn ${activeRole === 'guest' ? 'active' : ''}`}
            >
              Visitor / Guest
            </button>
            <button
              onClick={() => { setActiveRole('artist'); setActiveScreen('home-feed'); }}
              className={`sim-btn ${activeRole === 'artist' ? 'active' : ''}`}
            >
              🎤 Artist Simulator
            </button>
            <button
              onClick={() => { setActiveRole('venue'); setActiveScreen('venue-dashboard'); }}
              className={`sim-btn ${activeRole === 'venue' ? 'active' : ''}`}
            >
              🏨 Venue Simulator
            </button>
            <button
              onClick={() => { setActiveRole('admin'); setActiveScreen('admin-portal'); }}
              className={`sim-btn ${activeRole === 'admin' ? 'active' : ''}`}
            >
              🛡️ System Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main glassmorphic navbar */}
      <div className="navbar-glass">
        <div className="navbar-container container">
          <div className="navbar-brand" onClick={() => { setActiveRole('guest'); setActiveScreen('landing'); }} style={{ cursor: 'pointer' }}>
            <div className="brand-logo">
              <Disc className="brand-logo-icon" size={24} />
              <span>ArtistLink</span>
            </div>
            <span className="brand-tagline">Build Your Performing Career</span>
          </div>

          <nav className="navbar-nav">
            {renderNavLinks()}
          </nav>

          <div className="navbar-actions">
            <span className="role-indicator-pill">
              {activeRole === 'guest' && <User size={14} />}
              {activeRole === 'artist' && <Disc size={14} className="spinning" />}
              {activeRole === 'venue' && <Building size={14} />}
              {activeRole === 'admin' && <Shield size={14} />}
              {getRoleLabel()}
            </span>

            {activeRole !== 'guest' && (
              <button
                className="btn-logout"
                title="Log Out Simulator"
                onClick={() => {
                  setActiveRole('guest');
                  setActiveScreen('landing');
                }}
              >
                <LogOut size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .navbar-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
        }

        .sim-control-bar {
          background-color: var(--dark-color);
          color: white;
          font-size: 0.75rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .sim-control-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .sim-title {
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--accent-color);
        }

        .sim-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .sim-btn {
          background: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.8);
          border: none;
          padding: 0.25rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .sim-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          color: white;
        }

        .sim-btn.active {
          background-color: var(--primary-color);
          color: white;
        }

        .navbar-glass {
          background: rgba(250, 250, 248, 0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-color);
          height: 70px;
          display: flex;
          align-items: center;
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .navbar-brand {
          display: flex;
          flex-direction: column;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--dark-color);
          line-height: 1.1;
        }

        .brand-logo-icon {
          color: var(--primary-color);
        }

        .brand-tagline {
          font-size: 0.65rem;
          color: var(--text-secondary);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-weight: 600;
          margin-top: 0.1rem;
        }

        .navbar-nav {
          display: flex;
          gap: 0.5rem;
        }

        .nav-link-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 0.5rem 1rem;
          font-family: var(--font-heading);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
          gap: 0.25rem;
          position: relative;
        }

        .nav-link-btn:hover {
          color: var(--dark-color);
          background-color: rgba(17, 24, 39, 0.03);
        }

        .nav-link-btn.active {
          color: var(--primary-color);
          background-color: var(--primary-light);
        }

        .nav-badge-count {
          background-color: var(--primary-color);
          color: white;
          font-size: 0.65rem;
          padding: 0.1rem 0.35rem;
          border-radius: var(--radius-full);
          font-weight: 700;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .role-indicator-pill {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background-color: white;
          border: 1px solid var(--border-dark);
          font-size: 0.8rem;
          padding: 0.35rem 0.875rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          color: var(--text-primary);
        }

        .btn-logout {
          background: transparent;
          border: 1px solid var(--border-dark);
          color: var(--text-secondary);
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .btn-logout:hover {
          background-color: #FEE2E2;
          border-color: #FCA5A5;
          color: #DC2626;
        }

        .spinning {
          animation: spin 3s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 900px) {
          .navbar-nav {
            display: none; /* In production, we'd add a hamburger menu. For simulator, let's keep it simple or responsively hide. */
          }
        }
      `}</style>
    </header>
  );
};
