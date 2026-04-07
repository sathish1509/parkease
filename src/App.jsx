import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import LiveMap from './pages/LiveMap';
import Bookings from './pages/Bookings';
import Auth from './pages/Auth';
import { ParkingProvider } from './ParkingContext';

function AppLayout({ onLogout }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <Topbar onLogout={onLogout} />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/live-map" element={<LiveMap />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <ParkingProvider>
      <BrowserRouter>
        {!isAuthenticated ? (
          <Auth onLogin={() => setIsAuthenticated(true)} />
        ) : (
          <AppLayout onLogout={() => setIsAuthenticated(false)} />
        )}
      </BrowserRouter>
    </ParkingProvider>
  );
}

export default App;
