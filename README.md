# ParkSmart - IoT Smart Parking System

A premium, interactive web dashboard for real-time parking management. Designed with a sleek glassmorphism aesthetic, ParkSmart allows admins to view live slot occupancies, securely authenticate into the system, and actively manage driver reservations.

## ✨ Key Features
- **Interactive Live Map**: A dynamic, interactive floor plan. Click on available parking slots to instantly pop up an assignment window.
- **Global Context Engine**: Ensures that once a slot is booked, it perfectly syncs across the Dashboard, Live Map, and Manage Bookings pages without losing state on refresh.
- **In-Depth Booking Controls**: Seamlessly edit existing reservations, change durations, or shuffle user slots on the fly while safeguarding against overlap.
- **Secure Authentication UI**: Multi-view login and multi-step registration flow featuring mock OTP logic and localized phone formatting.

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### 1. Prerequisites
Before installing, ensure that your development machine has the core technologies installed listed in the `requirements.txt` file (specifically Node.js and its package manager).

### 2. Installation
Open your terminal, navigate directly to your project directory (`parking-project-iot`), and install the needed NPM node modules:

```bash
cd parking-project-iot
npm install
```

### 3. Running the Development Server
Once dependencies are downloaded and the `node_modules` folder has securely propagated, spin up the fast development environment:

```bash
npm run dev
```

Your terminal will log a ready address, typically `http://localhost:5173/`. Open that address within any modern web browser to interact with the dashboard!

## 🛠️ Build for Production
If you are preparing deployments, run:
```bash
npm run build
```
This efficiently bundles the React scripts into static representations located within a newly spun `/dist` directory.
