import React, { useContext } from 'react';
import { Download, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import { ParkingContext } from '../ParkingContext';

export default function Dashboard() {
  const { bookings, getSimulatedStatus } = useContext(ParkingContext);
  
  // Show only the most recent 5 bookings here
  const recentBookings = bookings.slice(0, 5);

  const getSlotDetails = (num) => {
    const status = getSimulatedStatus(num);
    if (status === 'Occupied') return { status: 'Occupied', color: 'badge-occupied' };
    if (status === 'Reserved') return { status: 'Reserved', color: 'badge-reserved' };
    if (status === 'EV Available') return { status: 'EV', color: 'badge-ev' };
    return { status: 'Available', color: 'badge-available' };
  };

  return (
    <div className="page-inner">
      <div className="section-header" style={{ marginBottom: 'var(--space-6)' }}>
         <div className="section-title">Overview</div>
         <button className="btn btn-outline">
           <Download size={16} /> Export Data
         </button>
      </div>

      <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {/* Simplified mock stats for UI */}
        <div className="card stat-card" style={{ padding: 'var(--space-5)' }}>
           <div style={{ color: 'var(--clr-text-muted)', fontSize: '0.85rem' }}>Total Revenue</div>
           <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '8px' }}>$4,250</div>
           <div style={{ color: 'var(--clr-success)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', marginTop: '8px' }}><TrendingUp size={14} /> +12.5%</div>
        </div>
        <div className="card stat-card" style={{ padding: 'var(--space-5)' }}>
           <div style={{ color: 'var(--clr-text-muted)', fontSize: '0.85rem' }}>Available Slots</div>
           <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '8px' }}>124/300</div>
           <div style={{ color: 'var(--clr-error)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', marginTop: '8px' }}><AlertCircle size={14} /> Low in Zone A</div>
        </div>
        <div className="card stat-card" style={{ padding: 'var(--space-5)' }}>
           <div style={{ color: 'var(--clr-text-muted)', fontSize: '0.85rem' }}>Active Bookings</div>
           <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '8px' }}>42</div>
           <div style={{ color: 'var(--clr-success)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', marginTop: '8px' }}><Clock size={14} /> +5 last hour</div>
        </div>
        <div className="card stat-card" style={{ padding: 'var(--space-5)' }}>
           <div style={{ color: 'var(--clr-text-muted)', fontSize: '0.85rem' }}>Illegal Parking</div>
           <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '8px', color: 'var(--clr-error)' }}>3</div>
           <div style={{ color: 'var(--clr-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', marginTop: '8px' }}>Requires action</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
         {/* Simple Slot Grid */}
         <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Quick Slot Status (Zone A)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }}>
               {Array.from({length: 20}).map((_, i) => {
                  const details = getSlotDetails(i + 1);
                  return (
                    <div key={i} className={`slot-item ${details.color.replace('badge-', 'slot-')}`} style={{ padding: '12px 8px', borderRadius: 'var(--radius-sm)', textAlign: 'center', fontSize: '0.8rem', fontWeight: 600, border: '1px solid var(--clr-border)', opacity: details.status === 'Occupied' ? 0.6 : 1 }}>
                       A{String(i + 1).padStart(2, '0')}
                    </div>
                  );
               })}
            </div>
         </div>

         {/* Recent Bookings List */}
         <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Recent Bookings</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
               {recentBookings.map(b => (
                 <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--clr-bg-deep)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--clr-border)' }}>
                    <div>
                       <div style={{ fontWeight: '600' }}>{b.user}</div>
                       <div style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)', marginTop: '4px' }}>{b.id} • {b.duration}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                       <div className={`badge ${b.status === 'Active' ? 'badge-occupied' : b.status === 'Upcoming' ? 'badge-reserved' : 'badge-available'}`}>{b.status}</div>
                       <div style={{ fontSize: '0.75rem', fontWeight: '700', marginTop: '6px' }}>Slot {b.slot}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
