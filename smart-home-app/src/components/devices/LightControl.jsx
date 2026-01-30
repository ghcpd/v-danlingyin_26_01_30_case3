import React from 'react';
import { useSmartHome } from '../../context/SmartHomeContext';
import './DeviceCard.css';

/**
 * LightControl: Interactive component for controlling light devices
 * 
 * Features:
 * - Toggle on/off with visual feedback
 * - Clear status indication with color coding
 * - Immediate state propagation via context
 */
const LightControl = ({ device }) => {
  const { toggleDevice } = useSmartHome();
  const isOn = device.status === 'on';

  const handleToggle = () => {
    toggleDevice(device.id);
  };

  return (
    <div className={`device-card light ${isOn ? 'active' : 'inactive'}`}>
      <div className="device-header">
        <div className="device-icon">💡</div>
        <h3>{device.name}</h3>
      </div>
      
      <div className="device-status">
        <span className={`status-indicator ${isOn ? 'on' : 'off'}`}>
          {isOn ? 'ON' : 'OFF'}
        </span>
      </div>
      
      <div className="device-controls">
        <button 
          className={`toggle-button ${isOn ? 'on' : 'off'}`}
          onClick={handleToggle}
        >
          Turn {isOn ? 'Off' : 'On'}
        </button>
      </div>
    </div>
  );
};

export default LightControl;
