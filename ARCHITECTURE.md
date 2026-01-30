# Smart Home Control Panel - Architecture Documentation

## Application Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         BROWSER                                  │
│                    http://localhost:5173                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       main.jsx (Entry Point)                     │
│                   Renders App into #root                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         App.jsx                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │         SmartHomeProvider (Context)                        │ │
│  │  - Manages global state (rooms, devices)                  │ │
│  │  - Provides state update methods                          │ │
│  │  - Triggers re-renders on state changes                   │ │
│  │                                                            │ │
│  │    ┌─────────────────────────────────────────────────┐   │ │
│  │    │         Router (React Router DOM)                │   │ │
│  │    │                                                   │   │ │
│  │    │    Routes:                                        │   │ │
│  │    │    ┌──────────────────────────────────────────┐ │   │ │
│  │    │    │  / → HomeOverview                        │ │   │ │
│  │    │    │  /room/:roomId → RoomDetail              │ │   │ │
│  │    │    └──────────────────────────────────────────┘ │   │ │
│  │    └─────────────────────────────────────────────────┘   │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴────────────┐
                ▼                          ▼
┌───────────────────────────┐  ┌───────────────────────────┐
│    HomeOverview.jsx       │  │    RoomDetail.jsx         │
│                           │  │                           │
│  Consumes Context:        │  │  Consumes Context:        │
│  - rooms                  │  │  - getRoomById()          │
│  - getRoomStats()         │  │  - getDevicesByRoom()     │
│                           │  │                           │
│  Displays:                │  │  Displays:                │
│  - All room cards         │  │  - Room header            │
│  - Device statistics      │  │  - Device grid            │
│  - Status bars            │  │  - Back navigation        │
│                           │  │                           │
│  Navigation:              │  │  Renders:                 │
│  - Click room → Detail    │  │  - Multiple DeviceCards   │
└───────────────────────────┘  └───────────────────────────┘
                                            │
                                            ▼
                              ┌──────────────────────────┐
                              │   DeviceCard.jsx         │
                              │   (Factory Component)    │
                              │                          │
                              │   Switch on device.type: │
                              └──────────────────────────┘
                                            │
                    ┌───────────────────────┼───────────────────────┐
                    ▼                       ▼                       ▼
        ┌───────────────────┐  ┌───────────────────┐  ┌───────────────────┐
        │ LightControl.jsx  │  │ThermostatControl  │  │  PlugControl.jsx  │
        │                   │  │                   │  │                   │
        │ Consumes:         │  │ Consumes:         │  │ Consumes:         │
        │ - toggleDevice()  │  │ - toggleDevice()  │  │ - toggleDevice()  │
        │                   │  │ - updateValue()   │  │                   │
        │                   │  │                   │  │                   │
        │ Features:         │  │ Features:         │  │ Features:         │
        │ - On/Off toggle   │  │ - Temp display    │  │ - On/Off toggle   │
        │ - Status badge    │  │ - +/- buttons     │  │ - Status badge    │
        │ - Visual feedback │  │ - Range limits    │  │ - Visual feedback │
        └───────────────────┘  └───────────────────┘  └───────────────────┘
```

## State Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                      State Management Flow                          │
└─────────────────────────────────────────────────────────────────────┘

1. USER INTERACTION
   │
   │  User clicks button (e.g., "Turn Off Light")
   │
   ▼
┌─────────────────────────────────────────────────────────────┐
│  Component Event Handler                                     │
│  const handleToggle = () => toggleDevice(device.id)          │
└─────────────────────────────────────────────────────────────┘
   │
   ▼
2. CONTEXT METHOD CALL
   │
   │  toggleDevice(deviceId) called from context
   │
   ▼
┌─────────────────────────────────────────────────────────────┐
│  SmartHomeContext.toggleDevice()                             │
│  setDevices(prevDevices =>                                   │
│    prevDevices.map(device =>                                 │
│      device.id === deviceId                                  │
│        ? { ...device, status: newStatus }                    │
│        : device                                              │
│    )                                                         │
│  )                                                           │
└─────────────────────────────────────────────────────────────┘
   │
   ▼
3. REACT STATE UPDATE
   │
   │  setState triggers React's reconciliation
   │
   ▼
┌─────────────────────────────────────────────────────────────┐
│  Context Value Changes                                       │
│  - devices array updated immutably                           │
│  - Context provider detects change                           │
└─────────────────────────────────────────────────────────────┘
   │
   ▼
4. RE-RENDER TRIGGER
   │
   │  All components consuming context are notified
   │
   ▼
┌─────────────────────────────────────────────────────────────┐
│  Components Re-render                                        │
│  - HomeOverview (updates stats)                              │
│  - RoomDetail (updates device grid)                          │
│  - DeviceCard (updates visual state)                         │
│  - LightControl/ThermostatControl/PlugControl                │
└─────────────────────────────────────────────────────────────┘
   │
   ▼
5. VISUAL UPDATE
   │
   │  CSS classes change based on new state
   │
   ▼
┌─────────────────────────────────────────────────────────────┐
│  UI Updates with Transitions                                 │
│  - Border color changes (green ↔ gray)                       │
│  - Status badge updates (ON ↔ OFF)                           │
│  - Button text changes ("Turn Off" ↔ "Turn On")              │
│  - CSS transitions provide smooth animation (0.3s ease)      │
└─────────────────────────────────────────────────────────────┘
   │
   ▼
6. USER SEES FEEDBACK
   │
   │  Immediate visual confirmation of action
   │
   └──> Process complete (typically < 100ms total)
```

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     DATA SOURCES                             │
├─────────────────────────────────────────────────────────────┤
│  mockData.js                                                 │
│  ├── initialRooms: Room[]                                    │
│  └── initialDevices: Device[]                                │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Imported into
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              SmartHomeContext (State Container)              │
├─────────────────────────────────────────────────────────────┤
│  STATE:                                                      │
│  ├── rooms: Room[]          (static)                         │
│  └── devices: Device[]      (dynamic)                        │
│                                                              │
│  METHODS:                                                    │
│  ├── toggleDevice(deviceId)                                  │
│  ├── updateDeviceValue(deviceId, value)                      │
│  ├── getDevicesByRoom(roomId) → Device[]                     │
│  ├── getRoomById(roomId) → Room                              │
│  └── getRoomStats(roomId) → { total, on, off }              │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Consumed by
                              │
          ┌───────────────────┴───────────────────┐
          │                                       │
          ▼                                       ▼
┌─────────────────────────┐         ┌─────────────────────────┐
│   HomeOverview          │         │   RoomDetail            │
├─────────────────────────┤         ├─────────────────────────┤
│ Uses:                   │         │ Uses:                   │
│ • rooms                 │         │ • getRoomById()         │
│ • getRoomStats()        │         │ • getDevicesByRoom()    │
│                         │         │                         │
│ Displays:               │         │ Displays:               │
│ • Room cards            │         │ • Room name             │
│ • Stats (total/on/off)  │         │ • Device count          │
│ • Status bars           │         │ • Device grid           │
└─────────────────────────┘         └─────────────────────────┘
                                                 │
                                                 │ Renders
                                                 ▼
                                    ┌─────────────────────────┐
                                    │  DeviceCard (Factory)   │
                                    ├─────────────────────────┤
                                    │ Props: device           │
                                    │ Renders type-specific   │
                                    │ control component       │
                                    └─────────────────────────┘
                                                 │
                          ┌──────────────────────┼──────────────────────┐
                          ▼                      ▼                      ▼
              ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
              │  LightControl    │  │ThermostatControl │  │  PlugControl     │
              ├──────────────────┤  ├──────────────────┤  ├──────────────────┤
              │ Uses:            │  │ Uses:            │  │ Uses:            │
              │ • toggleDevice() │  │ • toggleDevice() │  │ • toggleDevice() │
              │                  │  │ • updateValue()  │  │                  │
              └──────────────────┘  └──────────────────┘  └──────────────────┘
```

## Component Hierarchy

```
App
└── SmartHomeProvider (Context)
    └── Router
        ├── Route: /
        │   └── HomeOverview
        │       └── RoomCard (x3)
        │           ├── Room Header
        │           ├── Stats Display
        │           └── Status Bar
        │
        └── Route: /room/:roomId
            └── RoomDetail
                ├── Header (with back button)
                └── DeviceCard (x1-3 per room)
                    ├── LightControl
                    │   ├── Device Header
                    │   ├── Status Badge
                    │   └── Toggle Button
                    │
                    ├── ThermostatControl
                    │   ├── Device Header
                    │   ├── Status Badge
                    │   ├── Temperature Display
                    │   ├── Temp Buttons (+/-)
                    │   └── Toggle Button
                    │
                    └── PlugControl
                        ├── Device Header
                        ├── Status Badge
                        └── Toggle Button
```

## File Dependencies

```
main.jsx
  └─ imports App.jsx
      └─ imports SmartHomeContext.jsx
          └─ imports mockData.js
              └─ imports types/index.js

App.jsx
  └─ imports react-router-dom
      └─ imports HomeOverview.jsx
      └─ imports RoomDetail.jsx
          └─ imports DeviceCard.jsx
              └─ imports LightControl.jsx
              └─ imports ThermostatControl.jsx
              └─ imports PlugControl.jsx
                  └─ imports SmartHomeContext.jsx (useSmartHome)
```

## CSS Architecture

```
Global Styles
├── App.css (body, #root, global resets)
│
Page Styles
├── HomeOverview.css
│   ├── .home-overview
│   ├── .app-header
│   ├── .rooms-grid
│   ├── .room-card (with hover states)
│   ├── .room-stats
│   └── .status-bar
│
├── RoomDetail.css
│   ├── .room-detail
│   ├── .room-detail-header
│   ├── .back-button
│   └── .devices-grid
│
Component Styles
└── DeviceCard.css
    ├── .device-card (base styles)
    ├── .device-card.active (green border)
    ├── .device-card.inactive (gray border)
    ├── .device-header
    ├── .status-indicator (.on / .off)
    ├── .toggle-button (.on / .off)
    ├── .temperature-display (thermostat)
    └── .temp-controls (thermostat)

Transition Properties:
- all: 0.3s ease (cards, borders)
- transform: 0.2s ease (buttons)
- width: 0.5s ease (status bars)
```

## State Management Deep Dive

### Context Structure

```javascript
SmartHomeContext = {
  // State
  rooms: Room[],
  devices: Device[],
  
  // Device Operations
  toggleDevice: (deviceId: number) => void,
  updateDeviceValue: (deviceId: number, value: number) => void,
  
  // Query Operations
  getDevicesByRoom: (roomId: number) => Device[],
  getRoomById: (roomId: number) => Room,
  getRoomStats: (roomId: number) => { total, on, off }
}
```

### Immutable Update Pattern

All state updates use immutable patterns:

```javascript
// Toggle device (immutable)
setDevices(prevDevices =>
  prevDevices.map(device =>
    device.id === deviceId
      ? { ...device, status: newStatus }  // New object
      : device                            // Keep reference
  )
);

// Update value (immutable)
setDevices(prevDevices =>
  prevDevices.map(device =>
    device.id === deviceId
      ? { ...device, value: newValue }   // New object
      : device                           // Keep reference
  )
);
```

### Re-render Optimization

**Current Strategy:**
- Context updates trigger re-renders in all consumers
- For this app size (9 devices, 3 rooms), performance is excellent
- React's Virtual DOM efficiently calculates minimal updates

**Future Optimization (if needed):**
- Split context into multiple contexts (rooms vs devices)
- Use React.memo() for device components
- Implement useMemo() for computed values
- Consider Zustand or Redux for fine-grained updates

## Routing Strategy

### Route Configuration

```javascript
<Routes>
  <Route path="/" element={<HomeOverview />} />
  <Route path="/room/:roomId" element={<RoomDetail />} />
</Routes>
```

### Navigation Methods

1. **Programmatic Navigation:**
   ```javascript
   const navigate = useNavigate();
   navigate(`/room/${roomId}`);
   navigate('/');
   ```

2. **Browser Navigation:**
   - Back button supported
   - Forward button supported
   - Direct URL access supported

3. **URL Parameters:**
   ```javascript
   const { roomId } = useParams();
   const room = getRoomById(roomId);
   ```

## Summary

This architecture provides:

✅ **Clear Separation of Concerns**
- Components handle presentation
- Context handles state
- Mock data separates test data

✅ **Unidirectional Data Flow**
- State flows down from context
- Events flow up via callbacks
- Predictable and debuggable

✅ **Scalable Structure**
- Easy to add new device types
- Easy to add new screens
- Easy to integrate backend APIs

✅ **Performance**
- Fast re-renders via React
- Smooth transitions via CSS
- Optimized bundle via Vite

✅ **Maintainability**
- Clear file structure
- Type definitions
- Extensive documentation
