import { DeviceType, DeviceStatus } from '../types';

/**
 * Mock Data for Smart Home Application
 * Includes rooms and devices with realistic configurations
 */

export const initialRooms = [
  { id: 1, name: 'Living Room' },
  { id: 2, name: 'Bedroom' },
  { id: 3, name: 'Kitchen' }
];

export const initialDevices = [
  // Living Room Devices
  {
    id: 1,
    roomId: 1,
    type: DeviceType.LIGHT,
    name: 'Ceiling Light',
    status: DeviceStatus.ON,
    value: null
  },
  {
    id: 2,
    roomId: 1,
    type: DeviceType.THERMOSTAT,
    name: 'Main Thermostat',
    status: DeviceStatus.ON,
    value: 72 // Temperature in Fahrenheit
  },
  {
    id: 3,
    roomId: 1,
    type: DeviceType.PLUG,
    name: 'TV Smart Plug',
    status: DeviceStatus.OFF,
    value: null
  },
  
  // Bedroom Devices
  {
    id: 4,
    roomId: 2,
    type: DeviceType.LIGHT,
    name: 'Bedside Lamp',
    status: DeviceStatus.OFF,
    value: null
  },
  {
    id: 5,
    roomId: 2,
    type: DeviceType.LIGHT,
    name: 'Ceiling Light',
    status: DeviceStatus.ON,
    value: null
  },
  {
    id: 6,
    roomId: 2,
    type: DeviceType.PLUG,
    name: 'Fan Smart Plug',
    status: DeviceStatus.ON,
    value: null
  },
  
  // Kitchen Devices
  {
    id: 7,
    roomId: 3,
    type: DeviceType.LIGHT,
    name: 'Overhead Light',
    status: DeviceStatus.ON,
    value: null
  },
  {
    id: 8,
    roomId: 3,
    type: DeviceType.PLUG,
    name: 'Coffee Maker Plug',
    status: DeviceStatus.OFF,
    value: null
  },
  {
    id: 9,
    roomId: 3,
    type: DeviceType.THERMOSTAT,
    name: 'Kitchen Thermostat',
    status: DeviceStatus.ON,
    value: 68
  }
];
