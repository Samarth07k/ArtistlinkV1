import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Calendar, MapPin, Building, Star, Award, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

interface VenueProfileViewProps {
  venueId?: string;
}

export const VenueProfileView: React.FC<VenueProfileViewProps> = ({ venueId }) => {
  const { venues, currentUserId, activeRole, gigs, calculateVenueQualityScore } = useApp();

  const targetId = venueId || (activeRole === 'venue' ? currentUserId : 'ven-1');
  const venue = venues.find(v => v.id === targetId) || venues[0];

  const qualityScore = calculateVenueQualityScore(venue);

  // Filter gigs by this venue
  const venueGigs = gigs.filter(g => g.venueId === venue.id);

  return (
    <div className="venue-profile-wrapper">
      {/* Cover Image Carousel Slot */}
      <div className="venue-cover-slot" style={{ backgroundImage: `url(${venue.images[0]})` }}>
        <div className="cover-overlay"></div>
      </div>

      <div className="venue-container container">
        {/* Intro Block */}
        <div className="venue-intro-card card-premium">
          <div className="intro-row">
            <div className="venue-name-group">
              <div className="title-badges-row">
                <h2>{venue.name}</h2>
                <div className="badges-list">
                  {venue.badges.map((b, i) => (
                    <span key={i} className={`badge badge-${b.toLowerCase().replace(' ', '-')}`}>
                      <ShieldCheck size={10} /> {b}
                    </span>
                  ))}
                </div>
              </div>
              <p className="venue-type-line">🏨 {venue.businessType} • 📍 {venue.address}, {venue.city}</p>
            </div>

            <div className="venue-quick-metrics card-premium">
              <div className="qm-item">
                <span className="qm-val">⭐ {venue.rating}</span>
                <span className="qm-lbl">Average Rating</span>
              </div>
              <div className="qm-item">
                <span className="qm-val">{qualityScore}</span>
                <span className="qm-lbl">Quality Score</span>
              </div>
              <div className="qm-item">
                <span className="qm-val">{venue.capacity}</span>
                <span className="qm-lbl">Guests Capacity</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="venue-details-grid">
          {/* Left Column */}
          <div className="vd-left-col">
            {/* About Venue */}
            <div className="vd-card card-premium">
              <h3>About the Stage & Vibe</h3>
              <p className="vd-description">Information about the acoustic setup, sound check capabilities, and venue policies.</p>
              <p className="about-text">{venue.description}</p>
              
              <div className="tech-specs-checklist">
                <div className="spec-item"><CheckCircle2 size={16} color="var(--success-color)" /> Sound System Provided</div>
                <div className="spec-item"><CheckCircle2 size={16} color="var(--success-color)" /> Direct Line Soundboard</div>
                <div className="spec-item"><CheckCircle2 size={16} color="var(--success-color)" /> Dedicated Sound Engineer</div>
                <div className="spec-item"><CheckCircle2 size={16} color="var(--success-color)" /> Green Room for Artists</div>
              </div>
            </div>

            {/* Performance Roster Ledger */}
            <div className="vd-card card-premium">
              <h3>Reputation ledger</h3>
              <p className="vd-description">Historical reliability indicators logged on the platform.</p>
              <div className="ledger-metrics">
                <div className="l-metric">
                  <span>Repeat Artist Rate</span>
                  <strong>{venue.repeatArtistRate}% of performers return</strong>
                </div>
                <div className="l-metric">
                  <span>Average Response Time</span>
                  <strong>{venue.responseTime} for applications</strong>
                </div>
                <div className="l-metric">
                  <span>Completed Events Roster</span>
                  <strong>{venue.eventsHosted} live shows hosted</strong>
                </div>
                <div className="l-metric">
                  <span>Venue Trust Rating</span>
                  <strong>{venue.trustScore}% integrity status</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Events & Calendar */}
          <div className="vd-right-col">
            {/* Upcoming Opportunities */}
            <div className="vd-card card-premium">
              <h3>Open Gig Applications</h3>
              <p className="vd-description">Active slots looking for verified live performer submissions.</p>

              <div className="gigs-opportunities-list">
                {venueGigs.length > 0 ? (
                  venueGigs.map(g => (
                    <div key={g.id} className="venue-gig-item">
                      <div className="vgi-header">
                        <h5>{g.title}</h5>
                        <span className="match-score-pill text-xs">95% Match</span>
                      </div>
                      <p className="vgi-desc">{g.description}</p>
                      <div className="vgi-footer">
                        <span>📅 {g.date}</span>
                        <span>💰 {g.budget}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-gigs-placeholder">
                    <span>No open applications currently. Follow to get alerts.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Recurring Events */}
            <div className="vd-card card-premium">
              <h3>Recurring Event Calendars</h3>
              <ul className="recurring-events-list">
                <li>
                  <div className="re-bullet">🎤</div>
                  <div className="re-info">
                    <h5>Acoustic Sufi Night</h5>
                    <span>Every Friday • Sufi, Pop, Bollywood unplugged</span>
                  </div>
                </li>
                <li>
                  <div className="re-bullet">🎧</div>
                  <div className="re-info">
                    <h5>Monsoon Deep House</h5>
                    <span>Saturdays • Tech-house and experimental electronic</span>
                  </div>
                </li>
                <li>
                  <div className="re-bullet">⭐</div>
                  <div className="re-info">
                    <h5>Open Mic Hub Roster</h5>
                    <span>First Wednesdays of every month • Rising talent launching</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .venue-profile-wrapper {
          padding-bottom: 5rem;
        }

        .venue-cover-slot {
          height: 260px;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .venue-container {
          margin-top: -60px;
          position: relative;
          z-index: 10;
        }

        .venue-intro-card {
          background-color: white;
          padding: 2.5rem;
          margin-bottom: 2rem;
        }

        .intro-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .title-badges-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .title-badges-row h2 {
          font-size: 2rem;
          font-weight: 800;
        }

        .venue-type-line {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        .venue-quick-metrics {
          display: flex;
          gap: 1.5rem;
          padding: 1rem 1.5rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
        }

        .qm-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .qm-val {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--dark-color);
        }

        .qm-lbl {
          font-size: 0.6rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }

        /* Detail grids */
        .venue-details-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 2rem;
        }

        .vd-card {
          margin-bottom: 1.5rem;
          padding: 2rem;
        }

        .vd-card h3 {
          font-size: 1.25rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .vd-description {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .about-text {
          font-size: 0.95rem;
          color: var(--text-primary);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .tech-specs-checklist {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
        }

        .spec-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .ledger-metrics {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .l-metric {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.5rem;
        }

        .l-metric strong {
          color: var(--dark-color);
        }

        /* Gigs opportunities */
        .gigs-opportunities-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .venue-gig-item {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 1rem;
        }

        .vgi-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .vgi-header h5 {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .vgi-desc {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin: 0.5rem 0;
          line-height: 1.5;
        }

        .vgi-footer {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
        }

        .empty-gigs-placeholder {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 1.5rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.8rem;
        }

        /* Recurring events */
        .recurring-events-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .recurring-events-list li {
          display: flex;
          gap: 0.75rem;
          align-items: center;
          padding: 0.75rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
        }

        .re-bullet {
          font-size: 1.25rem;
        }

        .re-info h5 {
          font-size: 0.85rem;
          font-weight: 700;
        }

        .re-info span {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .intro-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .venue-details-grid {
            grid-template-columns: 1fr;
          }
          .tech-specs-checklist {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
