import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Check, X, ShieldCheck, Heart, Trash2, TrendingUp, Users, Building, Activity } from 'lucide-react';

export const AdminPortal: React.FC = () => {
  const { 
    artists, 
    venues, 
    approveVerification, 
    denyVerification,
    subscriptions,
    payments
  } = useApp();

  // Verification request rosters (those missing Verified badge or needing audit)
  const unverifiedArtists = artists.filter(a => !a.badges.includes('Verified Artist'));
  const verifiedArtists = artists.filter(a => a.badges.includes('Verified Artist'));

  const unverifiedVenues = venues.filter(v => !v.badges.includes('Verified Venue'));
  const verifiedVenues = venues.filter(v => v.badges.includes('Verified Venue'));

  return (
    <div className="admin-wrapper container animate-fade-in-up">
      {/* Admin Title Block */}
      <div className="admin-header">
        <div className="title-group">
          <h1>Platform Governance Portal</h1>
          <p>Audit credentials, review safety flags, and monitor Pune/Mumbai ecosystem transactions.</p>
        </div>

        <div className="health-score-card card-premium">
          <div className="health-title-row">
            <Activity size={16} color="var(--success-color)" />
            <span>Platform Health Score</span>
          </div>
          <h3>98 / 100</h3>
          <p>Excellent response times & low gig cancellations.</p>
        </div>
      </div>

      {/* Macro System Metrics Grid */}
      <div className="metrics-grid-four">
        <div className="metric-box card-premium">
          <span className="metric-label">Active Artists</span>
          <h3>{artists.length}</h3>
          <p className="metric-subtext">Pune/Mumbai/Bangalore hubs.</p>
        </div>

        <div className="metric-box card-premium">
          <span className="metric-label">Registered Venues</span>
          <h3>{venues.length}</h3>
          <p className="metric-subtext">Live music partners.</p>
        </div>

        <div className="metric-box card-premium">
          <span className="metric-label">Admin Commission YTD</span>
          <h3>₹17,800</h3>
          <p className="metric-subtext">5% booking transaction fee.</p>
        </div>

        <div className="metric-box card-premium">
          <span className="metric-label">Fastest Growing City</span>
          <h3>Pune</h3>
          <p className="metric-subtext">+32% monthly applications.</p>
        </div>
      </div>

      {/* Verification Queue Panels */}
      <div className="governance-grid">
        
        {/* Left Column: Verification Requests queue */}
        <div className="gov-column-left">
          <div className="gov-card card-premium">
            <h3>Artist Verification Queue ({unverifiedArtists.length})</h3>
            <p className="gov-description">Review experience timelines and profiles before award of verified badge.</p>

            <div className="audit-list">
              {unverifiedArtists.map((art) => (
                <div key={art.id} className="audit-item card-premium">
                  <div className="audit-item-top">
                    <img src={art.avatar} alt={art.name} className="audit-avatar" />
                    <div className="audit-info">
                      <h5>{art.name} ({art.stageName})</h5>
                      <span>{art.type} • {art.city} Hub • Tenure: {art.experience}</span>
                    </div>
                  </div>
                  <p className="audit-bio">"{art.bio}"</p>
                  
                  <div className="audit-actions">
                    <button 
                      onClick={() => approveVerification(art.id, 'artist')} 
                      className="btn btn-primary btn-sm btn-audit-approve"
                    >
                      <Check size={14} /> Approve Verified Performer
                    </button>
                    <button 
                      onClick={() => denyVerification(art.id, 'artist')} 
                      className="btn btn-secondary btn-sm btn-audit-deny"
                    >
                      <X size={14} /> Reject
                    </button>
                  </div>
                </div>
              ))}
              {unverifiedArtists.length === 0 && (
                <span className="queue-empty-text">No artists awaiting verification.</span>
              )}
            </div>
          </div>

          <div className="gov-card card-premium" style={{ marginTop: '2rem' }}>
            <h3>Venue Verification Queue ({unverifiedVenues.length})</h3>
            <p className="gov-description">Check business licenses and capacity specs to verify establishment accounts.</p>

            <div className="audit-list">
              {unverifiedVenues.map((ven) => (
                <div key={ven.id} className="audit-item card-premium">
                  <div className="audit-item-top">
                    <img src={ven.images[0]} alt={ven.name} className="audit-avatar" />
                    <div className="audit-info">
                      <h5>{ven.name}</h5>
                      <span>{ven.businessType} • {ven.city} • Cap: {ven.capacity}</span>
                    </div>
                  </div>
                  
                  <div className="audit-actions" style={{ marginTop: '1rem' }}>
                    <button 
                      onClick={() => approveVerification(ven.id, 'venue')} 
                      className="btn btn-primary btn-sm btn-audit-approve"
                    >
                      <Check size={14} /> Approve Partner Venue
                    </button>
                    <button 
                      onClick={() => denyVerification(ven.id, 'venue')} 
                      className="btn btn-secondary btn-sm btn-audit-deny"
                    >
                      <X size={14} /> Reject
                    </button>
                  </div>
                </div>
              ))}
              {unverifiedVenues.length === 0 && (
                <span className="queue-empty-text">No venues awaiting verification.</span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Platform overview, monetization logs, top categories */}
        <aside className="gov-column-right">
          {/* Top categories stats */}
          <div className="gov-card card-premium">
            <h3>Ecosystem Performance</h3>
            <div className="perf-metric-row">
              <span>Top Performer Genre:</span>
              <strong>Acoustic Sufi / Tech House</strong>
            </div>
            <div className="perf-metric-row">
              <span>Top Booked Artist:</span>
              <strong>Aditi Sharma (112 gigs)</strong>
            </div>
            <div className="perf-metric-row">
              <span>Top Booking Venue:</span>
              <strong>The High Spirits Cafe, Pune</strong>
            </div>
          </div>

          {/* Verification database ledger */}
          <div className="gov-card card-premium" style={{ marginTop: '1.5rem' }}>
            <h3>Verified Registry Audit Log</h3>
            <div className="registry-audit-log">
              <div className="verified-list-group">
                <h5>Verified Artists on Network ({verifiedArtists.length}):</h5>
                <ul>
                  {verifiedArtists.map(a => (
                    <li key={a.id}>🟢 {a.stageName} (Trust Score: {a.trustScore}%)</li>
                  ))}
                </ul>
              </div>

              <div className="verified-list-group" style={{ marginTop: '1rem' }}>
                <h5>Verified Venues on Network ({verifiedVenues.length}):</h5>
                <ul>
                  {verifiedVenues.map(v => (
                    <li key={v.id}>🏢 {v.name} (Quality Score: {v.trustScore})</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </aside>

      </div>

      <style>{`
        .admin-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .admin-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
        }

        .admin-header p {
          color: var(--text-secondary);
        }

        .health-score-card {
          padding: 1rem 1.5rem;
          text-align: right;
          background-color: white;
        }

        .health-title-row {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
        }

        .health-score-card h3 {
          font-size: 1.6rem;
          color: var(--success-color);
          margin-top: 0.25rem;
          line-height: 1;
        }

        .health-score-card p {
          font-size: 0.65rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        /* Metrics grid */
        .metrics-grid-four {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .metric-subtext {
          font-size: 0.7rem;
          color: var(--text-secondary);
          margin-top: 0.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
        }

        /* Governance Columns */
        .governance-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
        }

        .gov-card {
          padding: 2rem;
        }

        .gov-card h3 {
          font-size: 1.25rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .gov-description {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        /* Audit cards */
        .audit-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .audit-item {
          padding: 1.25rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
        }

        .audit-item-top {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .audit-avatar {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-sm);
          object-fit: cover;
          border: 1px solid var(--border-dark);
        }

        .audit-info h5 {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .audit-info span {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .audit-bio {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin: 0.75rem 0;
          font-style: italic;
        }

        .audit-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .btn-audit-approve {
          flex-grow: 1;
        }

        .btn-audit-deny {
          background-color: white;
          color: #DC2626;
          border-color: #FCA5A5;
        }

        .btn-audit-deny:hover {
          background-color: #FEE2E2;
          border-color: #EF4444;
          color: #B91C1C;
        }

        .queue-empty-text {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-style: italic;
        }

        /* Performance stats right column */
        .perf-metric-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-secondary);
        }

        .perf-metric-row strong {
          color: var(--dark-color);
        }

        .registry-audit-log ul {
          list-style: none;
          padding-left: 0.25rem;
        }

        .registry-audit-log li {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-primary);
          padding: 0.25rem 0;
        }

        .registry-audit-log h5 {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.35rem;
        }

        @media (max-width: 1024px) {
          .metrics-grid-four, .governance-grid {
            grid-template-columns: 1fr;
          }
          .admin-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .health-score-card {
            text-align: left;
          }
        }
      `}</style>
    </div>
  );
};
