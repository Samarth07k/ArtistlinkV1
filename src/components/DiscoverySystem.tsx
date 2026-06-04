import React, { useState } from 'react';
import { useApp, Artist } from '../context/AppContext';
import { Search, MapPin, SlidersHorizontal, Info, Heart, ArrowRight, ShieldCheck } from 'lucide-react';

export const DiscoverySystem: React.FC = () => {
  const { 
    artists, 
    activeRole, 
    toggleFollowArtist, 
    followedArtists,
    talentCollections,
    addToCollection,
    removeFromCollection,
    setActiveScreen
  } = useApp();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('Pune');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showMatchInfoFor, setShowMatchInfoFor] = useState<string | null>(null);
  const [selectedArtistForCollection, setSelectedArtistForCollection] = useState<string | null>(null);

  // Filtered Roster
  const filteredArtists = artists.filter(art => {
    const matchesSearch = art.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.stageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          art.genres.some(g => g.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCity = cityFilter === 'All' || art.city === cityFilter;
    const matchesType = typeFilter === 'All' || art.type === typeFilter;
    return matchesSearch && matchesCity && matchesType;
  });

  // Dynamic Match Score Mock Logic
  const getMatchScore = (art: Artist) => {
    if (art.city === cityFilter && art.genres.includes('Acoustic Pop')) return 98;
    if (art.city === cityFilter) return 92;
    if (art.genres.includes('Sufi')) return 88;
    return 84;
  };

  const handleSaveToCollection = (collName: string, artId: string) => {
    addToCollection(collName, artId);
    setSelectedArtistForCollection(null);
  };

  return (
    <div className="discovery-wrapper container">
      {/* Explorer Header */}
      <div className="explorer-header text-center animate-fade-in-up">
        <h1>Performer Discovery Roster</h1>
        <p className="subtitle">Discover verified profiles, reputation timelines, and matching integrity indicators.</p>
      </div>

      {/* Filter Control Board */}
      <div className="filter-control-board card-premium animate-fade-in-up">
        <div className="search-bar-wrapper">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search stage names, genres (e.g. Sufi, Retro, Tech House)..." 
            className="input-control search-input" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-actions-row">
          <div className="filter-select-group">
            <div className="f-select">
              <span className="f-label">Metro Hub</span>
              <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="input-control select-control">
                <option value="All">All Cities</option>
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
              </select>
            </div>

            <div className="f-select">
              <span className="f-label">Performer Type</span>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input-control select-control">
                <option value="All">All Types</option>
                <option value="Singer">Singer</option>
                <option value="DJ">DJ</option>
                <option value="Band">Band</option>
                <option value="Musician">Musician</option>
                <option value="Comedian">Comedian</option>
              </select>
            </div>
          </div>

          <div className="filter-meta-summary">
            <span>Showing {filteredArtists.length} available performers</span>
          </div>
        </div>
      </div>

      {/* Roster Renders */}
      <div className="roster-grid animate-fade-in-up">
        {filteredArtists.map((art) => {
          const score = getMatchScore(art);
          const isSaved = followedArtists.includes(art.id);
          
          return (
            <div key={art.id} className="roster-card card-premium">
              <div className="roster-card-top">
                <img src={art.avatar} alt={art.name} className="roster-avatar" />
                
                <div className="roster-meta">
                  <div className="roster-name-row">
                    <h4>{art.stageName}</h4>
                    {art.badges.includes('Verified Artist') && (
                      <span className="micro-badge-verified" title="Verified Roster Credentials">✓</span>
                    )}
                  </div>
                  <p className="roster-tagline">{art.type} • {art.city}</p>
                  
                  {/* Match Score Gauge */}
                  <div className="match-score-row">
                    <span className="match-score-pill">{score}% Match</span>
                    <button 
                      className="btn-info-micro" 
                      onClick={() => setShowMatchInfoFor(showMatchInfoFor === art.id ? null : art.id)}
                    >
                      <Info size={12} />
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => toggleFollowArtist(art.id)} 
                  className={`btn-save-heart ${isSaved ? 'active' : ''}`}
                >
                  <Heart size={16} fill={isSaved ? 'var(--primary-color)' : 'none'} />
                </button>
              </div>

              {/* Match scoring explanations dropdown */}
              {showMatchInfoFor === art.id && (
                <div className="match-explanation-box card-premium">
                  <h5>Match Parameters Breakdown:</h5>
                  <ul>
                    <li>🎯 <strong>Genre:</strong> {art.genres.includes('Acoustic Pop') || art.genres.includes('Sufi') ? '100% Match' : '85% Match'}</li>
                    <li>📍 <strong>Location:</strong> {art.city === cityFilter ? 'Local Resident (100%)' : 'Outstation Performer (70%)'}</li>
                    <li>📅 <strong>Calendar availability:</strong> Weekend resident match</li>
                    <li>💰 <strong>Corporate budget range:</strong> In alignment</li>
                  </ul>
                </div>
              )}

              <p className="roster-bio">"{art.bio.substring(0, 100)}..."</p>

              <div className="roster-genres-tags">
                {art.genres.map((g, idx) => (
                  <span key={idx} className="genre-tag">{g}</span>
                ))}
              </div>

              {/* Roster Footer Integrity Metrics */}
              <div className="roster-integrity-panel">
                <div className="integrity-metric">
                  <span>Trust Score</span>
                  <strong>{art.trustScore}%</strong>
                </div>
                <div className="integrity-metric">
                  <span>Completed Gigs</span>
                  <strong>{art.completedGigs}</strong>
                </div>
                <div className="integrity-metric">
                  <span>Rating</span>
                  <strong>⭐ {art.averageRating}</strong>
                </div>
              </div>

              <div className="roster-actions">
                <button 
                  onClick={() => setSelectedArtistForCollection(selectedArtistForCollection === art.id ? null : art.id)} 
                  className="btn btn-secondary btn-sm"
                >
                  Save to Collection
                </button>
                <button 
                  onClick={() => {
                    // Navigate to profile details using state hooks
                    setActiveScreen(`artist-profile-${art.id}`);
                  }} 
                  className="btn btn-primary btn-sm"
                >
                  Inspect Resume <ArrowRight size={14} />
                </button>
              </div>

              {/* Save to collections popup */}
              {selectedArtistForCollection === art.id && (
                <div className="collection-popup card-premium">
                  <h5>Save to Collections</h5>
                  <div className="coll-buttons">
                    {Object.keys(talentCollections).map(collName => (
                      <button 
                        key={collName} 
                        onClick={() => handleSaveToCollection(collName, art.id)}
                        className="btn-coll-select"
                      >
                        📂 {collName}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        .discovery-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .explorer-header {
          margin-bottom: 2.5rem;
        }

        .explorer-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
        }

        .explorer-header .subtitle {
          color: var(--text-secondary);
        }

        /* Filter bar */
        .filter-control-board {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          padding: 1.5rem;
          margin-bottom: 2.5rem;
          background-color: white;
        }

        .search-bar-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
        }

        .search-input {
          padding-left: 2.75rem;
        }

        .filter-actions-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .filter-select-group {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .f-select {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .f-label {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .select-control {
          padding: 0.5rem 2rem 0.5rem 1rem;
          font-size: 0.85rem;
          min-width: 160px;
        }

        .filter-meta-summary {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        /* Roster grid */
        .roster-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .roster-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 380px;
          position: relative;
        }

        .roster-card-top {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .roster-avatar {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-sm);
          object-fit: cover;
          border: 2px solid var(--border-color);
        }

        .roster-meta {
          flex-grow: 1;
        }

        .roster-name-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .roster-name-row h4 {
          font-size: 1.15rem;
          font-weight: 800;
        }

        .micro-badge-verified {
          background-color: var(--success-light);
          color: var(--success-color);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          font-weight: 900;
        }

        .roster-tagline {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .match-score-row {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          margin-top: 0.25rem;
        }

        .btn-info-micro {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
        }

        .btn-info-micro:hover {
          color: var(--primary-color);
        }

        .btn-save-heart {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          width: 34px;
          height: 34px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-muted);
          transition: var(--transition-fast);
        }

        .btn-save-heart.active, .btn-save-heart:hover {
          color: var(--primary-color);
          background-color: var(--primary-light);
          border-color: rgba(255, 107, 53, 0.2);
        }

        .match-explanation-box {
          margin-top: 1rem;
          background-color: var(--primary-light);
          border: 1px solid rgba(255, 107, 53, 0.15);
          padding: 1rem;
        }

        .match-explanation-box h5 {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 0.5rem;
        }

        .match-explanation-box ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .match-explanation-box li {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .roster-bio {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin: 1rem 0;
          line-height: 1.5;
        }

        .roster-genres-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-bottom: 1.25rem;
        }

        .genre-tag {
          font-size: 0.7rem;
          background-color: var(--bg-color);
          color: var(--text-primary);
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          border: 1px solid var(--border-color);
        }

        .roster-integrity-panel {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 0.75rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .integrity-metric {
          display: flex;
          flex-direction: column;
        }

        .integrity-metric span {
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
        }

        .integrity-metric strong {
          font-size: 0.85rem;
          color: var(--dark-color);
        }

        .roster-actions {
          display: flex;
          gap: 1rem;
        }

        .roster-actions button {
          flex-grow: 1;
        }

        /* Collections popup styles */
        .collection-popup {
          position: absolute;
          bottom: 10px;
          left: 10px;
          right: 10px;
          background-color: white;
          border: 1px solid var(--border-dark);
          box-shadow: var(--shadow-lg);
          padding: 1rem;
          z-index: 100;
        }

        .collection-popup h5 {
          font-size: 0.8rem;
          margin-bottom: 0.5rem;
        }

        .coll-buttons {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .btn-coll-select {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          padding: 0.35rem;
          border-radius: var(--radius-sm);
          text-align: left;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-coll-select:hover {
          background-color: var(--primary-light);
          color: var(--primary-color);
          border-color: var(--primary-color);
        }

        @media (max-width: 900px) {
          .roster-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
