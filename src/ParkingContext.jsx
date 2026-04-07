import React, { createContext, useState, useEffect } from 'react';

export const ParkingContext = createContext();

export function ParkingProvider({ children }) {
  // Initialize with localStorage or default mock data
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('parksmart_bookings');
    if (saved) {
       return JSON.parse(saved);
    }
    return [
      { id: 'B-7821', user: 'Alex Walker', slot: 'A12', duration: '2 Hours', status: 'Active', time: '10:30 AM' },
      { id: 'B-7822', user: 'Sarah Jenkins', slot: 'B04', duration: '1 Hour', status: 'Completed', time: '09:15 AM' },
      { id: 'B-7823', user: 'Mike Ross', slot: 'C22', duration: '4 Hours', status: 'Active', time: '11:00 AM' },
      { id: 'B-7824', user: 'Emily Chen', slot: 'A05', duration: '3 Hours', status: 'Upcoming', time: '02:00 PM' },
      { id: 'B-7825', user: 'David Kim', slot: 'EV-02', duration: '5 Hours', status: 'Active', time: '08:45 AM' },
    ];
  });

  // Save to localStorage whenever bookings change
  useEffect(() => {
    localStorage.setItem('parksmart_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (newBooking) => {
    setBookings([newBooking, ...bookings]);
  };

  const updateBooking = (updatedBooking) => {
    setBookings(bookings.map(b => b.id === updatedBooking.id ? updatedBooking : b));
  };

  // Helper to dynamically check slot status based on math AND actual active global bookings
  const getSimulatedStatus = (num) => {
    const slotId = `A${num.toString().padStart(2, '0')}`;
    const isActiveBooking = bookings.some(b => b.slot === slotId && (b.status === 'Active' || b.status === 'Upcoming'));
    
    if (isActiveBooking) return 'Occupied';
    
    const i = num - 1;
    if (i % 3 === 0) return 'Occupied';
    if (i % 7 === 0) return 'Reserved';
    if (i % 9 === 0) return 'EV Available';
    return 'Available';
  };

  return (
    <ParkingContext.Provider value={{ bookings, addBooking, updateBooking, getSimulatedStatus }}>
      {children}
    </ParkingContext.Provider>
  );
}
