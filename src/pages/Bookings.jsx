import React, { useState, useContext, useEffect } from 'react';
import { Plus, Search, Calendar, Clock, MapPin, CheckCircle, XCircle } from 'lucide-react';
import { ParkingContext } from '../ParkingContext';

export default function Bookings() {
  const { bookings, addBooking, updateBooking, getSimulatedStatus } = useContext(ParkingContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  
  const [formData, setFormData] = useState({
    user: '', slot: '', duration: '1 Hour', status: 'Upcoming'
  });
  const [slotStatusError, setSlotStatusError] = useState('');
  const [slotStatusOk, setSlotStatusOk] = useState(false);

  // If in edit mode, editingBooking is not null, so the slot validity check behaves slightly differently
  useEffect(() => {
    if (showModal && formData.slot.length >= 2) {
       validateSlot(formData.slot);
    }
  }, [formData.slot, showModal]);

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.user.toLowerCase().includes(searchTerm.toLowerCase()) || b.slot.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' ? true : b.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Active': return 'badge-occupied';
      case 'Upcoming': return 'badge-reserved';
      case 'Completed': return 'badge-available';
      default: return '';
    }
  };

  const validateSlot = (val) => {
    const originalSlot = editingBooking ? editingBooking.slot : null;
    
    setSlotStatusError('');
    setSlotStatusOk(false);

    if (val.length >= 2) {
      const match = val.match(/^A(\d{1,2})$/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num >= 1 && num <= 40) {
           // If it's the exact same slot they already have, it's valid
           if (originalSlot === val) {
              setSlotStatusOk(true);
              return;
           }

           const status = getSimulatedStatus(num);
           if (status === 'Occupied' || status === 'Reserved') {
              setSlotStatusError(`Slot ${val} is currently ${status}`);
           } else {
              setSlotStatusOk(true);
           }
        } else {
           setSlotStatusError(`Slot ${val} does not exist`);
        }
      } else if (val.startsWith('EV')) {
         // Allow simple EV overrides
         setSlotStatusOk(true);
      } else {
         setSlotStatusError(`Invalid format. Use A01-A40`);
      }
    }
  };

  const handleEditClick = (b) => {
     setEditingBooking(b);
     setFormData({
        user: b.user,
        slot: b.slot,
        duration: b.duration,
        status: b.status
     });
     setShowModal(true);
  };

  const handleCreateOrUpdateBooking = (e) => {
    e.preventDefault();
    if (!slotStatusOk) return;

    if (editingBooking) {
       updateBooking({
          ...editingBooking,
          user: formData.user,
          slot: formData.slot.toUpperCase(),
          duration: formData.duration,
          status: formData.status
       });
    } else {
       addBooking({
         id: `B-${Math.floor(Math.random() * 9000 + 1000)}`,
         user: formData.user,
         slot: formData.slot.toUpperCase(),
         duration: formData.duration,
         status: 'Upcoming',
         time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
       });
    }
    
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBooking(null);
    setFormData({ user: '', slot: '', duration: '1 Hour', status: 'Upcoming' });
    setSlotStatusOk(false);
    setSlotStatusError('');
  };

  return (
    <div className="page-inner">
      <div className="section-header" style={{ marginBottom: 'var(--space-6)' }}>
         <div className="section-title">Manage Bookings</div>
         <button className="btn btn-primary" onClick={() => setShowModal(true)}>
           <Plus size={16} /> New Booking
         </button>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
         <div style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-4)', borderBottom: '1px solid var(--clr-border)', background: 'rgba(13, 18, 32, 0.4)' }}>
           <div className="search-input-wrap" style={{ flex: 1, position: 'relative' }}>
              <Search className="search-icon" size={16} />
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search by ID, User, or Slot..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <select className="select" value={filter} onChange={(e) => setFilter(e.target.value)} style={{ width: '150px' }}>
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
           </select>
         </div>

         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
               <tr style={{ background: 'var(--clr-bg-deep)', borderBottom: '1px solid var(--clr-border)', textAlign: 'left', fontSize: '0.8rem', color: 'var(--clr-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <th style={{ padding: 'var(--space-4)' }}>Booking ID</th>
                  <th style={{ padding: 'var(--space-4)' }}>Driver Name</th>
                  <th style={{ padding: 'var(--space-4)' }}>Slot</th>
                  <th style={{ padding: 'var(--space-4)' }}>Duration</th>
                  <th style={{ padding: 'var(--space-4)' }}>Status</th>
                  <th style={{ padding: 'var(--space-4)' }}>Actions</th>
               </tr>
            </thead>
            <tbody>
               {filteredBookings.map((b, i) => (
                 <tr key={i} style={{ borderBottom: '1px solid var(--clr-border)', transition: 'background 0.2s' }}>
                    <td style={{ padding: 'var(--space-4)', fontWeight: '600' }}>{b.id}</td>
                    <td style={{ padding: 'var(--space-4)' }}>{b.user}</td>
                    <td style={{ padding: 'var(--space-4)' }}><span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} color="var(--clr-text-muted)"/> {b.slot}</span></td>
                    <td style={{ padding: 'var(--space-4)', color: 'var(--clr-text-secondary)' }}>{b.duration}</td>
                    <td style={{ padding: 'var(--space-4)' }}><span className={`badge ${getStatusBadge(b.status)}`}>{b.status}</span></td>
                    <td style={{ padding: 'var(--space-4)' }}>
                       <button className="btn btn-outline btn-sm" onClick={() => handleEditClick(b)}>Edit</button>
                    </td>
                 </tr>
               ))}
               {filteredBookings.length === 0 && (
                 <tr>
                   <td colSpan="6" style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--clr-text-muted)' }}>No bookings found.</td>
                 </tr>
               )}
            </tbody>
         </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal} style={{ zIndex: 100 }}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
               <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>{editingBooking ? 'Edit Booking' : 'Create New Booking'}</h2>
            </div>
            <form onSubmit={handleCreateOrUpdateBooking}>
               <div className="input-wrap">
                  <label className="input-label">Driver Name</label>
                  <input type="text" className="input" placeholder="John Doe" value={formData.user} onChange={e => setFormData({...formData, user: e.target.value})} required />
               </div>
               
               <div className="input-wrap">
                  <label className="input-label">Slot Number (e.g. A22)</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                       type="text" 
                       className="input" 
                       placeholder="A01" 
                       value={formData.slot} 
                       onChange={(e) => setFormData({...formData, slot: e.target.value.toUpperCase()})} 
                       style={{ 
                         borderColor: slotStatusError ? 'var(--clr-error)' : slotStatusOk ? 'var(--clr-success)' : 'var(--clr-border)',
                         paddingRight: '40px'
                       }} 
                       required 
                    />
                    <div style={{ position: 'absolute', right: '12px', top: '12px' }}>
                       {slotStatusError && <XCircle size={18} color="var(--clr-error)" />}
                       {slotStatusOk && <CheckCircle size={18} color="var(--clr-success)" />}
                    </div>
                  </div>
                  {slotStatusError && <div style={{ fontSize: '0.75rem', color: 'var(--clr-error)', marginTop: '6px' }}>{slotStatusError}</div>}
                  {slotStatusOk && <div style={{ fontSize: '0.75rem', color: 'var(--clr-success)', marginTop: '6px' }}>Slot is valid</div>}
               </div>

               <div className="input-wrap">
                  <label className="input-label">Duration</label>
                  <select className="select" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})}>
                     <option value="1 Hour">1 Hour</option>
                     <option value="2 Hours">2 Hours</option>
                     <option value="4 Hours">4 Hours</option>
                     <option value="8 Hours">8 Hours</option>
                  </select>
               </div>
               
               {editingBooking && (
                  <div className="input-wrap">
                     <label className="input-label">Status</label>
                     <select className="select" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                        <option value="Upcoming">Upcoming</option>
                        <option value="Active">Active</option>
                        <option value="Completed">Completed</option>
                     </select>
                  </div>
               )}

               <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', opacity: slotStatusOk ? 1 : 0.5, cursor: slotStatusOk ? 'pointer' : 'not-allowed' }} disabled={!slotStatusOk}>
                    {editingBooking ? 'Save Changes' : 'Confirm Book'}
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={closeModal} style={{ flex: 1, justifyContent: 'center' }}>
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
