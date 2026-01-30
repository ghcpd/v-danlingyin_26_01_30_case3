import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSmartHome } from '../../context/SmartHomeContext';
import DeviceCard from '../../components/devices/DeviceCard';
import './RoomDetail.css';

/**
 * RoomDetail: Detailed view of a specific room showing all its devices
 * 
 * Features:
 * - Display all devices in the room
 * - Interactive device controls
 * - Back navigation to home
 * - Real-time device status updates
 */
const RoomDetail = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { getRoomById, getDevicesByRoom } = useSmartHome();

  const room = getRoomById(roomId);
  const devices = getDevicesByRoom(parseInt(roomId));

  if (!room) {
    return (
      <div className="room-detail">
        <div className="error-message">
          <h2>Room not found</h2>
          <button onClick={() => navigate('/')}>Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="room-detail">
      <header className="room-detail-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
        <h1>{room.name}</h1>
        <p>{devices.length} device{devices.length !== 1 ? 's' : ''}</p>
      </header>

      {devices.length === 0 ? (
        <div className="no-devices">
          <p>No devices in this room</p>
        </div>
      ) : (
        <div className="devices-grid">
          {devices.map(device => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RoomDetail;
