import React, { useState } from 'react';
import { useApp, CollaborationRequest } from '../context/AppContext';
import { Users, Plus, Send, ShieldCheck, Check, Sparkles, Filter, ArrowRight } from 'lucide-react';

export const CollaborationHub: React.FC = () => {
  const { 
    collabRequests, 
    sendCollabRequest, 
    applyForCollab, 
    currentUserId, 
    artists, 
    activeRole 
  } = useApp();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [lookingFor, setLookingFor] = useState<'Guitarist' | 'Drummer' | 'Keyboard Player' | 'Singer' | 'DJ' | 'Bassist'>('Guitarist');
  const [collabDesc, setCollabDesc] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [applyText, setApplyText] = useState<{ [collabId: string]: string }>({});
  const [activeTab, setActiveTab] = useState<'feed' | 'my-posts'>('feed');
  const [collabFilter, setCollabFilter] = useState<'All' | 'Guitarist' | 'Singer' | 'DJ' | 'Band'>('All');

  const currentArtist = artists.find(a => a.id === currentUserId);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabDesc.trim()) return;

    const skills = skillsText.split(',').map(s => s.trim()).filter(s => s.length > 0);
    sendCollabRequest({
      lookingFor,
      description: collabDesc,
      skillsRequired: skills.length > 0 ? skills : ['Live Performance', 'Improv']
    });

    setCollabDesc('');
    setSkillsText('');
    setShowCreateModal(false);
  };

  const handleApply = (requestId: string) => {
    const text = applyText[requestId] || '';
    if (!text.trim()) return;
    applyForCollab(requestId, text);
    setApplyText(prev => ({ ...prev, [requestId]: '' }));
    alert('✓ Collaboration request sent! Chat thread automatically initialized.');
  };

  const filteredRequests = collabRequests.filter(req => {
    if (activeTab === 'my-posts' && req.authorId !== currentUserId) return false;
    if (collabFilter === 'All') return true;
    return req.lookingFor === collabFilter || req.authorType === collabFilter;
  });

  return (
    <div className="collab-wrapper container">
      {/* Header section */}
      <div className="collab-header animate-fade-in-up">
        <div className="title-group">
          <h1>Performer Collaboration Hub</h1>
          <p>Connect with local instrumentalists, discover band opportunities, and recruit session musicians.</p>
        </div>
        {activeRole === 'artist' && (
          <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">
            Post Collaboration Call <Plus size={16} />
          </button>
        )}
      </div>

      {/* Tabs and Filters */}
      <div className="collab-tabs-row animate-fade-in-up">
        <div className="tabs-buttons">
          <button 
            onClick={() => setActiveTab('feed')} 
            className={`tab-btn ${activeTab === 'feed' ? 'active' : ''}`}
          >
            Explore Calls
          </button>
          {activeRole === 'artist' && (
            <button 
              onClick={() => setActiveTab('my-posts')} 
              className={`tab-btn ${activeTab === 'my-posts' ? 'active' : ''}`}
            >
              My Listings
            </button>
          )}
        </div>

        <div className="filter-dropdown-wrapper">
          <Filter size={14} />
          <select 
            value={collabFilter} 
            onChange={(e) => setCollabFilter(e.target.value as any)} 
            className="input-control select-xs"
          >
            <option value="All">All Categories</option>
            <option value="Guitarist">Guitarists</option>
            <option value="Singer">Singers</option>
            <option value="DJ">DJs</option>
          </select>
        </div>
      </div>

      {/* Main Roster Grid */}
      <div className="collab-grid animate-fade-in-up">
        <div className="collab-list-panel">
          {filteredRequests.map((req) => {
            const hasApplied = req.applicants.some(app => app.id === currentUserId);
            
            // Check skill match percentage (mock calculator)
            const matchedSkills = currentArtist 
              ? req.skillsRequired.filter(s => currentArtist.skills.some(as => as.name.toLowerCase().includes(s.toLowerCase()))) 
              : [];
            const skillMatchPercentage = req.skillsRequired.length > 0 
              ? Math.round((matchedSkills.length / req.skillsRequired.length) * 100) 
              : 80;

            return (
              <article key={req.id} className="collab-card card-premium">
                <div className="collab-card-top">
                  <div className="author-info">
                    <img src={req.authorAvatar} alt={req.authorName} className="collab-avatar" />
                    <div className="author-details">
                      <h4>{req.authorStageName}</h4>
                      <p>{req.authorType} • {req.city} Hub</p>
                    </div>
                  </div>
                  <span className="looking-for-tag">🔍 Seeking: {req.lookingFor}</span>
                </div>

                <p className="collab-description-text">"{req.description}"</p>

                <div className="skills-checklist">
                  <strong>Required Skills & Alignment:</strong>
                  <div className="skills-tags-row">
                    {req.skillsRequired.map((s, idx) => (
                      <span key={idx} className={`skill-pill-tag ${matchedSkills.includes(s) ? 'matched' : ''}`}>
                        {matchedSkills.includes(s) ? '✓ ' : ''}{s}
                      </span>
                    ))}
                  </div>
                  {activeRole === 'artist' && (
                    <div className="skill-alignment-meter">
                      <span>Performer Skill Alignment:</span>
                      <strong className={skillMatchPercentage > 50 ? 'text-success' : 'text-accent'}>{skillMatchPercentage}% Match</strong>
                    </div>
                  )}
                </div>

                {/* Applicants counter or expander */}
                {req.authorId === currentUserId ? (
                  <div className="applicants-list-card">
                    <h5>Applications Received ({req.applicants.length})</h5>
                    {req.applicants.map((app, idx) => (
                      <div key={idx} className="applicant-item card-premium">
                        <div className="app-header">
                          <strong>{app.name} ({app.instrument})</strong>
                          <span className="match-score-pill text-xs">{app.matchPercentage}% Match</span>
                        </div>
                        <p className="app-msg">"{app.message}"</p>
                      </div>
                    ))}
                    {req.applicants.length === 0 && (
                      <span className="no-app-hint">Waiting for performer applications...</span>
                    )}
                  </div>
                ) : (
                  <div className="apply-section">
                    {hasApplied ? (
                      <div className="applied-pill">✓ You have applied for this collaboration. Open chat to view details.</div>
                    ) : (
                      <div className="apply-action-form">
                        <input 
                          type="text" 
                          placeholder="Introduce your skills (e.g. Hey, I play lead acoustic pop...)" 
                          className="input-control apply-input" 
                          value={applyText[req.id] || ''}
                          onChange={(e) => {
                            const text = e.target.value;
                            setApplyText(prev => ({ ...prev, [req.id]: text }));
                          }}
                        />
                        <button 
                          onClick={() => handleApply(req.id)}
                          className="btn btn-primary btn-sm"
                          disabled={!applyText[req.id]?.trim() || activeRole !== 'artist'}
                        >
                          Apply <ArrowRight size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
          {filteredRequests.length === 0 && (
            <div className="empty-collab-placeholder card-premium text-center">
              <Users size={48} className="empty-icon" />
              <h4>No active collaboration calls found</h4>
              <p>Be the first to publish a looking-for listing to the Pune/Mumbai live ecosystem.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Modal overlay */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal-content card-premium">
            <div className="modal-header">
              <h3>Publish Collaboration Listing</h3>
              <button onClick={() => setShowCreateModal(false)} className="btn-close">×</button>
            </div>

            <form onSubmit={handleCreateSubmit}>
              <div className="form-group">
                <label className="form-label">Performer Type Needed</label>
                <select 
                  value={lookingFor} 
                  onChange={(e) => setLookingFor(e.target.value as any)} 
                  className="input-control"
                >
                  <option value="Guitarist">Guitarist</option>
                  <option value="Drummer">Drummer</option>
                  <option value="Keyboard Player">Keyboard Player</option>
                  <option value="Singer">Singer</option>
                  <option value="DJ">DJ</option>
                  <option value="Bassist">Bassist</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Describe Project & Gig Schedule</label>
                <textarea 
                  value={collabDesc} 
                  onChange={(e) => setCollabDesc(e.target.value)} 
                  className="input-control" 
                  rows={4} 
                  placeholder="Need a guitarist who can play ambient lead delay chords for Bollywood Retro covers. Gigs are locked on Fridays at High Spirits, Pune." 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Required Skills (Comma separated)</label>
                <input 
                  type="text" 
                  value={skillsText} 
                  onChange={(e) => setSkillsText(e.target.value)} 
                  className="input-control" 
                  placeholder="Acoustic Guitar, Ambient Delay, Improv, Backing Vocals"
                />
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Publish Listing</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .collab-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .collab-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .collab-header h1 {
          font-size: 2.25rem;
          font-weight: 800;
        }

        .collab-header p {
          color: var(--text-secondary);
        }

        .collab-tabs-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }

        .tabs-buttons {
          display: flex;
          gap: 1rem;
        }

        .tab-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 1rem;
          font-weight: 700;
          padding: 0.5rem 0;
          cursor: pointer;
          position: relative;
        }

        .tab-btn.active {
          color: var(--primary-color);
        }

        .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -0.85rem;
          left: 0;
          right: 0;
          height: 2px;
          background-color: var(--primary-color);
        }

        .filter-dropdown-wrapper {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
        }

        .select-xs {
          font-size: 0.8rem;
          padding: 0.35rem 1.5rem 0.35rem 0.75rem;
        }

        /* Collab posts */
        .collab-list-panel {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .collab-card {
          padding: 2rem;
        }

        .collab-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .author-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .collab-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--border-color);
        }

        .author-details h4 {
          font-size: 1.1rem;
          font-weight: 800;
        }

        .author-details p {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .looking-for-tag {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 800;
          color: var(--primary-color);
          background-color: var(--primary-light);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 107, 53, 0.15);
        }

        .collab-description-text {
          font-size: 1rem;
          color: var(--text-primary);
          margin: 1.5rem 0;
          line-height: 1.6;
          white-space: pre-line;
        }

        .skills-checklist {
          background-color: var(--bg-color);
          padding: 1.25rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          border: 1px solid var(--border-color);
        }

        .skills-checklist strong {
          display: block;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .skills-tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skill-pill-tag {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          background-color: white;
          border: 1px solid var(--border-dark);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
        }

        .skill-pill-tag.matched {
          background-color: var(--success-light);
          color: var(--success-color);
          border-color: rgba(16, 185, 129, 0.2);
        }

        .skill-alignment-meter {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          margin-top: 1rem;
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
          font-weight: 600;
        }

        .text-success { color: var(--success-color); }
        .text-accent { color: var(--primary-color); }

        .apply-section {
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
        }

        .applied-pill {
          background-color: var(--success-light);
          color: var(--success-color);
          font-size: 0.85rem;
          font-weight: 700;
          padding: 0.75rem;
          border-radius: var(--radius-sm);
          text-align: center;
        }

        .apply-action-form {
          display: flex;
          gap: 0.75rem;
        }

        .apply-input {
          font-size: 0.85rem;
        }

        /* Applicants section for self posts */
        .applicants-list-card {
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
          margin-top: 1.5rem;
        }

        .applicants-list-card h5 {
          font-size: 0.9rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .applicant-item {
          padding: 1rem;
          margin-bottom: 0.75rem;
          background-color: var(--bg-color);
        }

        .app-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
        }

        .app-msg {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-top: 0.35rem;
          font-style: italic;
        }

        .no-app-hint {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .empty-collab-placeholder {
          padding: 4rem;
        }

        .empty-icon {
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        /* Modal styling */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(17, 24, 39, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          backdrop-filter: blur(4px);
        }

        .modal-content {
          background-color: white;
          width: 100%;
          max-width: 540px;
          padding: 2.5rem;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .btn-close {
          background: transparent;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
          margin-top: 1.5rem;
        }
      `}</style>
    </div>
  );
};
