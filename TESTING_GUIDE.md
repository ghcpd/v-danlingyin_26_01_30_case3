# Smart Home Control Panel - Testing Guide

## Quick Start

```bash
cd smart-home-app
npm run dev
```

Open browser to: **http://localhost:5173/**

---

## Test Checklist

### ✅ Initial Load Test
- [ ] Application loads without errors
- [ ] Home overview screen displays
- [ ] 3 room cards are visible (Living Room, Bedroom, Kitchen)
- [ ] Each room shows device statistics
- [ ] Status bars display correct proportions

### ✅ Home Overview Screen Tests

**Test 1: Room Cards Display**
- [ ] Living Room shows: 3 devices, correct on/off counts
- [ ] Bedroom shows: 3 devices, correct on/off counts
- [ ] Kitchen shows: 3 devices, correct on/off counts
- [ ] Status bars reflect active device percentage

**Test 2: Hover Effects**
- [ ] Hover over room card → card lifts up slightly
- [ ] Hover → blue border appears
- [ ] Hover → arrow icon moves right
- [ ] Cursor changes to pointer

**Test 3: Navigation**
- [ ] Click Living Room → navigates to /room/1
- [ ] Click Bedroom → navigates to /room/2
- [ ] Click Kitchen → navigates to /room/3
- [ ] Browser back button → returns to home

### ✅ Room Detail Screen Tests

**Test 4: Room Header**
- [ ] Room name displays correctly
- [ ] Device count displays correctly
- [ ] Back button is visible and clickable
- [ ] Back button navigates to home

**Test 5: Device Grid**
- [ ] All devices in room are displayed
- [ ] Devices arranged in grid layout
- [ ] Each device shows: icon, name, status, controls

### ✅ Light Control Tests

**Location: Living Room → Ceiling Light**

**Test 6: Initial State**
- [ ] Device shows as "ON" (initial state)
- [ ] Green border around card
- [ ] Status badge shows "ON" with green background
- [ ] Button says "Turn Off"

**Test 7: Toggle Off**
- [ ] Click "Turn Off" button
- [ ] Border immediately changes to gray
- [ ] Status badge changes to "OFF" with gray background
- [ ] Button text changes to "Turn On"
- [ ] Transition is smooth (not instant jump)

**Test 8: Toggle On Again**
- [ ] Click "Turn On" button
- [ ] Border changes back to green
- [ ] Status badge changes to "ON"
- [ ] Button text changes to "Turn Off"

**Test 9: State Persistence**
- [ ] Toggle light off
- [ ] Navigate back to home
- [ ] Living Room stats update (1 less active device)
- [ ] Navigate back to Living Room
- [ ] Light is still off
- [ ] Toggle light back on
- [ ] Navigate to home and back
- [ ] Light is still on

### ✅ Thermostat Control Tests

**Location: Living Room → Main Thermostat**

**Test 10: Initial State**
- [ ] Device shows as "ON"
- [ ] Temperature displays (default: 72°F)
- [ ] + and - buttons are visible
- [ ] Toggle button shows "Turn Off"

**Test 11: Temperature Increase**
- [ ] Click + button
- [ ] Temperature increases by 1°F (72 → 73)
- [ ] Change is immediate
- [ ] Click + multiple times
- [ ] Temperature increases each time

**Test 12: Temperature Decrease**
- [ ] Click - button
- [ ] Temperature decreases by 1°F
- [ ] Change is immediate
- [ ] Click - multiple times
- [ ] Temperature decreases each time

**Test 13: Temperature Limits**
- [ ] Increase temperature to 80°F
- [ ] + button becomes disabled (grayed out)
- [ ] Cannot increase beyond 80°F
- [ ] Decrease temperature to 60°F
- [ ] - button becomes disabled
- [ ] Cannot decrease below 60°F

**Test 14: Toggle Off**
- [ ] Set temperature to 75°F
- [ ] Click "Turn Off" button
- [ ] Temperature display disappears
- [ ] + and - buttons disappear
- [ ] Border changes to gray
- [ ] Status badge shows "OFF"

**Test 15: Toggle Back On**
- [ ] Click "Turn On" button
- [ ] Temperature display reappears
- [ ] Shows previous temperature (75°F)
- [ ] + and - buttons reappear
- [ ] Border changes to green

**Test 16: Temperature Persistence**
- [ ] Adjust temperature to 68°F
- [ ] Navigate to home and back
- [ ] Temperature still shows 68°F
- [ ] Adjust to different value
- [ ] Verify it persists across navigation

### ✅ Smart Plug Control Tests

**Location: Living Room → TV Smart Plug**

**Test 17: Initial State**
- [ ] Device shows as "OFF" (initial state)
- [ ] Gray border around card
- [ ] Status badge shows "OFF"
- [ ] Button says "Turn On"

**Test 18: Toggle On**
- [ ] Click "Turn On" button
- [ ] Border changes to green
- [ ] Status badge changes to "ON"
- [ ] Button text changes to "Turn Off"
- [ ] Transition is smooth

**Test 19: Toggle Off Again**
- [ ] Click "Turn Off" button
- [ ] Visual feedback same as light control
- [ ] Border → gray
- [ ] Badge → OFF
- [ ] Button → "Turn On"

### ✅ Cross-Screen State Propagation Tests

**Test 20: Device Toggle Affects Home Stats**
- [ ] Go to Living Room detail
- [ ] Note current stats on home (before)
- [ ] Toggle "Ceiling Light" OFF
- [ ] Navigate back to home
- [ ] Living Room card shows updated stats (1 less active)
- [ ] Status bar reflects new percentage

**Test 21: Multiple Device Changes**
- [ ] Go to Bedroom
- [ ] Turn off "Bedside Lamp" (currently OFF → ON → OFF)
- [ ] Turn on "Bedside Lamp" 
- [ ] Adjust thermostat (if present)
- [ ] Navigate to home
- [ ] Bedroom stats are accurate
- [ ] Go back to Bedroom
- [ ] All changes persisted

**Test 22: Different Rooms Independent**
- [ ] Go to Living Room
- [ ] Turn off all lights
- [ ] Go to Kitchen
- [ ] Kitchen devices unaffected
- [ ] Go to Bedroom
- [ ] Bedroom devices unaffected
- [ ] Go back to Living Room
- [ ] Living Room changes persisted

### ✅ UI/UX Tests

**Test 23: Visual Feedback Timing**
- [ ] Click any toggle button
- [ ] Visual feedback appears immediately (< 100ms)
- [ ] No perceptible delay
- [ ] Transitions are smooth (not jarring)

**Test 24: Button Hover Effects**
- [ ] Hover over "Turn Off" button (when on)
- [ ] Button color darkens slightly
- [ ] Cursor changes to pointer
- [ ] Hover over temperature buttons
- [ ] Slight scale effect on hover

**Test 25: Color Coding Consistency**
- [ ] All active devices have green borders
- [ ] All inactive devices have gray borders
- [ ] All ON badges are green
- [ ] All OFF badges are gray
- [ ] Interactive buttons are appropriate colors

**Test 26: Responsive Grid Layouts**
- [ ] Home: Room cards in grid (3 columns on wide screen)
- [ ] Room Detail: Devices in grid (3-4 columns depending on width)
- [ ] Cards don't overlap
- [ ] Proper spacing between cards

### ✅ Edge Cases & Error Handling

**Test 27: Invalid Room ID**
- [ ] Manually navigate to /room/999
- [ ] Error message displays: "Room not found"
- [ ] "Go Home" button present
- [ ] Clicking button returns to home

**Test 28: Empty Room (Manual Test)**
*Note: All rooms have devices by default*
- [ ] Hypothetically: Room with 0 devices shows "No devices in this room"

**Test 29: Browser Navigation**
- [ ] Use browser back button from room detail → goes to home
- [ ] Use browser forward button → goes back to room detail
- [ ] State is maintained correctly
- [ ] No errors in console

**Test 30: Rapid Clicking**
- [ ] Rapidly click toggle button multiple times
- [ ] Each click registers correctly
- [ ] Final state is consistent with click count (odd/even)
- [ ] No visual glitches
- [ ] No console errors

### ✅ Performance Tests

**Test 31: Load Time**
- [ ] Refresh page (hard reload)
- [ ] Application loads in < 2 seconds
- [ ] No loading spinners needed (instant)

**Test 32: Interaction Speed**
- [ ] Toggle device → feedback immediate (< 50ms perceived)
- [ ] Navigate between screens → instant (no delay)
- [ ] Temperature adjustment → instant update
- [ ] No lag or stuttering

**Test 33: Multiple Device Changes**
- [ ] Go to room with 3 devices
- [ ] Toggle all devices rapidly
- [ ] All updates process correctly
- [ ] UI remains responsive
- [ ] No dropped updates

---

## Expected Initial States

### Living Room (3 devices)
1. **Ceiling Light**: ON
2. **Main Thermostat**: ON, 72°F
3. **TV Smart Plug**: OFF

### Bedroom (3 devices)
1. **Bedside Lamp**: OFF
2. **Ceiling Light**: ON
3. **Fan Smart Plug**: ON

### Kitchen (3 devices)
1. **Overhead Light**: ON
2. **Coffee Maker Plug**: OFF
3. **Kitchen Thermostat**: ON, 68°F

---

## Console Checks

**No Errors Should Appear:**
- [ ] Open browser DevTools (F12)
- [ ] Check Console tab
- [ ] No red errors
- [ ] No warnings (except possible Fast Refresh warning - harmless)

**React DevTools (if installed):**
- [ ] Open React DevTools
- [ ] View component tree
- [ ] Verify SmartHomeProvider at top level
- [ ] Check context value updates on device toggle

---

## Accessibility Quick Checks

**Test 34: Keyboard Navigation**
- [ ] Tab key moves focus between buttons
- [ ] Focus indicators are visible
- [ ] Enter/Space activates buttons

**Test 35: Text Readability**
- [ ] All text is readable
- [ ] Sufficient contrast between text and background
- [ ] Font sizes appropriate

---

## Test Summary Checklist

After completing all tests:

- [ ] All device types work correctly
- [ ] All navigation works correctly
- [ ] State persists across navigation
- [ ] Visual feedback is immediate
- [ ] No console errors
- [ ] Performance is excellent
- [ ] UI is polished and professional

---

## Bug Report Template

If you find an issue:

```
**Bug Title**: Brief description

**Steps to Reproduce**:
1. 
2. 
3. 

**Expected Result**: 

**Actual Result**: 

**Browser**: 
**Screenshot**: (if applicable)
```

---

## Test Result: ✅ PASS / ❌ FAIL

Overall application status: **____________**

Notes:
```

```

---

## Quick Test (5 minutes)

For a rapid functionality check:

1. ✅ Load app → See 3 rooms
2. ✅ Click Living Room → See 3 devices
3. ✅ Toggle light off → See immediate visual change
4. ✅ Adjust thermostat → See temperature change
5. ✅ Click back → See updated room stats
6. ✅ Click Bedroom → See different devices
7. ✅ Return to Living Room → Changes persisted

If all pass: **Application is working correctly!** ✅
