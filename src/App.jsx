import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WebSocketProvider } from './contexts/WebSocketContext';
import { NotificationProvider } from './components/NotificationSystem';
import Navigation from './components/Navigation';

// Pages
import Home from './pages/Home';
import Racers from './pages/racers/Racers';
import RacerDetails from './pages/racers/RacerDetails';
import Auctions from './pages/auction/Auctions';
import AuctionDetail from './pages/auction/AuctionDetail';
import LiveRace from './pages/live/LiveRace';
import RaceResults from './pages/RaceResults';
import Profile from './pages/Profile';

import './styles/global.css';

function App() {
  return (
    <Router>
      <WebSocketProvider>
        <NotificationProvider>
          <div className="min-h-screen">
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/racers" element={<Racers />} />
              <Route path="/racers/:id" element={<RacerDetails />} />
              <Route path="/auctions" element={<Auctions />} />
              <Route path="/auctions/:id" element={<AuctionDetail />} />
              <Route path="/live-race" element={<LiveRace />} />
              <Route path="/race/:id/results" element={<RaceResults />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
        </NotificationProvider>
      </WebSocketProvider>
    </Router>
  );
}

export default App;

