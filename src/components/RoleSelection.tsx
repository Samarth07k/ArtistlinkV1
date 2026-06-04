import React from 'react';
import { useApp } from '../context/AppContext';
import { Disc, Building, ShieldAlert, ArrowRight, Check } from 'lucide-react';

export const RoleSelection: React.FC = () => {
  const { setActiveRole, setActiveScreen } = useApp();

  const handleSelect = (role: 'artist' | 'venue' | 'admin') => {
    setActiveRole(role);
    if (role === 'artist') {
      setActiveScreen('artist-onboarding');
    } else if (role === 'venue') {
      setActiveScreen('venue-onboarding');
    } else {
      setActiveScreen('admin-portal');
    }
  };

  return (
    <div className="role-selection-wrapper container">
      <div className="role-selection-header text-center">
        <h1>Select Your Gateway</h1>
        <p className="subtitle">Choose how you want to interact with the ArtistLink professional network.</p>
      </div>

      <div className="role-cards-grid">
        {/* Artist Card */}
        <div className="role-card card-premium" onClick={() => handleSelect('artist')}>
          <div className="role-icon-header artist">
            <Disc size={32} />
            <span>ARTIST</span>
          </div>
          
          <div className="role-details">
            <h3>Build Your Reputation</h3>
            <p className="role-purpose">For singers, DJs, bands, comedians, dancers, and musicians looking to establish verified professional credentials.</p>
            
            <div className="role-benefits">
              <h4>Benefits:</h4>
              <ul>
                <li><Check size={14} /> Showcase verified performance history</li>
                <li><Check size={14} /> Direct recruiting from top local venues</li>
                <li><Check size={14} /> Collaborate with local performers</li>
              </ul>
            </div>

            <div className="role-features">
              <h4>Core Features:</h4>
              <p>Visual Resume, Skills Matrix, Career Timeline milestones, Portfolios, Open Mic waitlists.</p>
            </div>
          </div>

          <button className="btn btn-primary btn-full-width">
            Join As Artist <ArrowRight size={16} />
          </button>
        </div>

        {/* Venue Card */}
        <div className="role-card card-premium" onClick={() => handleSelect('venue')}>
          <div className="role-icon-header venue">
            <Building size={32} />
            <span>VENUE</span>
          </div>

          <div className="role-details">
            <h3>Discover Trusted Talent</h3>
            <p className="role-purpose">For cafes, pubs, restaurants, clubs, hotels, and event organizers seeking credible, verified performers.</p>

            <div className="role-benefits">
              <h4>Benefits:</h4>
              <ul>
                <li><Check size={14} /> Lower booking cancel rates with verified metrics</li>
                <li><Check size={14} /> Drag-and-drop recruiter-style talent pipelines</li>
                <li><Check size={14} /> Direct invite-to-apply capabilities</li>
              </ul>
            </div>

            <div className="role-features">
              <h4>Core Features:</h4>
              <p>Airbnb-style Host dashboard, Talent discovery matching engine, Pinned talent collections.</p>
            </div>
          </div>

          <button className="btn btn-primary btn-full-width">
            Join As Venue <ArrowRight size={16} />
          </button>
        </div>

        {/* Admin Card */}
        <div className="role-card card-premium" onClick={() => handleSelect('admin')}>
          <div className="role-icon-header admin">
            <ShieldAlert size={32} />
            <span>ADMIN</span>
          </div>

          <div className="role-details">
            <h3>Govern The Network</h3>
            <p className="role-purpose">For platform moderators auditing credentials, handling flags, and reviewing artist and venue verification claims.</p>

            <div className="role-benefits">
              <h4>Benefits:</h4>
              <ul>
                <li><Check size={14} /> Monitor platform health & growth metrics</li>
                <li><Check size={14} /> Approve verification requests directly</li>
                <li><Check size={14} /> Track real-time transaction fees & payouts</li>
              </ul>
            </div>

            <div className="role-features">
              <h4>Core Features:</h4>
              <p>Moderation feeds, verification queues, transaction logs, and macro platform indicators.</p>
            </div>
          </div>

          <button className="btn btn-secondary btn-full-width btn-admin-cta">
            Access Admin Portal <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <style>{`
        .role-selection-wrapper {
          padding-top: 4rem;
          padding-bottom: 5rem;
        }

        .role-selection-header {
          margin-bottom: 3.5rem;
        }

        .role-selection-header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .role-selection-header .subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .role-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .role-card {
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 2.5rem;
          min-height: 580px;
        }

        .role-card:hover {
          transform: translateY(-6px);
        }

        .role-icon-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
        }

        .role-icon-header.artist { color: var(--primary-color); }
        .role-icon-header.venue { color: #2563EB; }
        .role-icon-header.admin { color: #4B5563; }

        .role-details h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 800;
        }

        .role-purpose {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          min-height: 65px;
        }

        .role-benefits {
          margin-bottom: 1.5rem;
        }

        .role-benefits h4 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .role-benefits ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .role-benefits li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-primary);
          font-weight: 500;
        }

        .role-benefits li svg {
          color: var(--success-color);
        }

        .role-features {
          margin-bottom: 2rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
        }

        .role-features h4 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.25rem;
        }

        .role-features p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .btn-full-width {
          width: 100%;
          margin-top: 1rem;
        }

        .btn-admin-cta {
          border-color: var(--border-dark);
          color: var(--dark-color);
        }

        .btn-admin-cta:hover {
          background-color: var(--dark-color);
          color: white;
          border-color: var(--dark-color);
        }

        @media (max-width: 1000px) {
          .role-cards-grid {
            grid-template-columns: 1fr;
          }
          .role-card {
            min-height: auto;
          }
        }
      `}</style>
    </div>
  );
};
