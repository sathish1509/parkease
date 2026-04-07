import React, { useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, LogOut } from 'lucide-react';
import { ParkingContext } from '../ParkingContext';

export default function Topbar({ onLogout }) {
  const { getSimulatedStatus } = useContext(ParkingContext);
  const location = useLocation();
  const [search, setSearch] = useState('');
  
  let title = "Dashboard";
  if (location.pathname === '/live-map') title = "Live Map";
  else if (location.pathname === '/bookings') title = "Bookings";

  const getSlotStatus = (query) => {
    if (!query) return null;
    
    const match = query.toUpperCase().match(/^A(\d{1,2})$/);
    if (!match) return null;

    const num = parseInt(match[1], 10);
    if (num < 1 || num > 40) return { text: "Not Found", class: "slot-occupied" };

    const status = getSimulatedStatus(num);
    if (status === 'Occupied') return { text: "Occupied", class: "badge-occupied" };
    if (status === 'Reserved') return { text: "Reserved", class: "badge-reserved" };
    if (status === 'EV Available') return { text: "EV Available", class: "badge-ev" };
    
    return { text: "Available", class: "badge-available" };
  };

  const statusResult = getSlotStatus(search);

  return (
    <div className="topbar">
      <div className="topbar-title">
         <h1>{title}</h1>
         <p>Welcome back, Operator</p>
      </div>
      <div className="topbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
         <div className="search-input-wrap" style={{ position: 'relative' }}>
            <Search className="search-icon" size={16} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search slot (e.g., A01)..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            
            {search && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                marginTop: '8px',
                background: 'var(--clr-bg-card)',
                border: '1px solid var(--clr-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-3)',
                boxShadow: 'var(--shadow-card)',
                zIndex: 50
              }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)', marginBottom: '4px' }}>Search Result</div>
                {statusResult ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 600 }}>{search.toUpperCase()}</span>
                    <span className={`badge ${statusResult.class}`}>{statusResult.text}</span>
                  </div>
                ) : (
                  <div style={{ fontSize: '0.85rem', color: 'var(--clr-text-secondary)' }}>
                    {search.length > 0 ? "Type A01 through A40" : ""}
                  </div>
                )}
              </div>
            )}
         </div>

         <div className="icon-btn" onClick={onLogout} title="Log Out">
           <LogOut size={18} />
         </div>
      </div>
    </div>
  );
}
