
import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { NearbyPlaces } from './components/NearbyPlaces';
import { LiveMap } from './components/LiveMap';
import { Analytics } from './components/Analytics';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);

  return (
    <>
      {currentView === AppView.LANDING && (
        <LandingPage 
            onGetStarted={() => setCurrentView(AppView.DASHBOARD)} 
            onFindNearby={() => setCurrentView(AppView.NEARBY)}
            onAnalytics={() => setCurrentView(AppView.ANALYTICS)}
        />
      )}
      {currentView === AppView.DASHBOARD && (
        <Dashboard 
            onBack={() => setCurrentView(AppView.LANDING)} 
            onViewLiveMap={() => setCurrentView(AppView.LIVE_MAP)}
        />
      )}
      {currentView === AppView.NEARBY && (
        <NearbyPlaces onBack={() => setCurrentView(AppView.LANDING)} />
      )}
      {currentView === AppView.LIVE_MAP && (
        <LiveMap onBack={() => setCurrentView(AppView.DASHBOARD)} />
      )}
      {currentView === AppView.ANALYTICS && (
        <Analytics onBack={() => setCurrentView(AppView.LANDING)} />
      )}
    </>
  );
};

export default App;
