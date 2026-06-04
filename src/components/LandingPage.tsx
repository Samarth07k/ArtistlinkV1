import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, ShieldCheck, MapPin, Users, Calendar, Award, Music4, Flame, ArrowRight } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setActiveScreen, setActiveRole, artists, venues } = useApp();
  const [selectedCity, setSelectedCity] = useState<'Pune' | 'Mumbai' | 'Bangalore' | 'Hyderabad'>('Pune');

  const cityHighlights = {
    Pune: {
      type: 'Acoustic Cafes & Rooftops',
      desc: 'Pune’s green lanes are teeming with listening spaces. Home to iconic independent cafe stages and student crowds that appreciate acoustic folk and indie pop.',
      venues: ['The High Spirits Cafe (Koregaon Park)', 'Toons Beer Cafe (Camp)', 'Pimlico Cafe (Kalyani Nagar)']
    },
    Mumbai: {
      type: 'Industrial Clubs & High-End Lounges',
      desc: 'The commercial entertainment heartbeat. Mumbai curates everything from tech house clubs in Lower Parel to acoustic dining experiences along the Bandra coast.',
      venues: ['AntiSocial (Lower Parel)', 'Diablo Club (Worli)', 'Tryst Lounges (Colaba)']
    },
    Bangalore: {
      type: 'Jazz Theatres & Premium Microbreweries',
      desc: 'India’s live band capital. Whitefield and Indiranagar boast microbreweries styled as acoustic listening theatres, where jazz, blues, and fusion rule the night.',
      venues: ['Windmills of Your Mind (Whitefield)', 'Toit Brewpub (Indiranagar)', 'Arbor Brewing Co. (CBD)']
    },
    Hyderabad: {
      type: 'Sprawling Rooftop Arenas & College Festivals',
      desc: 'High energy, massive capacity venues. Jubilee and Gachibowli arenas host commercial bands, electronic DJs, and college cultural festival stages.',
      venues: ['The Hylife Rooftop (Jubilee Hills)', 'Hard Rock Cafe (Gachibowli)', 'Block 22 Club (Secunderabad)']
    }
  };

  const handleJoinArtist = () => {
    setActiveRole('artist');
    setActiveScreen('artist-onboarding');
  };

  const handleJoinVenue = () => {
    setActiveRole('venue');
    setActiveScreen('venue-onboarding');
  };

  return (
    <div className="landing-page-wrapper">
      {/* Hero Section */}
      <section className="hero-section container">
        <div className="hero-content animate-fade-in-up">
          <div className="hero-pill-badge">
            <span className="pill-dot"></span>
            <span>The Professional Performer Network</span>
          </div>
          <h1 className="hero-title">
            Build Your <br />
            <span className="text-gradient">Performing Career.</span>
          </h1>
          <p className="hero-subtitle">
            ArtistLink is the professional reputation network for the live entertainment industry. 
            We help performers build credible careers and venues discover trusted talent.
          </p>

          <div className="hero-ctas">
            <button onClick={handleJoinArtist} className="btn btn-primary btn-lg">
              Join As Artist <ArrowRight size={18} />
            </button>
            <button onClick={handleJoinVenue} className="btn btn-secondary btn-lg">
              Join As Venue
            </button>
          </div>

          {/* Trust Metrics */}
          <div className="trust-metrics-grid">
            <div className="metric-card">
              <h3>50,000+</h3>
              <p>Performances</p>
            </div>
            <div className="metric-card">
              <h3>10,000+</h3>
              <p>Artists</p>
            </div>
            <div className="metric-card">
              <h3>500+</h3>
              <p>Venues</p>
            </div>
            <div className="metric-card">
              <div className="rating-row">
                <h3>4.9</h3>
                <Star className="star-icon" size={18} fill="var(--accent-color)" color="var(--accent-color)" />
              </div>
              <p>Average Rating</p>
            </div>
          </div>
        </div>

        <div className="hero-preview-cards animate-fade-in-up">
          <div className="floating-card artist-card-preview">
            <img src={artists[0].avatar} alt="Aditi Sharma" />
            <div className="floating-card-info">
              <div className="row-justify">
                <h4>{artists[0].stageName}</h4>
                <span className="badge badge-verified"><ShieldCheck size={12} /> Verified</span>
              </div>
              <p>{artists[0].type} • {artists[0].city}</p>
              <div className="skills-tags">
                {artists[0].skills.slice(0, 2).map((s, i) => (
                  <span key={i} className="skill-bubble">{s.name}</span>
                ))}
              </div>
              <div className="card-footer-metrics">
                <span>⭐ {artists[0].averageRating} ({artists[0].completedGigs} Gigs)</span>
                <span className="match-score-pill">98% Match</span>
              </div>
            </div>
          </div>

          <div className="floating-card venue-card-preview">
            <img src={venues[0].images[0]} alt="High Spirits" />
            <div className="floating-card-info">
              <div className="row-justify">
                <h4>{venues[0].name}</h4>
                <span className="badge badge-top"><Award size={12} /> Music Partner</span>
              </div>
              <p>{venues[0].businessType} • {venues[0].city}</p>
              <div className="venue-footer-metrics">
                <span>Quality Score: <strong>{venues[0].trustScore}</strong></span>
                <span>Repeat Artist: <strong>75%</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Philosophy Section */}
      <section className="philosophy-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Reputation is the Product</h2>
            <p className="subtitle">
              We did not build another gig marketplace. ArtistLink is a professional network focused on credentials, career history, and verification.
            </p>
          </div>

          <div className="philosophy-grid">
            <div className="philosophy-card">
              <div className="icon-wrapper primary"><ShieldCheck size={24} /></div>
              <h3>Verified Credentials</h3>
              <p>Dynamic trust scores based on real performance completion, zero cancellation rates, and verified reviews from venue operators.</p>
            </div>

            <div className="philosophy-card">
              <div className="icon-wrapper accent"><Award size={24} /></div>
              <h3>Career Timeline</h3>
              <p>Turn gigs into a professional resume. Track milestones, years active, and build a portfolio timeline that proves your tenure.</p>
            </div>

            <div className="philosophy-card">
              <div className="icon-wrapper success"><Users size={24} /></div>
              <h3>Peer Collaborations</h3>
              <p>Discover and form bands with other localized, verified artists. Post looking-for calls with automated skill-matching criteria.</p>
            </div>
          </div>
        </div>
      </section>

      {/* India-First Experience Section */}
      <section className="india-hubs-section container">
        <div className="section-header">
          <h2>Seeded in India's Live Ecosystem</h2>
          <p className="subtitle">Custom experiences designed around local music, pub capitals, and rooftop trends.</p>
        </div>

        <div className="hubs-layout">
          {/* City selection sidebar */}
          <div className="hubs-sidebar">
            {(['Pune', 'Mumbai', 'Bangalore', 'Hyderabad'] as const).map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`city-select-btn ${selectedCity === city ? 'active' : ''}`}
              >
                <MapPin size={16} />
                <div className="city-btn-info">
                  <h4>{city}</h4>
                  <span>Active Hub</span>
                </div>
              </button>
            ))}
          </div>

          {/* City spotlight card */}
          <div className="hub-spotlight-card card-premium">
            <div className="spotlight-header">
              <span className="spotlight-badge"><Flame size={14} /> LIVE SHOWCASE</span>
              <h3>{selectedCity} Live Performance Hub</h3>
              <p className="spotlight-type">🎵 {cityHighlights[selectedCity].type}</p>
            </div>
            
            <p className="spotlight-desc">{cityHighlights[selectedCity].desc}</p>

            <div className="spotlight-venues">
              <h4>Featured Partner Venues:</h4>
              <ul>
                {cityHighlights[selectedCity].venues.map((v, i) => (
                  <li key={i}>🏠 {v}</li>
                ))}
              </ul>
            </div>

            <div className="spotlight-action">
              <button
                onClick={() => {
                  setActiveRole('venue');
                  setActiveScreen('discovery');
                }}
                className="btn btn-primary"
              >
                Explore {selectedCity} Roster
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Performers Showcase */}
      <section className="trending-showcase container">
        <div className="section-header text-center">
          <h2>Trending Performer Resumes</h2>
          <p className="subtitle">Discover some of the top-rated live artists on the network.</p>
        </div>

        <div className="trending-grid">
          {artists.slice(0, 3).map((art) => (
            <div key={art.id} className="trending-card card-premium">
              <div className="trending-card-top">
                <img src={art.avatar} alt={art.name} className="artist-avatar-circle" />
                <div className="trending-title-info">
                  <h4>{art.stageName}</h4>
                  <p>{art.type} • {art.city}</p>
                </div>
              </div>
              <p className="trending-card-bio">"{art.bio.substring(0, 80)}..."</p>
              <div className="trending-card-skills">
                {art.skills.slice(0, 3).map((s, idx) => (
                  <span key={idx} className="skill-tag-light">{s.name}</span>
                ))}
              </div>
              <div className="trending-card-footer">
                <span>⭐ {art.averageRating} ({art.completedGigs} gigs)</span>
                <button
                  onClick={() => {
                    setActiveRole('artist');
                    setActiveScreen('home-feed');
                  }}
                  className="btn-text-link"
                >
                  View Profile <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .landing-page-wrapper {
          padding-bottom: 5rem;
        }

        .hero-section {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          padding-top: 5rem;
          padding-bottom: 5rem;
          align-items: center;
        }

        .hero-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--primary-light);
          color: var(--primary-color);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.5rem;
        }

        .pill-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--primary-color);
          animation: pulse 1.5s infinite;
        }

        .hero-title {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 580px;
        }

        .hero-ctas {
          display: flex;
          gap: 1rem;
          margin-bottom: 4rem;
        }

        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.05rem;
          border-radius: var(--radius-sm);
        }

        .trust-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          border-top: 1px solid var(--border-dark);
          padding-top: 2rem;
        }

        .metric-card h3 {
          font-size: 2rem;
          font-weight: 800;
          color: var(--dark-color);
          line-height: 1.2;
        }

        .rating-row {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .star-icon {
          margin-bottom: 0.2rem;
        }

        .metric-card p {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Floating Preview Cards */
        .hero-preview-cards {
          position: relative;
          height: 480px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .floating-card {
          background-color: white;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-premium);
          padding: 1.25rem;
          display: flex;
          gap: 1rem;
          position: absolute;
          width: 380px;
          transition: var(--transition-smooth);
        }

        .floating-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 30px 60px rgba(17, 24, 39, 0.12);
        }

        .floating-card img {
          width: 90px;
          height: 110px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .floating-card-info {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .floating-card-info h4 {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 700;
        }

        .row-justify {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .floating-card-info p {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 0.15rem;
        }

        .skills-tags {
          display: flex;
          gap: 0.35rem;
          margin: 0.4rem 0;
        }

        .skill-bubble {
          font-size: 0.65rem;
          background-color: var(--bg-color);
          color: var(--text-primary);
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
          font-weight: 500;
        }

        .card-footer-metrics {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-top: 0.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
        }

        .artist-card-preview {
          top: 30px;
          left: -20px;
          z-index: 2;
        }

        .venue-card-preview {
          bottom: 30px;
          right: -20px;
          z-index: 1;
        }

        .venue-card-preview img {
          width: 100px;
          height: 90px;
        }

        .venue-footer-metrics {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 0.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
        }

        /* Philosophy Section */
        .philosophy-section {
          background-color: var(--dark-color);
          color: white;
          padding: 5rem 0;
        }

        .section-header {
          margin-bottom: 3.5rem;
        }

        .section-header.text-center {
          text-align: center;
        }

        .section-header h2 {
          font-size: 2.25rem;
          color: white;
          margin-bottom: 0.75rem;
        }

        .section-header .subtitle {
          color: var(--text-muted);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .philosophy-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
        }

        .philosophy-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-md);
          padding: 2.5rem;
          transition: var(--transition-smooth);
        }

        .philosophy-card:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-4px);
        }

        .icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .icon-wrapper.primary {
          background-color: var(--primary-light);
          color: var(--primary-color);
        }

        .icon-wrapper.accent {
          background-color: var(--accent-light);
          color: #B57F00;
        }

        .icon-wrapper.success {
          background-color: var(--success-light);
          color: var(--success-color);
        }

        .philosophy-card h3 {
          color: white;
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .philosophy-card p {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.6;
        }

        /* India Hubs Section */
        .india-hubs-section {
          padding: 5rem 2rem;
        }

        .india-hubs-section h2 {
          font-size: 2.25rem;
          color: var(--dark-color);
          margin-bottom: 0.5rem;
        }

        .hubs-layout {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 3rem;
          align-items: center;
          margin-top: 2rem;
        }

        .hubs-sidebar {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .city-select-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          background-color: white;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1rem 1.5rem;
          cursor: pointer;
          transition: var(--transition-smooth);
          text-align: left;
        }

        .city-select-btn:hover {
          border-color: var(--text-muted);
          background-color: var(--bg-color);
        }

        .city-select-btn.active {
          border-color: var(--primary-color);
          background-color: var(--primary-light);
          color: var(--primary-color);
        }

        .city-btn-info h4 {
          font-size: 1rem;
          font-weight: 700;
        }

        .city-btn-info span {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .city-select-btn.active .city-btn-info span {
          color: var(--primary-color);
          font-weight: 600;
        }

        .hub-spotlight-card {
          padding: 3rem;
          animation: fadeIn 0.4s ease;
        }

        .spotlight-header {
          margin-bottom: 1.5rem;
        }

        .spotlight-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.65rem;
          font-weight: 700;
          color: #DC2626;
          background-color: #FEE2E2;
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-full);
          margin-bottom: 0.5rem;
        }

        .spotlight-header h3 {
          font-size: 1.8rem;
          font-weight: 800;
        }

        .spotlight-type {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--primary-color);
          margin-top: 0.25rem;
        }

        .spotlight-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .spotlight-venues h4 {
          font-size: 0.95rem;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--dark-color);
        }

        .spotlight-venues ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 2.5rem;
        }

        .spotlight-venues li {
          font-size: 0.95rem;
          color: var(--text-primary);
          font-weight: 500;
        }

        /* Trending Showcase */
        .trending-showcase {
          padding-top: 3rem;
          padding-bottom: 5rem;
        }

        .trending-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .trending-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 320px;
        }

        .trending-card-top {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .artist-avatar-circle {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--border-dark);
        }

        .trending-title-info h4 {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
        }

        .trending-title-info p {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .trending-card-bio {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-style: italic;
          margin: 1rem 0;
          line-height: 1.5;
        }

        .trending-card-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-bottom: 1rem;
        }

        .skill-tag-light {
          font-size: 0.7rem;
          background-color: var(--bg-color);
          color: var(--text-secondary);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-full);
          font-weight: 500;
        }

        .trending-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .btn-text-link {
          background: transparent;
          border: none;
          color: var(--primary-color);
          cursor: pointer;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        .btn-text-link:hover {
          color: var(--primary-hover);
        }

        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1024px) {
          .hero-section {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }
          .hero-subtitle {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-ctas {
            justify-content: center;
          }
          .trust-metrics-grid {
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }
          .hero-preview-cards {
            display: none;
          }
          .philosophy-grid, .trending-grid {
            grid-template-columns: 1fr;
          }
          .hubs-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
