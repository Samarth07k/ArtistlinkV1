import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, ExternalLink } from 'lucide-react';

interface ArtistProfileViewProps {
  artistId?: string; // Optional: if passed, views specific artist, otherwise views logged-in self
}

export const ArtistProfileView: React.FC<ArtistProfileViewProps> = ({ artistId }) => {
  const { 
    artists, 
    currentUserId, 
    activeRole, 
    followedArtists, 
    toggleFollowArtist,
    calculatePortfolioStrength,
    inviteArtistToApply,
    chatThreads
  } = useApp();

  const [inviteGigTitle, setInviteGigTitle] = useState('');
  const [inviteBudget, setInviteBudget] = useState('₹15,000');
  const [inviteSuccess, setInviteSuccess] = useState(false);

  // Determine target artist
  const targetId = artistId || (activeRole === 'artist' ? currentUserId : 'art-1');
  const artist = artists.find(a => a.id === targetId) || artists[0];

  const isFollowing = followedArtists.includes(artist.id);
  const strength = calculatePortfolioStrength(artist);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteGigTitle.trim()) return;
    inviteArtistToApply(artist.id, inviteGigTitle, inviteBudget);
    setInviteSuccess(true);
    setInviteGigTitle('');
    setTimeout(() => setInviteSuccess(false), 3000);
  };

  return (
    <div className="artist-profile-wrapper">
      {/* Cover Backdrop */}
      <div className="profile-cover" style={{ backgroundImage: `url(${artist.cover})` }}>
        <div className="cover-overlay"></div>
      </div>

      {/* Main Container */}
      <div className="profile-container container">
        {/* Profile Card Intro Grid */}
        <div className="profile-intro-card card-premium">
          <div className="intro-main-row">
            <img src={artist.avatar} alt={artist.name} className="profile-large-avatar" />
            <div className="intro-meta-details">
              <div className="name-badge-row">
                <h2>{artist.name}</h2>
                <span className="stage-name-pill">"{artist.stageName}"</span>
                <div className="badges-list">
                  {artist.badges.map((b, i) => (
                    <span key={i} className={`badge badge-${b.toLowerCase().replace(' ', '-')}`}>
                      <ShieldCheck size={10} /> {b}
                    </span>
                  ))}
                </div>
              </div>
              <p className="artist-type-city">{artist.type} • 📍 {artist.city}</p>
              <p className="artist-bio-text">"{artist.bio}"</p>
            </div>

            <div className="profile-cta-panel">
              {activeRole === 'venue' ? (
                <>
                  <button 
                    onClick={() => toggleFollowArtist(artist.id)} 
                    className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'} btn-full-width`}
                  >
                    {isFollowing ? 'Following Performer' : 'Follow Performer'}
                  </button>
                  {/* Recruiter quick booking form */}
                  <form onSubmit={handleInviteSubmit} className="quick-invite-form card-premium">
                    <h5>Recruit for Event</h5>
                    <input 
                      type="text" 
                      placeholder="Gig Title (e.g. Acoustic Night)" 
                      value={inviteGigTitle}
                      onChange={(e) => setInviteGigTitle(e.target.value)}
                      className="input-control text-xs" 
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="Budget (e.g. ₹15,000)" 
                      value={inviteBudget}
                      onChange={(e) => setInviteBudget(e.target.value)}
                      className="input-control text-xs" 
                      style={{ marginTop: '0.35rem' }}
                      required
                    />
                    <button type="submit" className="btn btn-accent btn-sm btn-full-width" style={{ marginTop: '0.5rem' }}>
                      Invite to Apply
                    </button>
                    {inviteSuccess && <span className="invite-success-alert">✉️ Invitation Sent!</span>}
                  </form>
                </>
              ) : (
                <button 
                  onClick={() => toggleFollowArtist(artist.id)} 
                  className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'} btn-full-width`}
                >
                  {isFollowing ? '✓ Following Performer' : 'Follow Performer'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Double Column Roster Grid */}
        <div className="profile-details-grid">
          
          {/* Left Column: Reputation Gauges & Portfolio Timeline */}
          <div className="profile-details-left-col">
            
            {/* Reputation Gauges */}
            <div className="section-card card-premium">
              <h3>Trust & Booking Integrity</h3>
              <p className="section-description">Verified statistics logged by venue managers across Pune and Mumbai.</p>
              
              <div className="gauges-grid">
                <div className="gauge-item">
                  <span className="gauge-value">{artist.trustScore}%</span>
                  <span className="gauge-name">Trust Score</span>
                </div>
                <div className="gauge-item">
                  <span className="gauge-value">{artist.completionRate}%</span>
                  <span className="gauge-name">Gig Completion</span>
                </div>
                <div className="gauge-item">
                  <span className="gauge-value">{artist.responseRate}%</span>
                  <span className="gauge-name">Response Rate</span>
                </div>
                <div className="gauge-item text-accent">
                  <span className="gauge-value">{artist.cancellationRate}%</span>
                  <span className="gauge-name">Cancellation Rate</span>
                </div>
              </div>

              <div className="additional-metrics-list">
                <div className="m-row">
                  <span>Completed Bookings on ArtistLink</span>
                  <strong>{artist.completedGigs} performances</strong>
                </div>
                <div className="m-row">
                  <span>Repeat Venue Placements</span>
                  <strong>{artist.repeatVenues} venues</strong>
                </div>
                <div className="m-row">
                  <span>Booking Acceptance Rate</span>
                  <strong>{artist.acceptanceRate}%</strong>
                </div>
                <div className="m-row">
                  <span>Profile Strength Metric</span>
                  <strong>{strength}% Complete</strong>
                </div>
              </div>
            </div>

            {/* Career Timeline */}
            <div className="section-card card-premium">
              <h3>Career Milestones Timeline</h3>
              <p className="section-description">A verified chronological ledger of the artist's professional timeline.</p>
              
              <div className="timeline">
                {artist.timeline.map((item, idx) => (
                  <div key={idx} className="timeline-item">
                    <span className="timeline-year">{item.year}</span>
                    <p className="timeline-desc"><strong>{item.title}</strong>: {item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Skills, Media Assets, Social Links */}
          <div className="profile-details-right-col">
            
            {/* Dedicated Skills Section */}
            <div className="section-card card-premium">
              <h3>Skills & Proficiencies</h3>
              <p className="section-description">Self-reported and peer-reviewed technical capabilities.</p>
              
              <div className="skills-meter-list">
                {artist.skills.map((skill, idx) => (
                  <div key={idx} className="skill-meter-row">
                    <div className="skill-meter-header">
                      <span>{skill.name}</span>
                      <span className="skill-percentage">{skill.proficiency}%</span>
                    </div>
                    <div className="progress-bar-container">
                      <div className="progress-bar-fill" style={{ width: `${skill.proficiency}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Embed widgets */}
            <div className="section-card card-premium">
              <h3>Professional Portfolio Links</h3>
              <div className="embed-widgets-container">
                {artist.instagram && (
                  <a href={artist.instagram} target="_blank" rel="noopener noreferrer" className="embed-link-card instagram">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    <span>Instagram Profile</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {artist.youtube && (
                  <a href={artist.youtube} target="_blank" rel="noopener noreferrer" className="embed-link-card youtube">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.56 49.56 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3v6z"/></svg>
                    <span>YouTube Portfolio</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {artist.spotify && (
                  <a href={artist.spotify} target="_blank" rel="noopener noreferrer" className="embed-link-card spotify">
                    <span className="spotify-icon-mock">🎧</span>
                    <span>Spotify Verified Artist</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>

            {/* Video reels */}
            <div className="section-card card-premium">
              <h3>Performance Video Reels</h3>
              <div className="video-reels-grid">
                {artist.portfolioVideos.length > 0 ? (
                  artist.portfolioVideos.map((vid, idx) => (
                    <video key={idx} controls className="video-thumbnail">
                      <source src={vid} type="video/mp4" />
                      Your browser does not support HTML video.
                    </video>
                  ))
                ) : (
                  <div className="empty-video-placeholder">
                    <span>No portfolio videos uploaded yet.</span>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>

      <style>{`
        .artist-profile-wrapper {
          padding-bottom: 5rem;
        }

        .profile-cover {
          height: 240px;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .cover-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(17, 24, 39, 0.1) 0%, rgba(17, 24, 39, 0.6) 100%);
        }

        .profile-container {
          margin-top: -80px;
          position: relative;
          z-index: 10;
        }

        .profile-intro-card {
          background-color: white;
          padding: 2.5rem;
          margin-bottom: 2rem;
        }

        .intro-main-row {
          display: grid;
          grid-template-columns: 140px 1fr 280px;
          gap: 2.5rem;
          align-items: flex-start;
        }

        .profile-large-avatar {
          width: 140px;
          height: 140px;
          border-radius: var(--radius-md);
          object-fit: cover;
          border: 4px solid white;
          box-shadow: var(--shadow-lg);
        }

        .name-badge-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .name-badge-row h2 {
          font-size: 2rem;
          font-weight: 800;
        }

        .stage-name-pill {
          background-color: var(--bg-color);
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
        }

        .badges-list {
          display: flex;
          gap: 0.35rem;
        }

        .artist-type-city {
          font-size: 1rem;
          font-weight: 600;
          color: var(--primary-color);
          margin-top: 0.25rem;
        }

        .artist-bio-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-top: 1rem;
          line-height: 1.6;
        }

        .profile-cta-panel {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .quick-invite-form {
          padding: 1rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          margin-top: 0.5rem;
        }

        .quick-invite-form h5 {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .invite-success-alert {
          display: block;
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--success-color);
          text-align: center;
          margin-top: 0.5rem;
        }

        /* Profile Details Double Columns */
        .profile-details-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2rem;
        }

        .section-card {
          margin-bottom: 1.5rem;
          padding: 2rem;
        }

        .section-card h3 {
          font-size: 1.25rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .section-description {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        /* Reputation Gauges */
        .gauges-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .gauge-item {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 1rem 0.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .gauge-value {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--success-color);
        }

        .gauge-item.text-accent .gauge-value {
          color: #DC2626;
        }

        .gauge-name {
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        .additional-metrics-list {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .m-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .m-row strong {
          color: var(--dark-color);
          font-weight: 700;
        }

        /* Skills Meters */
        .skills-meter-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .skill-meter-row {
          display: flex;
          flex-direction: column;
        }

        .skill-meter-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .skill-percentage {
          color: var(--primary-color);
        }

        /* Embed widget links */
        .embed-widgets-container {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .embed-link-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.875rem 1.25rem;
          border-radius: var(--radius-sm);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 700;
          transition: var(--transition-fast);
          border: 1px solid transparent;
        }

        .embed-link-card.instagram {
          background-color: #FFF5F7;
          color: #DB2777;
          border-color: #FCE7F3;
        }

        .embed-link-card.youtube {
          background-color: #FEF2F2;
          color: #DC2626;
          border-color: #FEE2E2;
        }

        .embed-link-card.spotify {
          background-color: #ECFDF5;
          color: #059669;
          border-color: #D1FAE5;
        }

        .embed-link-card:hover {
          transform: translateY(-1px);
          box-shadow: var(--shadow-sm);
        }

        /* Video reels */
        .video-reels-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .video-thumbnail {
          width: 100%;
          border-radius: var(--radius-sm);
          background-color: var(--dark-color);
          max-height: 200px;
        }

        .empty-video-placeholder {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 2rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        @media (max-width: 1024px) {
          .intro-main-row {
            grid-template-columns: 1fr;
            text-align: center;
            justify-items: center;
          }
          .name-badge-row {
            justify-content: center;
          }
          .profile-large-avatar {
            margin-top: -100px;
          }
          .profile-details-grid {
            grid-template-columns: 1fr;
          }
          .gauges-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
};
