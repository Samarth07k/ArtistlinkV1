import React, { useState } from 'react';
import { useApp, ActivityFeedItem } from '../context/AppContext';
import { Heart, MessageCircle, Eye, Share2, Send, ShieldCheck, Award, Star, Compass, Calendar, Building, Sparkles } from 'lucide-react';

export const PlatformHomeFeed: React.FC = () => {
  const { 
    activeRole, 
    currentUserId, 
    artists, 
    venues, 
    gigs, 
    activityFeed, 
    postActivity, 
    likePost, 
    commentPost,
    calculatePortfolioStrength,
    setActiveScreen
  } = useApp();

  const [postContent, setPostContent] = useState('');
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});

  const activeArtist = artists.find(a => a.id === currentUserId);
  const activeVenue = venues.find(v => v.id === currentUserId);

  const getWelcomeName = () => {
    if (activeRole === 'artist' && activeArtist) return activeArtist.stageName;
    if (activeRole === 'venue' && activeVenue) return activeVenue.name;
    return 'Guest Performer';
  };

  const strength = activeArtist ? calculatePortfolioStrength(activeArtist) : 45;

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;
    postActivity(postContent);
    setPostContent('');
  };

  const handleCommentSubmit = (postId: string) => {
    const text = commentInputs[postId] || '';
    if (!text.trim()) return;
    commentPost(postId, text);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="home-feed-wrapper container">
      {/* Three Column Layout */}
      <div className="feed-grid">
        
        {/* Left Column: Profile Card & Overview */}
        <aside className="feed-left-col">
          <div className="profile-banner-card card-premium">
            <div className="banner-bg"></div>
            <div className="profile-info-section">
              <img 
                src={activeRole === 'artist' && activeArtist ? activeArtist.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop'} 
                alt="Avatar" 
                className="profile-avatar"
              />
              <h3 className="profile-name">Good Evening, {getWelcomeName()}</h3>
              <p className="profile-subtitle">
                {activeRole === 'artist' && activeArtist ? `${activeArtist.type} • ${activeArtist.city}` : 'Live Performer Visitor'}
              </p>

              {activeRole === 'artist' && activeArtist && (
                <div className="portfolio-strength-widget">
                  <div className="strength-top">
                    <span>Portfolio Strength</span>
                    <span className="strength-percentage">{strength}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill" style={{ width: `${strength}%` }}></div>
                  </div>
                  <p className="strength-caption">Complete your Spotify links to hit 100%.</p>
                </div>
              )}
            </div>

            {/* Quick Metrics */}
            <div className="profile-quick-stats">
              <div className="stat-row">
                <span>Trust Score</span>
                <strong>{activeRole === 'artist' && activeArtist ? activeArtist.trustScore : 80}</strong>
              </div>
              <div className="stat-row">
                <span>Profile Views</span>
                <strong>{activeRole === 'artist' && activeArtist ? activeArtist.views : 120}</strong>
              </div>
              {activeRole === 'artist' && activeArtist && (
                <>
                  <div className="stat-row">
                    <span>Completed Gigs</span>
                    <strong>{activeArtist.completedGigs}</strong>
                  </div>
                  <div className="stat-row">
                    <span>Active Bookings</span>
                    <strong>{activeArtist.repeatVenues}</strong>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="shortcuts-card card-premium">
            <h4>My Reputation Badges</h4>
            <div className="badges-list-preview">
              {activeRole === 'artist' && activeArtist ? (
                activeArtist.badges.map((b, i) => (
                  <span key={i} className={`badge badge-${b.toLowerCase().replace(' ', '-')}`}>
                    <ShieldCheck size={10} /> {b}
                  </span>
                ))
              ) : (
                <span className="badge badge-new"><ShieldCheck size={10} /> Candidate</span>
              )}
            </div>
          </div>
        </aside>

        {/* Center Column: Post box and feeds */}
        <main className="feed-center-col">
          {/* Post Update Box */}
          <div className="post-creator card-premium">
            <form onSubmit={handlePostSubmit}>
              <textarea 
                className="input-control post-textarea" 
                rows={2} 
                placeholder="Share a performance clip, announce an upcoming gig, or talk about a milestone..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
              />
              <div className="post-creator-footer">
                <span className="post-hint">Posting as public reputation update</span>
                <button type="submit" className="btn btn-primary btn-sm" disabled={!postContent.trim()}>
                  Post Update <Send size={14} />
                </button>
              </div>
            </form>
          </div>

          {/* Activity Feed */}
          <div className="activity-feed-stream">
            {activityFeed.map((post) => (
              <article key={post.id} className="feed-post card-premium animate-fade-in-up">
                <div className="feed-header">
                  <img src={post.authorAvatar} alt={post.authorName} className="feed-avatar" />
                  <div className="feed-meta">
                    <div className="author-row">
                      <h4>{post.authorName}</h4>
                      <span className={`badge ${post.authorType === 'artist' ? 'badge-verified' : 'badge-top'}`}>
                        {post.authorType === 'artist' ? 'Artist' : 'Venue'}
                      </span>
                    </div>
                    <p>{post.time} • {post.city}</p>
                  </div>
                </div>

                <div className="feed-action-phrase">
                  <Sparkles size={12} className="phrase-icon" /> {post.action}
                </div>

                <p className="feed-content">{post.content}</p>

                {post.image && (
                  <img src={post.image} alt="Post Attachment" className="feed-image" />
                )}

                <div className="feed-stats">
                  <span>{post.likes} Likes • {post.comments.length} Comments</span>
                  <span>{post.views} Views</span>
                </div>

                <div className="feed-actions">
                  <button 
                    onClick={() => likePost(post.id)} 
                    className={`feed-btn ${post.likedByMe ? 'liked' : ''}`}
                  >
                    <Heart size={16} fill={post.likedByMe ? 'var(--primary-color)' : 'none'} />
                    Like
                  </button>
                  <button className="feed-btn" onClick={() => {
                    const el = document.getElementById(`comment-input-${post.id}`);
                    el?.focus();
                  }}>
                    <MessageCircle size={16} />
                    Comment
                  </button>
                  <button className="feed-btn">
                    <Share2 size={16} />
                    Share
                  </button>
                </div>

                {/* Comments Section */}
                <div className="feed-comments-section">
                  {post.comments.length > 0 && (
                    <div className="comments-list">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="comment-item">
                          <span className="comment-author">{comment.authorName}</span>
                          <p className="comment-text">{comment.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="comment-box">
                    <input 
                      id={`comment-input-${post.id}`}
                      type="text" 
                      placeholder="Add a comment..." 
                      className="input-control comment-input" 
                      value={commentInputs[post.id] || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCommentInputs(prev => ({ ...prev, [post.id]: val }));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCommentSubmit(post.id);
                      }}
                    />
                    <button 
                      onClick={() => handleCommentSubmit(post.id)} 
                      className="btn-comment-submit"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>

        {/* Right Column: Recommendations & Events */}
        <aside className="feed-right-col">
          {/* Recommended Gigs */}
          <div className="sidebar-card card-premium">
            <div className="sidebar-card-header">
              <Compass size={16} />
              <h4>Recommended Gigs</h4>
            </div>
            <div className="recommended-list">
              {gigs.map((g) => (
                <div key={g.id} className="rec-item">
                  <div className="rec-item-title">
                    <h5>{g.title}</h5>
                    <span className="match-score-pill text-xs">95% Match</span>
                  </div>
                  <p className="rec-venue">🏨 {g.venueName}</p>
                  <div className="rec-meta">
                    <span>💰 {g.budget}</span>
                    <span>📍 {g.city}</span>
                  </div>
                  <button 
                    onClick={() => setActiveScreen('messages')} 
                    className="btn btn-secondary btn-sm btn-full-width" 
                    style={{ marginTop: '0.5rem' }}
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Artists */}
          <div className="sidebar-card card-premium">
            <div className="sidebar-card-header">
              <Award size={16} />
              <h4>Trending Performer Resumes</h4>
            </div>
            <div className="trending-list-sidebar">
              {artists.slice(0, 3).map((art) => (
                <div key={art.id} className="trending-sidebar-item">
                  <img src={art.avatar} alt={art.name} />
                  <div className="trending-item-details">
                    <h6>{art.stageName}</h6>
                    <span>{art.type} • {art.city}</span>
                    <span className="rating-span">⭐ {art.averageRating} (Trust Score: {art.trustScore})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

      </div>

      <style>{`
        .home-feed-wrapper {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .feed-grid {
          display: grid;
          grid-template-columns: 280px 1fr 320px;
          gap: 2rem;
        }

        /* Profile card left column */
        .profile-banner-card {
          padding: 0;
          overflow: hidden;
          position: relative;
        }

        .banner-bg {
          height: 75px;
          background: linear-gradient(135deg, var(--primary-color) 0%, #FF9F1C 100%);
        }

        .profile-info-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem;
          text-align: center;
          border-bottom: 1px solid var(--border-color);
        }

        .profile-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          border: 3px solid white;
          margin-top: -50px;
          object-fit: cover;
          box-shadow: var(--shadow-sm);
        }

        .profile-name {
          font-size: 1.1rem;
          font-weight: 800;
          margin-top: 0.75rem;
        }

        .profile-subtitle {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .portfolio-strength-widget {
          width: 100%;
          text-align: left;
          background-color: var(--bg-color);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
        }

        .strength-top {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .strength-percentage {
          color: var(--primary-color);
        }

        .strength-caption {
          font-size: 0.65rem;
          color: var(--text-secondary);
          margin-top: 0.35rem;
        }

        .profile-quick-stats {
          padding: 1rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          background-color: #FAFBF9;
        }

        .stat-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .stat-row strong {
          color: var(--dark-color);
          font-weight: 700;
        }

        .shortcuts-card {
          margin-top: 1rem;
          padding: 1.25rem;
        }

        .shortcuts-card h4 {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .badges-list-preview {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        /* Post box center column */
        .post-creator {
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .post-textarea {
          resize: none;
          border-color: var(--border-color);
          background-color: var(--bg-color);
        }

        .post-creator-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 0.75rem;
        }

        .post-hint {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .feed-action-phrase {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary-color);
          background-color: var(--primary-light);
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          width: fit-content;
          margin-bottom: 0.75rem;
        }

        .author-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        /* Comments styling */
        .feed-comments-section {
          background-color: var(--bg-color);
          border-radius: var(--radius-sm);
          padding: 0.75rem;
          margin-top: 1rem;
        }

        .comments-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .comment-item {
          background-color: white;
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
        }

        .comment-author {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--dark-color);
          display: block;
        }

        .comment-text {
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .comment-box {
          display: flex;
          gap: 0.5rem;
        }

        .comment-input {
          padding: 0.5rem 0.75rem;
          font-size: 0.85rem;
        }

        .btn-comment-submit {
          background-color: var(--primary-color);
          color: white;
          border: none;
          width: 34px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* Sidebar right columns */
        .sidebar-card {
          padding: 1.25rem;
          margin-bottom: 1rem;
        }

        .sidebar-card-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
          margin-bottom: 1rem;
          color: var(--dark-color);
        }

        .sidebar-card-header h4 {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .recommended-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .rec-item {
          background-color: var(--bg-color);
          border: 1px solid var(--border-color);
          padding: 0.75rem;
          border-radius: var(--radius-sm);
        }

        .rec-item-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .rec-item h5 {
          font-size: 0.85rem;
          font-weight: 700;
        }

        .rec-venue {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 0.15rem;
        }

        .rec-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          color: var(--text-muted);
          margin-top: 0.35rem;
        }

        .trending-list-sidebar {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .trending-sidebar-item {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .trending-sidebar-item img {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid var(--border-dark);
        }

        .trending-item-details {
          display: flex;
          flex-direction: column;
        }

        .trending-item-details h6 {
          font-size: 0.85rem;
          font-weight: 700;
        }

        .trending-item-details span {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        .rating-span {
          font-weight: 600;
          color: var(--primary-color) !important;
        }

        @media (max-width: 1024px) {
          .feed-grid {
            grid-template-columns: 1fr;
          }
          .feed-left-col, .feed-right-col {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};
