import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSmartHome } from '../../context/SmartHomeContext';
import './HomeOverview.css';

/**
 * HomeOverview: Main landing screen showing all rooms and device summaries
 * 
 * Features:
 * - Display all rooms as cards
 * - Show device count and status summary for each room
 * - Navigate to room details on click
 * - Real-time updates via context
 */
const HomeOverview = () => {
  const navigate = useNavigate();
  const { rooms, getRoomStats } = useSmartHome();

  const handleRoomClick = (roomId) => {
    navigate(`/room/${roomId}`);
  };

  return (
    <div className="home-overview">
      <header className="app-header">
        <h1>🏠 Smart Home Control Panel</h1>
        <p>Monitor and control all your devices</p>
      </header>

      <div className="rooms-grid">
        {rooms.map(room => {
          const stats = getRoomStats(room.id);
          return (
            <div 
              key={room.id}
              className="room-card"
              onClick={() => handleRoomClick(room.id)}
            >
              <div className="room-header">
                <h2>{room.name}</h2>
                <span className="room-arrow">→</span>
              </div>
              
              <div className="room-stats">
                <div className="stat-item">
                  <span className="stat-label">Total Devices</span>
                  <span className="stat-value">{stats.total}</span>
                </div>
                
                <div className="stat-item">
                  <span className="stat-label">Active</span>
                  <span className="stat-value active">{stats.on}</span>
                </div>
                
                <div className="stat-item">
                  <span className="stat-label">Inactive</span>
                  <span className="stat-value inactive">{stats.off}</span>
                </div>
              </div>

              <div className="status-bar">
                <div 
                  className="status-fill"
                  style={{ 
                    width: `${stats.total > 0 ? (stats.on / stats.total) * 100 : 0}%` 
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomeOverview;
