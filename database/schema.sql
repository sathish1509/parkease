-- PostgreSQL Schema for Smart Parking System
-- Document Version: 1.0 based on PRD

CREATE TYPE user_role AS ENUM ('driver', 'operator', 'admin');
CREATE TYPE booking_status AS ENUM ('active', 'completed', 'cancelled');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');

CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'driver',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Vehicles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES Users(id) ON DELETE CASCADE,
    license_plate VARCHAR(50) NOT NULL,
    vehicle_type VARCHAR(50) DEFAULT 'car',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ParkingZones (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location_lat DECIMAL(10, 8) NOT NULL,
    location_lng DECIMAL(11, 8) NOT NULL,
    total_slots INTEGER NOT NULL DEFAULT 0,
    operator_id INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ParkingSlots (
    id SERIAL PRIMARY KEY,
    zone_id INTEGER NOT NULL REFERENCES ParkingZones(id) ON DELETE CASCADE,
    name VARCHAR(50) NOT NULL,
    is_ev BOOLEAN DEFAULT FALSE,
    base_price_per_hour DECIMAL(8, 2) NOT NULL,
    device_id VARCHAR(100) UNIQUE, -- Maps to IoT Device ID / Firebase ID
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IoTDevices (
    id VARCHAR(100) PRIMARY KEY,
    slot_id INTEGER REFERENCES ParkingSlots(id) ON DELETE SET NULL,
    firmware_version VARCHAR(50),
    status VARCHAR(50) DEFAULT 'offline', -- 'online', 'offline', 'fault'
    last_ping TIMESTAMP WITH TIME ZONE,
    installed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Bookings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES Users(id),
    slot_id INTEGER NOT NULL REFERENCES ParkingSlots(id),
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    status booking_status DEFAULT 'active',
    total_amount DECIMAL(8, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Payments (
    id SERIAL PRIMARY KEY,
    booking_id INTEGER NOT NULL REFERENCES Bookings(id) ON DELETE CASCADE,
    amount DECIMAL(8, 2) NOT NULL,
    payment_method VARCHAR(100),
    status payment_status DEFAULT 'pending',
    transaction_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_parking_slots_zone ON ParkingSlots(zone_id);
CREATE INDEX idx_bookings_user ON Bookings(user_id);
CREATE INDEX idx_bookings_slot ON Bookings(slot_id);
CREATE INDEX idx_bookings_time ON Bookings(start_time, end_time);
