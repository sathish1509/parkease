import React, { useState, useContext } from 'react';
import { Car, Zap, MapPin } from 'lucide-react';
import { ParkingContext } from '../ParkingContext';

export default function LiveMap() {
  const { addBooking, getSimulatedStatus } = useContext(ParkingContext);
  const [selectedSlot, setSelectedSlot] = useState(null);
  
  // Booking Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingSlot, setBookingSlot] = useState(null);
  const [formData, setFormData] = useState({ user: '', duration: '1 Hour' });

  // Helper to determine slot status
  const getSlotDetails = (num) => {
    const status = getSimulatedStatus(num);
    
    if (status === 'Occupied') return { status: 'Occupied', color: '#ef4444', class: 'border-[#ef4444] bg-[#ef4444] bg-opacity-20', blocked: true };
    if (status === 'Reserved') return { status: 'Reserved', color: '#f59e0b', class: 'border-[#f59e0b] bg-[#f59e0b] bg-opacity-20', blocked: true };
    if (status === 'EV Available') return { status: 'EV Available', color: '#8b5cf6', class: 'border-[#8b5cf6] bg-[#8b5cf6] bg-opacity-20', blocked: false };
    return { status: 'Available', color: '#10b981', class: 'border-[#10b981] bg-[#10b981] bg-opacity-10', blocked: false };
  };

  const handleSlotClick = (num) => {
    const details = getSlotDetails(num);
    if (details.blocked) {
       alert(`Slot A${num.toString().padStart(2, '0')} is currently ${details.status}.`);
    } else {
       setBookingSlot(`A${num.toString().padStart(2, '0')}`);
       setIsModalOpen(true);
    }
  };

  const handleCreateBooking = (e) => {
    e.preventDefault();
    if (!formData.user) return;
    
    // Add to global context
    addBooking({
      id: `B-${Math.floor(Math.random() * 9000 + 1000)}`,
      user: formData.user,
      slot: bookingSlot,
      duration: formData.duration,
      status: 'Active',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    
    setIsModalOpen(false);
    setFormData({ user: '', duration: '1 Hour' });
  };

  const renderSlot = (num, orientation = 'vertical') => {
    const details = getSlotDetails(num);
    const isHorizontal = orientation === 'horizontal';
    
    return (
      <div 
        key={num}
        onMouseEnter={() => setSelectedSlot({ num, ...details })}
        onMouseLeave={() => setSelectedSlot(null)}
        onClick={() => handleSlotClick(num)}
        style={{
          width: isHorizontal ? '60px' : '40px',
          height: isHorizontal ? '40px' : '60px',
          border: `2px solid ${details.color}`,
          backgroundColor: details.class.includes('opacity-20') ? `${details.color}33` : `${details.color}15`,
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          cursor: details.blocked ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
          margin: '2px',
          boxShadow: selectedSlot?.num === num ? `0 0 12px ${details.color}` : 'none',
          transform: selectedSlot?.num === num ? 'scale(1.05)' : 'scale(1)',
          zIndex: selectedSlot?.num === num ? 10 : 1
        }}
      >
        <span style={{ position: 'absolute', top: 2, left: 4, fontSize: '0.6rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>
          A{num.toString().padStart(2, '0')}
        </span>
        
        {details.status === 'Occupied' && (
           <Car size={20} color={details.color} style={{ transform: isHorizontal ? 'rotate(90deg)' : 'none' }} />
        )}
        {details.status === 'Reserved' && (
           <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: details.color }} />
        )}
        {details.status === 'EV Available' && (
           <Zap size={18} color={details.color} />
        )}
      </div>
    );
  };

  return (
    <div className="page-inner" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem', minHeight: 'calc(100vh - 120px)' }}>
        <div className="section-header" style={{ marginBottom: '1rem' }}>
           <div className="section-title">Parking Facility Overview (Floor 1)</div>
           <div style={{display: 'flex', gap: '8px'}}>
              <span className="badge badge-available">432 Free</span>
              <span className="badge badge-occupied">756 Busy</span>
              <span className="badge badge-reserved">60 Rsvd</span>
           </div>
        </div>
        
        <div style={{ 
          flex: 1, 
          backgroundColor: '#161c28', 
          borderRadius: '12px', 
          border: '1px solid rgba(255,255,255,0.05)', 
          position: 'relative', 
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
           {/* Driveway Lines Background */}
           <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.02) 2px, transparent 2px)', backgroundSize: '100px 100px' }}></div>
           
           {/* Center Driveway Markings */}
           <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '2px', backgroundColor: 'none', borderTop: '4px dashed rgba(255,200,0,0.3)', transform: 'translateY(-50%)' }}></div>
           
           {/* Parking Layout Wrapper */}
           <div style={{ display: 'flex', flexDirection: 'column', gap: '80px', position: 'relative', zIndex: 5 }}>
              
              {/* Top Row (North Zone) */}
              <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-end' }}>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '8px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Section North-A</div>
                    <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '8px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                       {Array.from({length: 10}).map((_, i) => renderSlot(i + 1, 'vertical'))}
                    </div>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '8px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Section North-B</div>
                    <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '8px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                       {Array.from({length: 10}).map((_, i) => renderSlot(i + 11, 'vertical'))}
                    </div>
                 </div>
              </div>

              {/* Bottom Row (South Zone) */}
              <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '8px', borderTop: '2px solid rgba(255,255,255,0.1)' }}>
                       {Array.from({length: 10}).map((_, i) => renderSlot(i + 21, 'vertical'))}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '8px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Section South-A</div>
                 </div>
                 <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '8px', borderTop: '2px solid rgba(255,255,255,0.1)' }}>
                       {Array.from({length: 10}).map((_, i) => renderSlot(i + 31, 'vertical'))}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '8px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Section South-B (EV)</div>
                 </div>
              </div>
              
           </div>

           {/* Hover Tooltip */}
           {selectedSlot && (
              <div style={{ 
                 position: 'absolute', 
                 bottom: '24px', 
                 left: '50%', 
                 transform: 'translateX(-50%)',
                 background: 'rgba(13,18,32,0.95)', 
                 padding: '12px 24px', 
                 borderRadius: '100px', 
                 border: `1px solid ${selectedSlot.color}`,
                 boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 16px ${selectedSlot.color}40`,
                 backdropFilter: 'blur(8px)', 
                 display: 'flex',
                 alignItems: 'center',
                 gap: '12px',
                 zIndex: 30,
                 animation: 'slideUp 0.2s ease-out'
              }}>
                 <MapPin size={18} color={selectedSlot.color} />
                 <div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff', marginRight: '8px' }}>A{selectedSlot.num.toString().padStart(2, '0')}</span>
                    <span style={{ fontSize: '0.8rem', color: selectedSlot.color }}>{selectedSlot.status}</span>
                 </div>
              </div>
           )}

           {/* Legend */}
           <div style={{ position: 'absolute', top: '24px', right: '24px', background: 'rgba(13,18,32,0.8)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', fontSize: '0.75rem', color: '#94a3b8', zIndex: 10 }}>
              <div style={{ fontWeight: 600, marginBottom: '8px', color: '#f1f5f9' }}>Legend</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                 <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(16,185,129,0.2)', border: '1px solid #10b981' }}></div> Available
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                 <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(239,68,68,0.2)', border: '1px solid #ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Car size={8} color="#ef4444" />
                 </div> Occupied
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                 <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(245,158,11,0.2)', border: '1px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                 </div> Reserved
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                 <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: 'rgba(139,92,246,0.2)', border: '1px solid #8b5cf6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={8} color="#8b5cf6" />
                 </div> EV Station
              </div>
           </div>
           
           {/* Entry/Exit Indicators */}
           <div style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Entrance</div>
              <div style={{ width: '0', height: '0', borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '12px solid #10b981' }}></div>
           </div>
           <div style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }}>
              <div style={{ width: '0', height: '0', borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '12px solid #ef4444' }}></div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Exit</div>
           </div>
           
        </div>
      </div>

      {/* Booking Modal via Live Map */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)} style={{ zIndex: 100 }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '8px' }}>Reserve Slot {bookingSlot}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--clr-text-muted)', marginBottom: 'var(--space-6)' }}>Direct booking via Live Map</p>
            
            <form onSubmit={handleCreateBooking}>
              <div className="input-wrap">
                <label className="input-label">Driver Name</label>
                <input 
                  type="text" 
                  className="input" 
                  placeholder="E.g. John Doe"
                  value={formData.user}
                  onChange={(e) => setFormData({...formData, user: e.target.value})}
                  required 
                />
              </div>
              
              <div className="input-wrap">
                <label className="input-label">Duration</label>
                <select 
                  className="select"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                >
                  <option value="1 Hour">1 Hour (Standard)</option>
                  <option value="2 Hours">2 Hours</option>
                  <option value="4 Hours">4 Hours (Half Day)</option>
                  <option value="8 Hours">8 Hours (Full Day)</option>
                </select>
              </div>
              
              <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Confirm Booking
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
