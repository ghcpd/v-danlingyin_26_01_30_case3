import React from 'react';
import { DeviceType } from '../../types';
import LightControl from './LightControl';
import ThermostatControl from './ThermostatControl';
import PlugControl from './PlugControl';

/**
 * DeviceCard: Factory component that renders the appropriate device control
 * based on device type
 */
const DeviceCard = ({ device }) => {
  switch (device.type) {
    case DeviceType.LIGHT:
      return <LightControl device={device} />;
    case DeviceType.THERMOSTAT:
      return <ThermostatControl device={device} />;
    case DeviceType.PLUG:
      return <PlugControl device={device} />;
    default:
      return null;
  }
};

export default DeviceCard;
