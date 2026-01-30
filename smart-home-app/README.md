# Smart Home Control Panel

A complete web application for monitoring and controlling smart home devices across different rooms.

## Overview

This application demonstrates a fully functional smart home control interface with real-time state management, interactive device controls, and seamless navigation between screens.

## Features

### Core Functionality
- **Multi-Room Management**: Organize devices across Living Room, Bedroom, and Kitchen
- **Device Types Supported**:
  - **Lights**: Toggle on/off with visual feedback
  - **Thermostats**: Adjust temperature (60-80°F), toggle on/off
  - **Smart Plugs**: Toggle on/off power state
- **Real-Time Updates**: Immediate visual feedback on all interactions
- **Responsive Navigation**: Seamless transitions between overview and detail screens

### User Interface
- **Home Overview Screen**: 
  - View all rooms at a glance
  - See device count and status summaries
  - Visual status bars showing active/inactive device ratio
  - Click any room card to view details
  
- **Room Detail Screen**: 
  - View all devices in a specific room
  - Interactive device controls
  - Back navigation to home
  - Real-time device status updates

## Technology Stack

- **React 18**: UI component library
- **React Router DOM**: Client-side routing and navigation
- **Vite**: Fast build tool and dev server
- **Context API**: Global state management
- **CSS3**: Styling with transitions and animations

## Architecture

### Application Structure
```
src/
├── components/
│   └── devices/
│       ├── DeviceCard.jsx       # Factory component for device rendering
│       ├── LightControl.jsx     # Light device control
│       ├── ThermostatControl.jsx # Thermostat control with temp adjustment
│       ├── PlugControl.jsx      # Smart plug control
│       └── DeviceCard.css       # Device styling
├── context/
│   └── SmartHomeContext.jsx     # Global state management
├── data/
│   └── mockData.js              # Mock room and device data
├── pages/
│   ├── HomeOverview/
│   │   ├── HomeOverview.jsx     # Main landing screen
│   │   └── HomeOverview.css
│   └── RoomDetail/
│       ├── RoomDetail.jsx       # Room detail screen
│       └── RoomDetail.css
├── types/
│   └── index.js                 # Type definitions
├── App.jsx                      # Root component with routing
└── main.jsx                     # Application entry point
```

### Data Models

#### Room
```javascript
{
  id: number,
  name: string
}
```

#### Device
```javascript
{
  id: number,
  roomId: number,
  type: 'light' | 'thermostat' | 'plug',
  name: string,
  status: 'on' | 'off',
  value: number | null  // For thermostat temperature
}
```

### State Management Flow

The application uses React Context API for centralized state management:

1. **State Container**: `SmartHomeContext` holds all rooms and devices
2. **State Updates**: Components call context methods to update state
3. **State Propagation**: All consuming components automatically re-render
4. **Visual Feedback**: UI updates immediately reflect state changes

#### State Update Methods

- **`toggleDevice(deviceId)`**: Toggle device on/off status
- **`updateDeviceValue(deviceId, value)`**: Update device value (e.g., temperature)
- **`getDevicesByRoom(roomId)`**: Retrieve devices for a specific room
- **`getRoomStats(roomId)`**: Get device statistics for a room

### Component Interaction Flow

```
User Interaction
    ↓
Device Control Component (LightControl, ThermostatControl, etc.)
    ↓
Context Method (toggleDevice, updateDeviceValue)
    ↓
State Update (React setState)
    ↓
Re-render Trigger
    ↓
All Consuming Components Update
    ↓
Visual Feedback (CSS transitions, color changes)
```

## Running the Application

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation & Start

```bash
cd smart-home-app
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

## Key Implementation Details

### Immediate Visual Feedback
- **CSS Transitions**: All state changes trigger smooth visual transitions
- **Color Coding**: 
  - Green borders/indicators for active devices
  - Gray for inactive devices
  - Blue for interactive elements
- **Button States**: Toggle buttons change color based on current state
- **Status Indicators**: ON/OFF badges with color differentiation

### Device Control Behaviors

#### Light Control
- Single toggle button
- Immediate on/off switching
- Visual state indication with border and status badge

#### Thermostat Control
- Temperature display (when on)
- Increment/decrement buttons (± 1°F)
- Range limits: 60-80°F
- Buttons disabled at min/max temperatures
- Temperature adjustment only when thermostat is on
- Toggle on/off functionality

#### Smart Plug Control
- Simple on/off toggle
- Visual feedback matching light controls
- Status badge indicating power state

### Navigation
- **Home to Room**: Click any room card
- **Room to Home**: Back button in room detail header
- **URL-based routing**: Supports direct navigation via URL

## Mock Data

The application uses simulated data with realistic device configurations:
- 3 rooms (Living Room, Bedroom, Kitchen)
- 9 total devices distributed across rooms
- Mix of device types in each room
- Pre-configured states for demonstration

## Design Decisions

### Why Context API?
- Lightweight solution for this application size
- Built-in to React (no additional dependencies)
- Simple provider pattern
- Sufficient for global device state management

### Why Component-per-Device-Type?
- Separation of concerns
- Type-specific behaviors (e.g., temperature adjustment)
- Easy to extend with new device types
- Maintainable and testable

### Desktop-First Approach
- Grid layouts optimize for wider screens
- Card-based design works well on desktop
- Focus on functionality over mobile optimization

## Future Enhancements

Potential improvements for production:
- Add device addition/removal functionality
- Implement device scheduling
- Add user authentication
- Persist state to local storage or backend
- Add device grouping and scenes
- Implement real device integration APIs
- Add mobile-responsive layouts
- Include error handling and loading states

## License

MIT License - Feel free to use this code for learning and projects.

