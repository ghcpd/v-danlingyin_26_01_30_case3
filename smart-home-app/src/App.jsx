import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SmartHomeProvider } from './context/SmartHomeContext';
import HomeOverview from './pages/HomeOverview/HomeOverview';
import RoomDetail from './pages/RoomDetail/RoomDetail';
import './App.css';

/**
 * App: Root component with routing and context provider
 * 
 * Structure:
 * - SmartHomeProvider wraps the entire app for state management
 * - Router handles navigation between screens
 * - Routes define the screen hierarchy
 * 
 * State Propagation Flow:
 * 1. User interacts with device control (toggle, adjust temp)
 * 2. Component calls context method (toggleDevice, updateDeviceValue)
 * 3. Context updates state and triggers re-render
 * 4. All components consuming context receive updated state
 * 5. UI reflects changes immediately with visual feedback
 */
function App() {
  return (
    <SmartHomeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomeOverview />} />
          <Route path="/room/:roomId" element={<RoomDetail />} />
        </Routes>
      </Router>
    </SmartHomeProvider>
  );
}

export default App;
