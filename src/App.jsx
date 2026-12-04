import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HudNavigation from './components/HudNavigation';
import Home from './pages/Home';
import Matches from './pages/Matches';
import MatchDetail from './pages/MatchDetail';
import Teams from './pages/Teams';
import Groups from './pages/Groups';
import Stadiums from './pages/Stadiums';
import Favorites from './pages/Favorites';
import Settings from './pages/Settings';

import Bracket from './pages/Bracket';
import Assistant from './pages/Assistant';

// Placeholders for new pages
const Analytics = () => <div className="container" style={{paddingTop: '100px'}}><h1>Analytics Wall</h1><p>Coming soon...</p></div>;
const Predictions = () => <div className="container" style={{paddingTop: '100px'}}><h1>Prediction League</h1><p>Coming soon...</p></div>;

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <div className="hud-grid-bg"></div>
        <HudNavigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/matches/:id" element={<MatchDetail />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/stadiums" element={<Stadiums />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/settings" element={<Settings />} />
            
            {/* New routes for HUD */}
            <Route path="/bracket" element={<Bracket />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/predictions" element={<Predictions />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="*" element={
              <div className="container">
                <div className="content-panel">
                  <h1 className="page-title">404 — Page Not Found</h1>
                  <p className="page-subtitle page-notice">
                    The page you were looking for doesn’t exist. Use the HUD menu on the left to return to the dashboard, matches, teams or assistant tools.
                  </p>
                </div>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
