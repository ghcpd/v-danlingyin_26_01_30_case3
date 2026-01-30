import React from 'react';
import { useSmartHome } from '../../context/SmartHomeContext';
import './DeviceCard.css';

/**
 * ThermostatControl: Interactive component for controlling thermostat devices
 * 
 * Features:
 * - Increment/decrement temperature controls
 * - Real-time temperature display
 * - Toggle on/off functionality
 * - Temperature range: 60-80°F
 */
const ThermostatControl = ({ device }) => {
  const { toggleDevice, updateDeviceValue } = useSmartHome();
  const isOn = device.status === 'on';
  const temperature = device.value || 70;

  const handleToggle = () => {
    toggleDevice(device.id);
  };

  const adjustTemperature = (delta) => {
    if (!isOn) return; // Only allow adjustment when on
    
    const newTemp = Math.max(60, Math.min(80, temperature + delta));
    updateDeviceValue(device.id, newTemp);
  };

  return (
    <div className={`device-card thermostat ${isOn ? 'active' : 'inactive'}`}>
      <div className="device-header">
        <div className="device-icon">🌡️</div>
        <h3>{device.name}</h3>
      </div>
      
      <div className="device-status">
        <span className={`status-indicator ${isOn ? 'on' : 'off'}`}>
          {isOn ? 'ON' : 'OFF'}
        </span>
      </div>
      
      {isOn && (
        <div className="temperature-display">
          <span className="temp-value">{temperature}°F</span>
        </div>
      )}
      
      <div className="device-controls">
        {isOn && (
          <div className="temp-controls">
            <button 
              className="temp-button"
              onClick={() => adjustTemperature(-1)}
              disabled={temperature <= 60}
            >
              −
            </button>
            <button 
              className="temp-button"
              onClick={() => adjustTemperature(1)}
              disabled={temperature >= 80}
            >
              +
            </button>
          </div>
        )}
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

export default ThermostatControl;
