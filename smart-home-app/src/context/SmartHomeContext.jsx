import React, { createContext, useContext, useState } from 'react';
import { initialRooms, initialDevices } from '../data/mockData';

/**
 * SmartHomeContext: Global state management for the application
 * 
 * State Management:
 * - rooms: Array of all rooms
 * - devices: Array of all devices
 * 
 * State Updates:
 * - toggleDevice: Toggle on/off status of a device
 * - updateDeviceValue: Update numeric value (e.g., thermostat temperature)
 * 
 * State Propagation:
 * All components that consume this context will automatically re-render
 * when state changes, ensuring immediate visual feedback across the UI.
 */

const SmartHomeContext = createContext();

export const useSmartHome = () => {
  const context = useContext(SmartHomeContext);
  if (!context) {
    throw new Error('useSmartHome must be used within SmartHomeProvider');
  }
  return context;
};

export const SmartHomeProvider = ({ children }) => {
  const [rooms] = useState(initialRooms);
  const [devices, setDevices] = useState(initialDevices);

  /**
   * Toggle device status between ON and OFF
   * Provides immediate state update that propagates to all consuming components
   */
  const toggleDevice = (deviceId) => {
    setDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId
          ? { ...device, status: device.status === 'on' ? 'off' : 'on' }
          : device
      )
    );
  };

  /**
   * Update device value (e.g., thermostat temperature)
   * Ensures immediate visual feedback in UI components
   */
  const updateDeviceValue = (deviceId, newValue) => {
    setDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId
          ? { ...device, value: newValue }
          : device
      )
    );
  };

  /**
   * Get all devices for a specific room
   */
  const getDevicesByRoom = (roomId) => {
    return devices.filter(device => device.roomId === roomId);
  };

  /**
   * Get room by ID
   */
  const getRoomById = (roomId) => {
    return rooms.find(room => room.id === parseInt(roomId));
  };

  /**
   * Get device statistics for a room
   */
  const getRoomStats = (roomId) => {
    const roomDevices = getDevicesByRoom(roomId);
    const onDevices = roomDevices.filter(d => d.status === 'on').length;
    return {
      total: roomDevices.length,
      on: onDevices,
      off: roomDevices.length - onDevices
    };
  };

  const value = {
    rooms,
    devices,
    toggleDevice,
    updateDeviceValue,
    getDevicesByRoom,
    getRoomById,
    getRoomStats
  };

  return (
    <SmartHomeContext.Provider value={value}>
      {children}
    </SmartHomeContext.Provider>
  );
};
