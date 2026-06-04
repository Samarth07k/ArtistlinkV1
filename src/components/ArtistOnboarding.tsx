import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Disc, Check, ArrowRight, ArrowLeft, Upload, Music, Calendar } from 'lucide-react';

export const ArtistOnboarding: React.FC = () => {
  const { addNewArtist, setActiveScreen } = useApp();
  const [step, setStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    stageName: '',
    email: '',
    phone: '',
    password: '',
    type: 'Singer' as any,
    genres: [] as string[],
    languages: [] as string[],
    experience: '1-3 Years',
    avatar: '',
    cover: '',
    instagram: '',
    youtube: '',
    spotify: '',
    portfolioVideos: [] as string[],
    portfolioGallery: [] as string[],
    city: 'Pune',
    availabilityDays: [] as string[],
    availabilityTime: 'Evening (6 PM - 11 PM)',
    travelDistance: 'Within 50 km'
  });

  const availableGenres = [
    'Acoustic Pop', 'Sufi', 'Bollywood Indie', 'Bollywood Retro', 
    'Classical Fusion', 'Tech House', 'EDM', 'Heavy Rock', 
    'Alternative Rock', 'Stand-up Comedy', 'Improv', 'Contemporary Dance'
  ];

  const availableLanguages = ['English', 'Hindi', 'Marathi', 'Kannada', 'Telugu', 'Bengali', 'Tamil'];

  const toggleGenre = (genre: string) => {
    setFormData(prev => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter(g => g !== genre)
        : [...prev.genres, genre]
    }));
  };

  const toggleLanguage = (lang: string) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter(l => l !== lang)
        : [...prev.languages, lang]
    }));
  };

  const toggleDay = (day: string) => {
    setFormData(prev => ({
      ...prev,
      availabilityDays: prev.availabilityDays.includes(day)
        ? prev.availabilityDays.filter(d => d !== day)
        : [...prev.availabilityDays, day]
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step < 5) setStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();

    // Map onboarding state to state structure
    addNewArtist({
      name: formData.name,
      stageName: formData.stageName,
      email: formData.email,
      phone: formData.phone,
      type: formData.type,
      genres: formData.genres,
      languages: formData.languages,
      experience: formData.experience,
      avatar: formData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
      cover: formData.cover || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop',
      instagram: formData.instagram,
      youtube: formData.youtube,
      spotify: formData.spotify,
      portfolioVideos: formData.portfolioVideos.length > 0 ? formData.portfolioVideos : ['https://www.w3schools.com/html/mov_bbb.mp4'],
      portfolioGallery: formData.portfolioGallery,
      city: formData.city,
      availability: {
        days: formData.availabilityDays,
        time: formData.availabilityTime,
        travelDistance: formData.travelDistance
      },
      skills: [
        { name: 'Live Vocals', proficiency: 85 },
        { name: 'Acoustic Guitar', proficiency: 70 },
        { name: 'Crowd Engagement', proficiency: 75 }
      ]
    });

    setActiveScreen('home-feed');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="onboard-step animate-fade-in-up">
            <h3>Step 1: Personal Credentials</h3>
            <p className="step-subtitle">Introduce yourself to establish your legal and administrative login parameters.</p>
            
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="input-control" placeholder="Aditi Sharma" required />
            </div>

            <div className="form-group">
              <label className="form-label">Stage Name (Public Performer Brand)</label>
              <input type="text" name="stageName" value={formData.stageName} onChange={handleChange} className="input-control" placeholder="Aditi Live" required />
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-control" placeholder="aditi@artistlink.in" required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-control" placeholder="+91 98234 56789" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className="input-control" placeholder="••••••••" required />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="onboard-step animate-fade-in-up">
            <h3>Step 2: Professional Details</h3>
            <p className="step-subtitle">Categorize your act and style to configure match matrices with venues.</p>

            <div className="form-group">
              <label className="form-label">Artist Type</label>
              <select name="type" value={formData.type} onChange={handleChange} className="input-control">
                <option value="Singer">Singer</option>
                <option value="DJ">DJ</option>
                <option value="Band">Band</option>
                <option value="Musician">Musician</option>
                <option value="Comedian">Comedian</option>
                <option value="Dancer">Dancer</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Select Genres (Select multiple)</label>
              <div className="checkbox-group">
                {availableGenres.map(g => (
                  <label key={g} className="checkbox-tag">
                    <input type="checkbox" checked={formData.genres.includes(g)} onChange={() => toggleGenre(g)} />
                    <span className="tag-label">{g}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Performance Languages</label>
              <div className="checkbox-group">
                {availableLanguages.map(l => (
                  <label key={l} className="checkbox-tag">
                    <input type="checkbox" checked={formData.languages.includes(l)} onChange={() => toggleLanguage(l)} />
                    <span className="tag-label">{l}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Performing Tenure / Experience</label>
              <select name="experience" value={formData.experience} onChange={handleChange} className="input-control">
                <option value="Beginner (< 1 Year)">Beginner (&lt; 1 Year)</option>
                <option value="1-3 Years">1-3 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5+ Years">5+ Years</option>
              </select>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="onboard-step animate-fade-in-up">
            <h3>Step 3: Professional Portfolios</h3>
            <p className="step-subtitle">Link your music profiles and visual assets to fuel your reputation card.</p>

            <div className="form-group-row">
              <div className="form-group">
                <label className="form-label">Profile Photo (Direct image link)</label>
                <input type="url" name="avatar" value={formData.avatar} onChange={handleChange} className="input-control" placeholder="https://images.unsplash.com/... (or leave blank for default)" />
              </div>
              <div className="form-group">
                <label className="form-label">Cover Photo (Direct image link)</label>
                <input type="url" name="cover" value={formData.cover} onChange={handleChange} className="input-control" placeholder="https://images.unsplash.com/... (or leave blank for default)" />
              </div>
            </div>

            <div className="social-links-group">
              <div className="form-group">
                <label className="form-label">Instagram Profile Link</label>
                <input type="url" name="instagram" value={formData.instagram} onChange={handleChange} className="input-control" placeholder="https://instagram.com/aditi_live" />
              </div>
              <div className="form-group">
                <label className="form-label">YouTube Channel Link</label>
                <input type="url" name="youtube" value={formData.youtube} onChange={handleChange} className="input-control" placeholder="https://youtube.com/c/AditiMusic" />
              </div>
              <div className="form-group">
                <label className="form-label">Spotify Artist Link</label>
                <input type="url" name="spotify" value={formData.spotify} onChange={handleChange} className="input-control" placeholder="https://open.spotify.com/artist/..." />
              </div>
            </div>

            <div className="portfolio-upload-mock">
              <label className="form-label">Portfolio Reels (Video URL Simulator)</label>
              <div className="upload-box">
                <Upload size={20} />
                <span>Simulate Video Link Upload</span>
                <input 
                  type="url" 
                  placeholder="Paste video clip mp4 url here" 
                  className="input-control" 
                  style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}
                  onChange={(e) => {
                    if (e.target.value) setFormData(prev => ({ ...prev, portfolioVideos: [e.target.value] }));
                  }}
                />
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="onboard-step animate-fade-in-up">
            <h3>Step 4: Availability & Local Hubs</h3>
            <p className="step-subtitle">Control where you perform and set availability days for booking planners.</p>

            <div className="form-group">
              <label className="form-label">Target Metro Hub</label>
              <select name="city" value={formData.city} onChange={handleChange} className="input-control">
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Available Days for Gigs</label>
              <div className="checkbox-group">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                  <label key={d} className="checkbox-tag">
                    <input type="checkbox" checked={formData.availabilityDays.includes(d)} onChange={() => toggleDay(d)} />
                    <span className="tag-label">{d}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label className="form-label">Preferred Performing Hours</label>
                <input type="text" name="availabilityTime" value={formData.availabilityTime} onChange={handleChange} className="input-control" placeholder="Evening (7 PM - 11 PM)" />
              </div>
              <div className="form-group">
                <label className="form-label">Travel Radius Distance</label>
                <input type="text" name="travelDistance" value={formData.travelDistance} onChange={handleChange} className="input-control" placeholder="Within 100 km" />
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="onboard-step review-step animate-fade-in-up">
            <h3>Step 5: Finish Setup</h3>
            <p className="step-subtitle">Review your professional credentials. By submitting, you become a verified registry applicant on ArtistLink.</p>

            <div className="review-credentials-card">
              <div className="review-row">
                <strong>Stage Name:</strong>
                <span>{formData.stageName || 'Not Set'}</span>
              </div>
              <div className="review-row">
                <strong>Performing Role:</strong>
                <span>{formData.type} ({formData.experience})</span>
              </div>
              <div className="review-row">
                <strong>Target City Hub:</strong>
                <span>{formData.city}</span>
              </div>
              <div className="review-row">
                <strong>Genres:</strong>
                <span>{formData.genres.join(', ') || 'No genres selected'}</span>
              </div>
              <div className="review-row">
                <strong>Availability:</strong>
                <span>{formData.availabilityDays.join(', ') || 'None selected'} ({formData.availabilityTime})</span>
              </div>
            </div>

            <div className="terms-agg-box">
              <label className="checkbox-tag">
                <input type="checkbox" required defaultChecked />
                <span className="tag-label" style={{ borderRadius: 'var(--radius-sm)' }}>
                  I agree that booking is secondary; maintaining a high reputation, 100% completion rates, and clear communication is my primary commitment.
                </span>
              </label>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="onboard-form-container card-premium">
      <div className="onboard-progress-header">
        <div className="progress-top">
          <span className="progress-title">Artist Roster Application</span>
          <span className="progress-text">Step {step} of 5</span>
        </div>
        <div className="onboard-progress-bar">
          <div className="onboard-progress-fill" style={{ width: `${(step / 5) * 100}%` }}></div>
        </div>
      </div>

      <form onSubmit={handleFinish} className="onboard-form-element">
        <div className="onboard-form-body">
          {renderStep()}
        </div>

        <div className="onboard-form-footer">
          {step > 1 ? (
            <button type="button" onClick={handleBack} className="btn btn-secondary">
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button type="button" onClick={handleNext} className="btn btn-primary" disabled={step === 1 && !formData.stageName}>
              Continue <ArrowRight size={16} />
            </button>
          ) : (
            <button type="submit" className="btn btn-primary">
              Finish Setup & Go Live <Check size={16} />
            </button>
          )}
        </div>
      </form>

      <style>{`
        .onboard-form-container {
          max-width: 680px;
          margin: 3rem auto;
          background-color: white;
          padding: 2.5rem;
        }

        .onboard-progress-header {
          margin-bottom: 2rem;
        }

        .progress-top {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
        }

        .onboard-progress-bar {
          background-color: var(--border-color);
          height: 6px;
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .onboard-progress-fill {
          height: 100%;
          background-color: var(--primary-color);
          border-radius: var(--radius-full);
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .onboard-form-element {
          display: flex;
          flex-direction: column;
          min-height: 400px;
          justify-content: space-between;
        }

        .onboard-step h3 {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
          font-weight: 800;
        }

        .step-subtitle {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .form-group-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .social-links-group {
          background-color: var(--bg-color);
          padding: 1.25rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          border: 1px solid var(--border-color);
        }

        .upload-box {
          border: 2px dashed var(--border-dark);
          background-color: var(--bg-color);
          border-radius: var(--radius-md);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
        }

        .upload-box svg {
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .review-credentials-card {
          background-color: var(--primary-light);
          border: 1px solid rgba(255, 107, 53, 0.15);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .review-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255, 107, 53, 0.1);
        }

        .review-row:last-child {
          border-bottom: none;
        }

        .terms-agg-box {
          margin-bottom: 1.5rem;
        }

        .onboard-form-footer {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
          margin-top: 2rem;
        }

        @media (max-width: 600px) {
          .form-group-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  );
};
