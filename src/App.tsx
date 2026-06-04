import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { RoleSelection } from './components/RoleSelection';
import { ArtistOnboarding } from './components/ArtistOnboarding';
import { VenueOnboarding } from './components/VenueOnboarding';
import { PlatformHomeFeed } from './components/PlatformHomeFeed';
import { VenueDashboard } from './components/VenueDashboard';
import { ArtistProfileView } from './components/ArtistProfileView';
import { VenueProfileView } from './components/VenueProfileView';
import { DiscoverySystem } from './components/DiscoverySystem';
import { CollaborationHub } from './components/CollaborationHub';
import { MessagingSystem } from './components/MessagingSystem';
import { OpenMicHub } from './components/OpenMicHub';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { AdminPortal } from './components/AdminPortal';

const AppContent: React.FC = () => {
  const { activeScreen } = useApp();

  const renderActiveScreen = () => {
    // Check dynamic profile routes first
    if (activeScreen.startsWith('artist-profile-')) {
      const artistId = activeScreen.replace('artist-profile-', '');
      if (artistId === 'self') {
        return <ArtistProfileView />;
      }
      return <ArtistProfileView artistId={artistId} />;
    }

    if (activeScreen.startsWith('venue-profile-')) {
      const venueId = activeScreen.replace('venue-profile-', '');
      if (venueId === 'self') {
        return <VenueProfileView />;
      }
      return <VenueProfileView venueId={venueId} />;
    }

    switch (activeScreen) {
      case 'landing':
        return <LandingPage />;
      case 'role-selection':
        return <RoleSelection />;
      case 'artist-onboarding':
        return <ArtistOnboarding />;
      case 'venue-onboarding':
        return <VenueOnboarding />;
      case 'home-feed':
        return <PlatformHomeFeed />;
      case 'venue-dashboard':
        return <VenueDashboard />;
      case 'discovery':
        return <DiscoverySystem />;
      case 'collab-hub':
        return <CollaborationHub />;
      case 'open-mic-hub':
        return <OpenMicHub />;
      case 'messages':
        return <MessagingSystem />;
      case 'analytics':
        return <AnalyticsPanel />;
      case 'admin-portal':
        return <AdminPortal />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="app-viewport">
      <Navbar />
      <main className="main-content-layout">
        {renderActiveScreen()}
      </main>
      
      <footer className="platform-global-footer">
        <div className="container footer-content-row">
          <span>© 2026 ArtistLink. Built for the Indian Live Entertainment Ecosystem (Pune, Mumbai, Bangalore, Hyderabad).</span>
          <span>Reputation is the Product.</span>
        </div>
      </footer>

      <style>{`
        .app-viewport {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .main-content-layout {
          flex-grow: 1;
        }

        .platform-global-footer {
          background-color: var(--dark-color);
          color: var(--text-muted);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 1.5rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          margin-top: auto;
        }

        .footer-content-row {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
