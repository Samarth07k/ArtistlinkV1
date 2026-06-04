import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Calendar, MapPin, Check, Plus, AlertTriangle, Compass } from 'lucide-react';

export const OpenMicHub: React.FC = () => {
  const { openMicEvents, registerOpenMic, activeRole, artists, currentUserId } = useApp();
  const [selectedCity, setSelectedCity] = useState<'All' | 'Pune' | 'Mumbai'>('All');

  const currentArtist = artists.find(a => a.id === currentUserId);
  const artistName = currentArtist ? currentArtist.stageName : 'Guest Artist';

  const handleRegister = (eventId: string) => {
    registerOpenMic(eventId, artistName);
  };

  const filteredEvents = openMicEvents.filter(e => selectedCity === 'All' || e.city === selectedCity);

  return (
    <div className="openmic-wrapper container animate-fade-in-up">
      {/* Header and City filter */}
      <div className="openmic-header">
        <div className="title-group">
          <h1>Open Mic Hub</h1>
          <p>Discover grassroots open mics in Pune & Mumbai to test new tracks and meet local organizers.</p>
        </div>

        <div className="city-buttons-row">
          <button 
            onClick={() => setSelectedCity('All')} 
            className={`btn btn-sm ${selectedCity === 'All' ? 'btn-primary' : 'btn-secondary'}`}
          >
            All Cities
          </button>
          <button 
            onClick={() => setSelectedCity('Pune')} 
            className={`btn btn-sm ${selectedCity === 'Pune' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Pune Hub
          </button>
          <button 
            onClick={() => setSelectedCity('Mumbai')} 
            className={`btn btn-sm ${selectedCity === 'Mumbai' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Mumbai Hub
          </button>
        </div>
      </div>

      {/* Events Board List */}
      <div className="openmic-grid">
        <div className="events-column">
          {filteredEvents.map((event) => {
            const registeredCount = event.registered.length;
            const isFull = registeredCount >= event.capacity;
            const isRegistered = event.registered.includes(artistName);
            const isWaitlisted = event.waitlist.includes(artistName);

            return (
              <div key={event.id} className="event-item-card card-premium">
                <div className="e-card-header">
                  <span className="e-genre-badge">🎸 {event.genreFocus}</span>
                  <h3>{event.title}</h3>
                  <p className="e-location">🏢 {event.venueName} • 📍 {event.city}</p>
                  <p className="e-date-time">📅 {event.date} at {event.time}</p>
                </div>

                <p className="e-description">"{event.description}"</p>

                {/* Capacity count slider */}
                <div className="capacity-slider-widget">
                  <div className="c-details">
                    <span>Performance Slots Roster:</span>
                    <strong>{registeredCount} / {event.capacity} Slots Booked</strong>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className={`progress-bar-fill ${isFull ? 'bg-alert' : ''}`} 
                      style={{ width: `${Math.min((registeredCount / event.capacity) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Registration logs */}
                <div className="registered-roster">
                  <h5>Confirmed Performer List ({registeredCount}):</h5>
                  <div className="names-cloud">
                    {event.registered.map((name, i) => (
                      <span key={i} className="performer-tag">✓ {name}</span>
                    ))}
                    {registeredCount === 0 && <span className="no-performers">No registrations yet.</span>}
                  </div>

                  {event.waitlist.length > 0 && (
                    <div className="waitlist-group">
                      <h6>Waitlist Queue ({event.waitlist.length}):</h6>
                      <div className="wait-cloud">
                        {event.waitlist.map((name, i) => (
                          <span key={i} className="wait-tag">⏳ {name}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="e-actions">
                  {isRegistered ? (
                    <span className="btn-status-registered">✓ Successfully Registered</span>
                  ) : isWaitlisted ? (
                    <span className="btn-status-waitlisted">⏳ On Waitlist Queue</span>
                  ) : (
                    <button 
                      onClick={() => handleRegister(event.id)}
                      className={`btn ${isFull ? 'btn-accent' : 'btn-primary'} btn-full-width`}
                      disabled={activeRole !== 'artist'}
                    >
                      {isFull ? (
                        <>Register on Waitlist <AlertTriangle size={16} /></>
                      ) : (
                        <>RSVP & Register for Slot <Plus size={16} /></>
                      )}
                    </button>
                  )}
                  {activeRole !== 'artist' && (
                    <p className="artist-only-disclaimer">Only registered performers can claim open mic slots.</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Community Discover board right widget */}
        <aside className="openmic-info-sidebar card-premium">
          <div className="sidebar-header">
            <Compass size={18} color="var(--primary-color)" />
            <h4>Open Mic Rules of Play</h4>
          </div>
          
          <ul className="rules-list">
            <li>
              <strong>Slot Allotment:</strong> Each performer gets exactly 7 minutes. Organizers are strict with time clocks.
            </li>
            <li>
              <strong>Backing Tracks:</strong> Bring tracks formatted in USB or connect via 3.5mm jack.
            </li>
            <li>
              <strong>Verification Perks:</strong> Elite performers bypass waitlists and get automatically priority slots.
            </li>
            <li>
              <strong>Waitlists:</strong> If a confirmed artist fails to complete sound check 30 minutes before, waitlisted artists are bumped up.
            </li>
          </ul>
        </aside>
      </div>

      <style>{`
        .openmic-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .openmic-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .openmic-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
        }

        .openmic-header p {
          color: var(--text-secondary);
        }

        .city-buttons-row {
          display: flex;
          gap: 0.5rem;
        }

        /* Layout */
        .openmic-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
        }

        .event-item-card {
          padding: 2rem;
          margin-bottom: 1.5rem;
        }

        .e-genre-badge {
          display: inline-block;
          font-size: 0.75rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 0.5rem;
        }

        .event-item-card h3 {
          font-size: 1.5rem;
          font-weight: 800;
        }

        .e-location {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-top: 0.15rem;
          font-weight: 600;
        }

        .e-date-time {
          font-size: 0.85rem;
          color: var(--primary-color);
          font-weight: 700;
        }

        .e-description {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin: 1.25rem 0;
          line-height: 1.5;
        }

        /* Capacity slider */
        .capacity-slider-widget {
          background-color: var(--bg-color);
          padding: 1rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          margin-bottom: 1.5rem;
        }

        .c-details {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 0.35rem;
        }

        .progress-bar-fill.bg-alert {
          background: linear-gradient(90deg, #EF4444, #F87171);
        }

        /* Performer clouds */
        .registered-roster {
          margin-bottom: 2rem;
        }

        .registered-roster h5 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .names-cloud {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .performer-tag {
          font-size: 0.75rem;
          font-weight: 600;
          background-color: var(--success-light);
          color: var(--success-color);
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(16, 185, 129, 0.15);
        }

        .no-performers {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .waitlist-group {
          margin-top: 1rem;
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
        }

        .waitlist-group h6 {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .wait-cloud {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .wait-tag {
          font-size: 0.75rem;
          font-weight: 600;
          background-color: var(--accent-light);
          color: #B57F00;
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 209, 102, 0.2);
        }

        .btn-status-registered {
          display: block;
          text-align: center;
          padding: 0.75rem;
          background-color: var(--success-light);
          color: var(--success-color);
          font-weight: 700;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
        }

        .btn-status-waitlisted {
          display: block;
          text-align: center;
          padding: 0.75rem;
          background-color: var(--accent-light);
          color: #B57F00;
          font-weight: 700;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
        }

        .artist-only-disclaimer {
          font-size: 0.7rem;
          color: var(--text-secondary);
          text-align: center;
          margin-top: 0.35rem;
          font-style: italic;
        }

        /* Sidebar rules */
        .openmic-info-sidebar {
          padding: 2rem;
          height: fit-content;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
          margin-bottom: 1rem;
        }

        .sidebar-header h4 {
          font-size: 0.95rem;
          font-weight: 800;
          color: var(--dark-color);
        }

        .rules-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .rules-list li {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        @media (max-width: 1024px) {
          .openmic-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
