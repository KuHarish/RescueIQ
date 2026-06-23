import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Splash } from './pages/Splash';
import { Dashboard } from './pages/Dashboard';
import { DisasterAlerts } from './pages/DisasterAlerts';
import { SurvivalGuide } from './pages/SurvivalGuide';
import { EmergencySOS } from './pages/EmergencySOS';
import { OfflineCommunication } from './pages/OfflineCommunication';
import { EmergencyContacts } from './pages/EmergencyContacts';
import { SOSSuccess } from './pages/SOSSuccess';

// Dynamic Redirect helper that routes first time visitors to /splash
const HomeRedirector: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem('hasSeenSplash');
    if (!hasSeenSplash) {
      sessionStorage.setItem('hasSeenSplash', 'true');
      navigate('/splash');
    }
  }, [navigate]);

  return <Dashboard />;
};

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Splash (No layout wrapper, full screen dark blue gradient) */}
          <Route path="/splash" element={<Splash />} />
          
          {/* SOS Success (No layout wrapper, full screen forest green gradient) */}
          <Route path="/sos-success" element={<SOSSuccess />} />

          {/* Standard Page Routes (Wrapped in Layout shell) */}
          <Route path="/" element={<Layout><HomeRedirector /></Layout>} />
          <Route path="/alerts" element={<Layout><DisasterAlerts /></Layout>} />
          <Route path="/guide" element={<Layout><SurvivalGuide /></Layout>} />
          <Route path="/sos" element={<Layout><EmergencySOS /></Layout>} />
          <Route path="/offline" element={<Layout><OfflineCommunication /></Layout>} />
          <Route path="/contacts" element={<Layout><EmergencyContacts /></Layout>} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
