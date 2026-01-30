# Smart Home Control Panel - Visual Guide

## 🎨 Application Screens Overview

This document describes the visual appearance of the application screens.

---

## Screen 1: Home Overview (Landing Page)

**URL**: `http://localhost:5173/`

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│             🏠 Smart Home Control Panel                       │
│           Monitor and control all your devices                │
│                                                               │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐
│   Living Room     →  │ │   Bedroom        →   │ │   Kitchen        →   │
│                      │ │                      │ │                      │
│   Total Devices      │ │   Total Devices      │ │   Total Devices      │
│         3            │ │         3            │ │         3            │
│                      │ │                      │ │                      │
│   Active  Inactive   │ │   Active  Inactive   │ │   Active  Inactive   │
│     2        1       │ │     2        1       │ │     2        1       │
│                      │ │                      │ │                      │
│   ████████████░░░░   │ │   ████████████░░░░   │ │   ████████████░░░░   │
│   66% active         │ │   66% active         │ │   66% active         │
│                      │ │                      │ │                      │
└──────────────────────┘ └──────────────────────┘ └──────────────────────┘
        (Hover: lifts up, blue border, arrow moves right)
```

### Visual Elements

**Header:**
- Title: "🏠 Smart Home Control Panel" (36px, centered)
- Subtitle: "Monitor and control all your devices" (18px, gray)
- Background: Light gradient

**Room Cards:**
- **Layout**: 3 cards in grid (responsive columns)
- **Style**: White background, rounded corners (16px)
- **Border**: Transparent normally, blue on hover
- **Shadow**: Subtle drop shadow, deeper on hover
- **Hover Effect**: 
  - Lifts up (translateY -4px)
  - Blue border appears
  - Arrow icon moves right
  - Cursor: pointer

**Room Card Contents:**
- **Room Name**: Bold, 24px, left-aligned
- **Arrow**: → icon, 24px, blue, right-aligned
- **Statistics**: 3 columns (Total, Active, Inactive)
  - Total: Black text
  - Active: Green text (#4CAF50)
  - Inactive: Gray text (#999)
- **Status Bar**: 
  - Gray background, green fill
  - Width = (active devices / total) × 100%
  - Smooth animation on updates

**Color Scheme:**
- Background: #f5f5f5 (light gray)
- Cards: white (#ffffff)
- Text: #333333 (dark gray)
- Active: #4CAF50 (green)
- Inactive: #999999 (gray)
- Interactive: #2196F3 (blue)

---

## Screen 2: Room Detail

**URL**: `http://localhost:5173/room/1` (Living Room example)

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Home                                               │
│                                                               │
│  Living Room                                                  │
│  3 devices                                                    │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐
│  💡 Ceiling Light    │ │  🌡️ Main Thermostat │ │  🔌 TV Smart Plug    │
│                      │ │                      │ │                      │
│  [ ON ]  (green)     │ │  [ ON ]  (green)     │ │  [ OFF ]  (gray)     │
│                      │ │                      │ │                      │
│                      │ │      72°F            │ │                      │
│                      │ │                      │ │                      │
│                      │ │   [  -  ]  [  +  ]   │ │                      │
│                      │ │                      │ │                      │
│  [   Turn Off   ]    │ │  [   Turn Off   ]    │ │  [   Turn On    ]    │
│  (red button)        │ │  (red button)        │ │  (green button)      │
└──────────────────────┘ └──────────────────────┘ └──────────────────────┘
  (Green border)           (Green border)           (Gray border)
```

### Visual Elements

**Header:**
- **Back Button**: 
  - "← Back to Home"
  - Blue border, transparent background
  - Hover: fills with blue, white text
  - Positioned top-left
- **Room Name**: Large bold text (36px)
- **Device Count**: Subtitle (18px, gray)

**Device Grid:**
- **Layout**: Responsive grid (3-4 columns)
- **Gap**: 24px between cards
- **Style**: Cards similar to home screen

**Device Card (Active):**
- **Border**: 2px solid green (#4CAF50)
- **Shadow**: Green-tinted shadow
- **Background**: White
- **Icon**: Large emoji (32px) - 💡, 🌡️, or 🔌
- **Name**: Bold text (18px)
- **Status Badge**: 
  - "ON" with green background
  - White text
  - Rounded pill shape

**Device Card (Inactive):**
- **Border**: 2px solid gray (#ddd)
- **Opacity**: Slightly reduced (0.8)
- **Status Badge**: 
  - "OFF" with gray background

**Toggle Button (Device On):**
- **Text**: "Turn Off"
- **Color**: Red (#f44336)
- **Hover**: Darker red
- **Active**: Slightly scales down

**Toggle Button (Device Off):**
- **Text**: "Turn On"
- **Color**: Green (#4CAF50)
- **Hover**: Darker green

**Thermostat Specific:**
- **Temperature Display**: 
  - Large text (36px)
  - Bold
  - Centered
  - Shows only when device is ON
- **+/- Buttons**:
  - Circular (50px diameter)
  - Blue background (#2196F3)
  - White text
  - Large font (24px)
  - Hover: darker blue, slight scale
  - Disabled: gray, not clickable

---

## Device Type Visual Differences

### 💡 Light Control
```
┌──────────────────────┐
│  💡 Ceiling Light    │ ← Icon & Name
│                      │
│  [ ON ]              │ ← Status badge (green)
│                      │
│  [   Turn Off   ]    │ ← Toggle button (red when on)
└──────────────────────┘
   Green border when ON
   Gray border when OFF
```

### 🌡️ Thermostat Control
```
┌──────────────────────┐
│  🌡️ Main Thermostat │ ← Icon & Name
│                      │
│  [ ON ]              │ ← Status badge
│                      │
│      72°F            │ ← Temperature (only when ON)
│                      │
│   [  -  ]  [  +  ]   │ ← Temp controls (only when ON)
│                      │
│  [   Turn Off   ]    │ ← Toggle button
└──────────────────────┘
   Temperature disappears when OFF
   +/- buttons disappear when OFF
```

### 🔌 Smart Plug Control
```
┌──────────────────────┐
│  🔌 TV Smart Plug    │ ← Icon & Name
│                      │
│  [ OFF ]             │ ← Status badge (gray)
│                      │
│  [   Turn On    ]    │ ← Toggle button (green when off)
└──────────────────────┘
   Same as light control
```

---

## Animation & Transitions

### Smooth Transitions (0.3s ease)
1. **Border Color Change**: 
   - Green ↔ Gray when toggling
   - Fades smoothly, no abrupt change

2. **Card Hover**:
   - Lifts up smoothly (translateY -4px)
   - Shadow grows gradually
   - Border fades in

3. **Status Badge**:
   - Color transitions smoothly
   - Text changes instantly

4. **Button State**:
   - Color transitions on hover
   - Background changes smoothly
   - Text updates instantly

### Instant Updates
1. **Temperature Display**: Updates immediately on click
2. **Button Text**: Changes instantly ("Turn On" ↔ "Turn Off")
3. **Device Count**: Updates immediately on home screen

---

## Color Palette Reference

```
Primary Colors:
┌──────┐ ┌──────┐ ┌──────┐
│ ON   │ │ OFF  │ │ INTER│
│#4CAF50│ │#999999│ │#2196F3│
│Green │ │Gray  │ │ Blue │
└──────┘ └──────┘ └──────┘

Accent Colors:
┌──────┐ ┌──────┐ ┌──────┐
│TURN  │ │ TEXT │ │ BG   │
│OFF   │ │      │ │      │
│#f44336│ │#333333│ │#f5f5f5│
│ Red  │ │D.Gray│ │L.Gray│
└──────┘ └──────┘ └──────┘
```

---

## Responsive Behavior

### Desktop (1200px+)
- Room cards: 3 columns
- Device cards: 3-4 columns
- Full padding (40px)

### Tablet (768px - 1199px)
- Room cards: 2 columns
- Device cards: 2-3 columns
- Medium padding (24px)

### Mobile (< 768px)
- Room cards: 1 column
- Device cards: 1 column
- Small padding (16px)
- Larger touch targets

---

## Interactive States

### Buttons
```
Normal:     [  Turn Off  ]  (Red background)
Hover:      [  Turn Off  ]  (Darker red, cursor pointer)
Active:     [  Turn Off  ]  (Slightly scaled down 0.98)
Disabled:   [     -     ]   (Gray, not clickable) [for temp buttons]
```

### Cards
```
Normal:     White with subtle shadow
Hover:      Lifted, blue border, deeper shadow
Active:     Green border (device on) / Gray border (device off)
```

### Status Badges
```
ON:   [ ON ]  Green background (#4CAF50), white text
OFF:  [ OFF ] Gray background (#999), white text
```

---

## Typography

### Font Family
```
-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
sans-serif
```

### Font Sizes
- **Page Title**: 36px bold
- **Subtitle**: 18px regular
- **Room Name**: 24px bold
- **Device Name**: 18px semi-bold
- **Temperature**: 36px bold
- **Button Text**: 14px semi-bold
- **Status Badge**: 12px bold uppercase

---

## Visual Feedback Summary

| Action | Visual Feedback | Timing |
|--------|----------------|--------|
| Toggle device | Border color change, badge update, button text | Instant + 0.3s transition |
| Adjust temperature | Number updates | Instant |
| Hover card | Lift, border, shadow | 0.3s transition |
| Hover button | Darker color | 0.2s transition |
| Click button | Slight scale down | Active state |
| Navigate | Screen transition | Instant (client-side) |
| Update stats | Number changes, bar width | 0.5s transition (bar) |

---

## Accessibility Features

### Visual
- **High Contrast**: Text readable on all backgrounds
- **Color + Text**: Status shown with both color AND text ("ON"/"OFF")
- **Large Touch Targets**: Buttons minimum 44x44px
- **Clear Focus**: Visible focus indicators on tab

### Interactive
- **Keyboard Navigation**: Tab through buttons
- **Hover States**: Clear indication of clickable elements
- **Disabled States**: Grayed out, cursor: not-allowed

---

## Error States

### Invalid Room
```
┌─────────────────────────────────────────┐
│                                         │
│         Room not found                  │
│                                         │
│      [   Go Home   ]                    │
│                                         │
└─────────────────────────────────────────┘
```

### Empty Room (if implemented)
```
┌─────────────────────────────────────────┐
│                                         │
│    No devices in this room              │
│                                         │
└─────────────────────────────────────────┘
```

---

## Summary

The application features:
- ✅ **Clean, modern design** with card-based layouts
- ✅ **Consistent color coding** (green = on, gray = off, blue = interactive)
- ✅ **Smooth animations** (0.3s transitions on state changes)
- ✅ **Immediate feedback** (< 100ms perceived latency)
- ✅ **Clear visual hierarchy** (large titles, clear sections)
- ✅ **Professional polish** (shadows, hover effects, rounded corners)

The UI is **intuitive, responsive, and visually appealing** while maintaining focus on **interaction correctness** as specified in the requirements.

