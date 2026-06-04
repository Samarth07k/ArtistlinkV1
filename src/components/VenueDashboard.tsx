import React from 'react';
import { useApp, PipelineCard } from '../context/AppContext';
import { ChevronRight, ChevronLeft, MapPin, Search, Calendar, Star, TrendingUp, DollarSign, Award, ThumbsUp, ArrowRight } from 'lucide-react';

export const VenueDashboard: React.FC = () => {
  const { 
    venues, 
    currentUserId, 
    pipelineCards, 
    movePipelineCard, 
    calculateVenueQualityScore,
    artists,
    setActiveScreen
  } = useApp();

  const activeVenue = venues.find(v => v.id === currentUserId) || venues[0];

  const qualityScore = calculateVenueQualityScore(activeVenue);

  const getCardsByStage = (stage: PipelineCard['stage']) => {
    return pipelineCards.filter(card => card.stage === stage);
  };

  const stages: PipelineCard['stage'][] = ['Interested', 'Invited', 'Applied', 'Shortlisted', 'Booked'];

  const advanceCard = (cardId: string, currentStage: PipelineCard['stage']) => {
    const currentIndex = stages.indexOf(currentStage);
    if (currentIndex < stages.length - 1) {
      movePipelineCard(cardId, stages[currentIndex + 1]);
    }
  };

  const regressCard = (cardId: string, currentStage: PipelineCard['stage']) => {
    const currentIndex = stages.indexOf(currentStage);
    if (currentIndex > 0) {
      movePipelineCard(cardId, stages[currentIndex - 1]);
    }
  };

  return (
    <div className="venue-dashboard-wrapper container">
      {/* Top Banner and Quality Score */}
      <div className="dashboard-top-banner card-premium">
        <div className="banner-details">
          <span className="welcome-host">HOST PORTAL</span>
          <h2>{activeVenue.name} Dashboard</h2>
          <p className="address-line">📍 {activeVenue.address}, {activeVenue.city} • Capacity: {activeVenue.capacity} guests</p>
        </div>

        <div className="quality-score-gauge">
          <div className="gauge-circle">
            <span className="gauge-number">{qualityScore}</span>
            <span className="gauge-label">Quality Score</span>
          </div>
          <div className="gauge-info">
            <span className="gauge-status">💫 Elite Partner</span>
            <p>Based on response time, ratings, and repeat artist rate.</p>
          </div>
        </div>
      </div>

      {/* Roster & Booking Metrics Row */}
      <div className="metrics-grid-four">
        <div className="metric-box card-premium">
          <span className="metric-label">Active Bookings</span>
          <div className="metric-value-row">
            <h3>{getCardsByStage('Booked').length}</h3>
            <span className="metric-change positive">Upcoming</span>
          </div>
        </div>

        <div className="metric-box card-premium">
          <span className="metric-label">Pipeline Applications</span>
          <div className="metric-value-row">
            <h3>{getCardsByStage('Applied').length}</h3>
            <span className="metric-change text-accent">Review Needed</span>
          </div>
        </div>

        <div className="metric-box card-premium">
          <span className="metric-label">Repeat Artist Rate</span>
          <div className="metric-value-row">
            <h3>{activeVenue.repeatArtistRate}%</h3>
            <span className="metric-change positive">High Trust</span>
          </div>
        </div>

        <div className="metric-box card-premium">
          <span className="metric-label">Monthly Live Budget</span>
          <div className="metric-value-row">
            <h3>₹75,000</h3>
            <span className="metric-change text-muted">Estimated Spend</span>
          </div>
        </div>
      </div>

      {/* Recruiter-Style Talent Pipeline (Kanban Board) */}
      <section className="kanban-pipeline-section">
        <div className="section-header-pipeline">
          <div className="pipeline-title-group">
            <h3>Talent Recruitment Pipeline</h3>
            <p>Drag, drop, or advance artist resume cards through your booking funnel.</p>
          </div>
          <button onClick={() => setActiveScreen('discovery')} className="btn btn-primary btn-sm">
            Discover Performer Directory <Search size={14} />
          </button>
        </div>

        <div className="kanban-board">
          {stages.map((stage) => {
            const cards = getCardsByStage(stage);
            return (
              <div key={stage} className="kanban-column">
                <div className="kanban-header">
                  <span>{stage}</span>
                  <span className="kanban-count">{cards.length}</span>
                </div>

                <div className="kanban-cards-wrapper">
                  {cards.map((card) => (
                    <div key={card.id} className="kanban-card">
                      <div className="k-card-header">
                        <img src={card.artistAvatar} alt={card.artistName} className="k-avatar" />
                        <div className="k-info">
                          <h5>{card.artistName}</h5>
                          <span>{card.artistType}</span>
                        </div>
                      </div>

                      <p className="k-gig-title">🎯 {card.gigTitle}</p>

                      <div className="k-card-footer">
                        <span className="k-budget">{card.budget}</span>
                        <span className="match-score-pill text-xs">{card.matchScore}% Match</span>
                      </div>

                      {/* Card movements controls */}
                      <div className="k-card-actions">
                        <button 
                          onClick={() => regressCard(card.id, card.stage)} 
                          disabled={stage === 'Interested'} 
                          className="btn-k-action"
                          title="Move Back"
                        >
                          <ChevronLeft size={14} />
                        </button>
                        <span className="card-stage-micro">{stage}</span>
                        <button 
                          onClick={() => advanceCard(card.id, card.stage)} 
                          disabled={stage === 'Booked'} 
                          className="btn-k-action"
                          title="Advance"
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {cards.length === 0 && (
                    <div className="empty-column-placeholder">
                      <span>No Artists</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Discovery & Collections Widgets */}
      <div className="venue-widgets-grid">
        {/* Recommended Talent */}
        <div className="widget-card card-premium">
          <div className="widget-header">
            <Award size={18} color="var(--primary-color)" />
            <h4>Recommended Artists Available This Weekend</h4>
          </div>
          <div className="widget-artist-list">
            {artists.slice(0, 3).map((art) => (
              <div key={art.id} className="widget-artist-item">
                <img src={art.avatar} alt={art.name} className="w-avatar" />
                <div className="w-details">
                  <h5>{art.stageName}</h5>
                  <p>{art.type} • {art.city} • Verified</p>
                  <span>⭐ {art.averageRating} Rating (Trust Score: {art.trustScore}%)</span>
                </div>
                <button 
                  onClick={() => {
                    setActiveScreen('messages');
                  }} 
                  className="btn btn-secondary btn-sm"
                >
                  Invite
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Talent Collections */}
        <div className="widget-card card-premium">
          <div className="widget-header">
            <ThumbsUp size={18} color="var(--success-color)" />
            <h4>My Talent Collections</h4>
          </div>
          <div className="collections-list">
            <div className="collection-item">
              <div className="coll-info">
                <h5>Weekend DJs</h5>
                <span>1 Performer Saved</span>
              </div>
              <button onClick={() => setActiveScreen('discovery')} className="btn btn-text-link">Manage <ArrowRight size={14} /></button>
            </div>
            <div className="collection-item">
              <div className="coll-info">
                <h5>Acoustic Artists</h5>
                <span>2 Performers Saved</span>
              </div>
              <button onClick={() => setActiveScreen('discovery')} className="btn btn-text-link">Manage <ArrowRight size={14} /></button>
            </div>
            <div className="collection-item">
              <div className="coll-info">
                <h5>Premium Talent</h5>
                <span>3 Performers Saved</span>
              </div>
              <button onClick={() => setActiveScreen('discovery')} className="btn btn-text-link">Manage <ArrowRight size={14} /></button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .venue-dashboard-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        /* Top banner with Quality Score */
        .dashboard-top-banner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          padding: 2.5rem;
          margin-bottom: 2rem;
        }

        .welcome-host {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary-color);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .address-line {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        .quality-score-gauge {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background-color: var(--bg-color);
          padding: 1rem 1.5rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .gauge-circle {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          border: 5px solid var(--success-color);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background-color: white;
        }

        .gauge-number {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--dark-color);
          line-height: 1;
        }

        .gauge-label {
          font-size: 0.5rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
        }

        .gauge-info {
          display: flex;
          flex-direction: column;
        }

        .gauge-status {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--success-color);
        }

        .gauge-info p {
          font-size: 0.7rem;
          color: var(--text-secondary);
          max-width: 180px;
        }

        /* Metrics grid */
        .metrics-grid-four {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .metric-box {
          padding: 1.5rem;
        }

        .metric-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .metric-value-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-top: 0.5rem;
        }

        .metric-value-row h3 {
          font-size: 2rem;
          font-weight: 800;
        }

        .metric-change {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
        }

        .metric-change.positive {
          background-color: var(--success-light);
          color: var(--success-color);
        }

        .metric-change.text-accent {
          background-color: var(--accent-light);
          color: #B57F00;
        }

        /* Kanban board */
        .kanban-pipeline-section {
          margin-bottom: 3rem;
        }

        .section-header-pipeline {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .pipeline-title-group h3 {
          font-size: 1.5rem;
          font-weight: 800;
        }

        .pipeline-title-group p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .empty-column-placeholder {
          display: flex;
          justify-content: center;
          align-items: center;
          border: 2px dashed var(--border-dark);
          border-radius: var(--radius-sm);
          height: 100px;
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 600;
        }

        .k-card-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .k-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid var(--border-dark);
        }

        .k-info h5 {
          font-size: 0.85rem;
          font-weight: 700;
        }

        .k-info span {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        .k-gig-title {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .k-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
          margin-top: 0.5rem;
        }

        .k-budget {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--dark-color);
        }

        .k-card-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: var(--bg-color);
          border-radius: var(--radius-sm);
          margin-top: 0.75rem;
          padding: 0.15rem;
        }

        .btn-k-action {
          background: white;
          border: 1px solid var(--border-dark);
          cursor: pointer;
          border-radius: var(--radius-sm);
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
        }

        .btn-k-action:hover:not(:disabled) {
          background-color: var(--primary-light);
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        .btn-k-action:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .card-stage-micro {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        /* Widgets grid */
        .venue-widgets-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
        }

        .widget-card {
          padding: 2rem;
        }

        .widget-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .widget-header h4 {
          font-size: 0.95rem;
          font-weight: 800;
        }

        .widget-artist-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .widget-artist-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
        }

        .w-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid white;
          box-shadow: var(--shadow-sm);
        }

        .w-details {
          flex-grow: 1;
        }

        .w-details h5 {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .w-details p {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .w-details span {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--primary-color);
        }

        .collections-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .collection-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1rem;
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
        }

        .coll-info h5 {
          font-size: 0.85rem;
          font-weight: 700;
        }

        .coll-info span {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .metrics-grid-four, .venue-widgets-grid {
            grid-template-columns: 1fr;
          }
          .dashboard-top-banner {
            flex-direction: column;
            gap: 1.5rem;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};
