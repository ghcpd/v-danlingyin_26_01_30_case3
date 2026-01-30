/**
 * Smart Home Control Panel Application
 * =====================================
 * A complete front-end application for monitoring and controlling smart home devices.
 * 
 * Architecture:
 * - State Management: Centralized state object with reactive updates
 * - Data Models: Room and Device classes with validation
 * - Event System: Custom event-driven communication between components
 * - Rendering: Component-based UI rendering with template functions
 */

// ============================================
// DATA MODELS
// ============================================

/**
 * Device Types Enumeration
 */
const DeviceType = {
    LIGHT: 'light',
    THERMOSTAT: 'thermostat',
    SMART_PLUG: 'smart_plug',
    DIMMER: 'dimmer'
};

/**
 * Device Icons mapping
 */
const DeviceIcons = {
    [DeviceType.LIGHT]: '💡',
    [DeviceType.THERMOSTAT]: '🌡️',
    [DeviceType.SMART_PLUG]: '🔌',
    [DeviceType.DIMMER]: '🔆'
};

/**
 * Room Icons mapping
 */
const RoomIcons = {
    'Living Room': '🛋️',
    'Bedroom': '🛏️',
    'Kitchen': '🍳',
    'Bathroom': '🚿',
    'Office': '💼',
    'Garage': '🚗'
};

/**
 * Room Class - Represents a room in the smart home
 */
class Room {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.icon = RoomIcons[name] || '🏠';
    }
}

/**
 * Device Class - Represents a smart device
 */
class Device {
    constructor(id, roomId, name, type, status = false, value = null) {
        this.id = id;
        this.roomId = roomId;
        this.name = name;
        this.type = type;
        this.status = status; // on/off state
        this.value = value;   // numeric value (temperature, brightness, etc.)
        this.icon = DeviceIcons[type] || '📱';
    }

    /**
     * Get human-readable status text
     */
    getStatusText() {
        if (!this.status) {
            return 'Off';
        }
        switch (this.type) {
            case DeviceType.THERMOSTAT:
                return `${this.value}°F`;
            case DeviceType.DIMMER:
                return `${this.value}% brightness`;
            default:
                return 'On';
        }
    }

    /**
     * Toggle the device on/off state
     */
    toggle() {
        this.status = !this.status;
        return this.status;
    }

    /**
     * Set the device value (for thermostats, dimmers, etc.)
     */
    setValue(newValue) {
        this.value = newValue;
    }
}

// ============================================
// MOCK DATA
// ============================================

/**
 * Initialize mock data for the application
 */
function createMockData() {
    const rooms = [
        new Room('room-1', 'Living Room'),
        new Room('room-2', 'Bedroom'),
        new Room('room-3', 'Kitchen'),
        new Room('room-4', 'Office')
    ];

    const devices = [
        // Living Room Devices
        new Device('dev-1', 'room-1', 'Ceiling Light', DeviceType.LIGHT, true),
        new Device('dev-2', 'room-1', 'Floor Lamp', DeviceType.DIMMER, true, 75),
        new Device('dev-3', 'room-1', 'Main Thermostat', DeviceType.THERMOSTAT, true, 72),
        new Device('dev-4', 'room-1', 'TV Plug', DeviceType.SMART_PLUG, true),

        // Bedroom Devices
        new Device('dev-5', 'room-2', 'Bedside Lamp', DeviceType.DIMMER, false, 50),
        new Device('dev-6', 'room-2', 'Ceiling Fan', DeviceType.SMART_PLUG, false),
        new Device('dev-7', 'room-2', 'Night Light', DeviceType.LIGHT, true),

        // Kitchen Devices
        new Device('dev-8', 'room-3', 'Kitchen Light', DeviceType.LIGHT, true),
        new Device('dev-9', 'room-3', 'Coffee Maker', DeviceType.SMART_PLUG, false),
        new Device('dev-10', 'room-3', 'Under Cabinet Lights', DeviceType.DIMMER, true, 100),

        // Office Devices
        new Device('dev-11', 'room-4', 'Desk Lamp', DeviceType.LIGHT, true),
        new Device('dev-12', 'room-4', 'Monitor Plug', DeviceType.SMART_PLUG, true),
        new Device('dev-13', 'room-4', 'Space Heater', DeviceType.THERMOSTAT, false, 68)
    ];

    return { rooms, devices };
}

// ============================================
// STATE MANAGEMENT
// ============================================

/**
 * Application State - Single source of truth
 */
const AppState = {
    rooms: [],
    devices: [],
    currentView: 'home',
    selectedRoomId: null,
    
    /**
     * Initialize the application state with mock data
     */
    init() {
        const { rooms, devices } = createMockData();
        this.rooms = rooms;
        this.devices = devices;
    },

    /**
     * Get all devices for a specific room
     */
    getDevicesByRoom(roomId) {
        return this.devices.filter(device => device.roomId === roomId);
    },

    /**
     * Get a device by its ID
     */
    getDeviceById(deviceId) {
        return this.devices.find(device => device.id === deviceId);
    },

    /**
     * Get a room by its ID
     */
    getRoomById(roomId) {
        return this.rooms.find(room => room.id === roomId);
    },

    /**
     * Get count of active devices
     */
    getActiveDeviceCount() {
        return this.devices.filter(device => device.status).length;
    },

    /**
     * Toggle a device's status
     */
    toggleDevice(deviceId) {
        const device = this.getDeviceById(deviceId);
        if (device) {
            device.toggle();
            this.notifyChange('device-toggle', { device });
        }
    },

    /**
     * Update a device's value
     */
    updateDeviceValue(deviceId, value) {
        const device = this.getDeviceById(deviceId);
        if (device) {
            device.setValue(value);
            this.notifyChange('device-value', { device });
        }
    },

    /**
     * Navigate to a view
     */
    navigateTo(view, roomId = null) {
        this.currentView = view;
        this.selectedRoomId = roomId;
        this.notifyChange('navigation', { view, roomId });
    },

    /**
     * Notify listeners of state changes
     */
    notifyChange(type, data) {
        const event = new CustomEvent('stateChange', {
            detail: { type, data, state: this }
        });
        document.dispatchEvent(event);
    }
};

// ============================================
// UI COMPONENTS (Template Functions)
// ============================================

/**
 * Render a device summary for the room card
 */
function renderDeviceSummary(device) {
    const statusClass = device.status ? 'on' : 'off';
    const statusText = device.getStatusText();
    
    return `
        <div class="device-summary-item">
            <div class="device-info">
                <span class="device-icon">${device.icon}</span>
                <span class="device-name">${device.name}</span>
            </div>
            <span class="device-status ${statusClass}">${statusText}</span>
        </div>
    `;
}

/**
 * Render a room card for the home overview
 */
function renderRoomCard(room) {
    const devices = AppState.getDevicesByRoom(room.id);
    const activeCount = devices.filter(d => d.status).length;
    
    const deviceSummaries = devices.slice(0, 3).map(renderDeviceSummary).join('');
    const moreDevices = devices.length > 3 ? 
        `<p style="text-align: center; color: var(--text-secondary); margin-top: 0.5rem;">
            +${devices.length - 3} more device${devices.length - 3 > 1 ? 's' : ''}
        </p>` : '';
    
    return `
        <div class="room-card" data-room-id="${room.id}">
            <div class="room-card-header">
                <h3>${room.icon} ${room.name}</h3>
                <span class="device-count">${activeCount}/${devices.length} active</span>
            </div>
            <div class="room-card-body">
                <div class="room-device-summary">
                    ${deviceSummaries}
                    ${moreDevices}
                </div>
                <button class="view-room-btn" data-room-id="${room.id}">
                    View All Devices →
                </button>
            </div>
        </div>
    `;
}

/**
 * Render device controls based on device type
 */
function renderDeviceControls(device) {
    switch (device.type) {
        case DeviceType.LIGHT:
        case DeviceType.SMART_PLUG:
            return `
                <div class="toggle-control">
                    <span class="toggle-label">Power</span>
                    <label class="toggle-switch">
                        <input type="checkbox" 
                               data-device-id="${device.id}" 
                               data-action="toggle"
                               ${device.status ? 'checked' : ''}>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            `;

        case DeviceType.THERMOSTAT:
            return `
                <div class="toggle-control" style="margin-bottom: 1rem;">
                    <span class="toggle-label">Power</span>
                    <label class="toggle-switch">
                        <input type="checkbox" 
                               data-device-id="${device.id}" 
                               data-action="toggle"
                               ${device.status ? 'checked' : ''}>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
                <div class="temperature-control" style="${device.status ? '' : 'opacity: 0.5; pointer-events: none;'}">
                    <div class="temp-display">
                        <span class="temp-value" data-temp-display="${device.id}">${device.value}</span>
                        <span class="temp-unit">°F</span>
                    </div>
                    <div class="temp-buttons">
                        <button class="temp-btn" data-device-id="${device.id}" data-action="temp-down">−</button>
                        <button class="temp-btn" data-device-id="${device.id}" data-action="temp-up">+</button>
                    </div>
                    <p class="temp-range">Range: 60°F - 85°F</p>
                </div>
            `;

        case DeviceType.DIMMER:
            return `
                <div class="toggle-control" style="margin-bottom: 1rem;">
                    <span class="toggle-label">Power</span>
                    <label class="toggle-switch">
                        <input type="checkbox" 
                               data-device-id="${device.id}" 
                               data-action="toggle"
                               ${device.status ? 'checked' : ''}>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
                <div class="slider-control" style="${device.status ? '' : 'opacity: 0.5; pointer-events: none;'}">
                    <div class="slider-header">
                        <span>Brightness</span>
                        <span class="slider-value" data-brightness-display="${device.id}">${device.value}%</span>
                    </div>
                    <input type="range" 
                           class="range-slider" 
                           min="0" max="100" 
                           value="${device.value}"
                           data-device-id="${device.id}"
                           data-action="brightness">
                </div>
            `;

        default:
            return '';
    }
}

/**
 * Render a device card for the room detail view
 */
function renderDeviceCard(device) {
    const stateClass = device.status ? 'device-on' : 'device-off';
    const statusText = device.getStatusText();
    
    return `
        <div class="device-card ${stateClass}" data-device-card="${device.id}">
            <div class="device-card-header">
                <span class="device-icon">${device.icon}</span>
                <span class="device-type">${device.type.replace('_', ' ')}</span>
            </div>
            <h4>${device.name}</h4>
            <p class="device-status-text">Status: <strong>${statusText}</strong></p>
            <div class="device-controls">
                ${renderDeviceControls(device)}
            </div>
        </div>
    `;
}

/**
 * Render room navigation buttons
 */
function renderRoomNavButtons() {
    return AppState.rooms.map(room => `
        <button class="nav-btn ${AppState.selectedRoomId === room.id ? 'active' : ''}" 
                data-view="room" 
                data-room-id="${room.id}">
            <span class="nav-icon">${room.icon}</span>
            <span>${room.name}</span>
        </button>
    `).join('');
}

// ============================================
// UI CONTROLLER
// ============================================

const UIController = {
    elements: {},

    /**
     * Cache DOM elements
     */
    init() {
        this.elements = {
            app: document.getElementById('app'),
            homeView: document.getElementById('home-view'),
            roomView: document.getElementById('room-view'),
            roomsGrid: document.getElementById('rooms-grid'),
            devicesGrid: document.getElementById('devices-grid'),
            roomTitle: document.getElementById('room-title'),
            roomDeviceCount: document.getElementById('room-device-count'),
            activeDevicesCount: document.getElementById('active-devices-count'),
            roomNavButtons: document.getElementById('room-nav-buttons'),
            backBtn: document.getElementById('back-to-home'),
            homeNavBtn: document.querySelector('[data-view="home"]')
        };

        this.createToastContainer();
        this.bindEvents();
    },

    /**
     * Create toast notification container
     */
    createToastContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container';
        container.id = 'toast-container';
        document.body.appendChild(container);
        this.elements.toastContainer = container;
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Navigation: Home button
        this.elements.homeNavBtn.addEventListener('click', () => {
            AppState.navigateTo('home');
        });

        // Navigation: Back button
        this.elements.backBtn.addEventListener('click', () => {
            AppState.navigateTo('home');
        });

        // Navigation: Room nav buttons (delegated)
        this.elements.roomNavButtons.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-room-id]');
            if (btn) {
                AppState.navigateTo('room', btn.dataset.roomId);
            }
        });

        // Room cards click (delegated)
        this.elements.roomsGrid.addEventListener('click', (e) => {
            const roomCard = e.target.closest('.room-card');
            const viewBtn = e.target.closest('.view-room-btn');
            
            if (viewBtn || roomCard) {
                const roomId = (viewBtn || roomCard).dataset.roomId;
                AppState.navigateTo('room', roomId);
            }
        });

        // Device controls (delegated)
        this.elements.devicesGrid.addEventListener('click', (e) => {
            const target = e.target;
            
            // Temperature buttons
            if (target.matches('[data-action="temp-up"], [data-action="temp-down"]')) {
                const deviceId = target.dataset.deviceId;
                const device = AppState.getDeviceById(deviceId);
                const change = target.dataset.action === 'temp-up' ? 1 : -1;
                const newValue = Math.min(85, Math.max(60, device.value + change));
                AppState.updateDeviceValue(deviceId, newValue);
                this.showToast(`Temperature set to ${newValue}°F`, 'info');
            }
        });

        // Device toggle switches (delegated)
        this.elements.devicesGrid.addEventListener('change', (e) => {
            const target = e.target;
            
            // Toggle switches
            if (target.matches('[data-action="toggle"]')) {
                const deviceId = target.dataset.deviceId;
                const device = AppState.getDeviceById(deviceId);
                AppState.toggleDevice(deviceId);
                this.showToast(`${device.name} turned ${device.status ? 'on' : 'off'}`, 'success');
            }

            // Brightness slider
            if (target.matches('[data-action="brightness"]')) {
                const deviceId = target.dataset.deviceId;
                const value = parseInt(target.value);
                AppState.updateDeviceValue(deviceId, value);
            }
        });

        // Brightness slider input (for live feedback)
        this.elements.devicesGrid.addEventListener('input', (e) => {
            if (e.target.matches('[data-action="brightness"]')) {
                const deviceId = e.target.dataset.deviceId;
                const value = parseInt(e.target.value);
                const display = document.querySelector(`[data-brightness-display="${deviceId}"]`);
                if (display) {
                    display.textContent = `${value}%`;
                }
            }
        });

        // Listen for state changes
        document.addEventListener('stateChange', (e) => {
            this.handleStateChange(e.detail);
        });
    },

    /**
     * Handle state changes
     */
    handleStateChange({ type, data }) {
        switch (type) {
            case 'navigation':
                this.updateView();
                break;
            case 'device-toggle':
                this.updateDeviceCard(data.device);
                this.updateActiveCount();
                this.updateRoomCards();
                break;
            case 'device-value':
                this.updateDeviceValue(data.device);
                break;
        }
    },

    /**
     * Render the home overview
     */
    renderHomeView() {
        this.elements.roomsGrid.innerHTML = AppState.rooms.map(renderRoomCard).join('');
        this.elements.roomNavButtons.innerHTML = renderRoomNavButtons();
        this.updateActiveCount();
    },

    /**
     * Render the room detail view
     */
    renderRoomView(roomId) {
        const room = AppState.getRoomById(roomId);
        const devices = AppState.getDevicesByRoom(roomId);

        this.elements.roomTitle.textContent = `${room.icon} ${room.name}`;
        this.elements.roomDeviceCount.textContent = `${devices.length} device${devices.length !== 1 ? 's' : ''}`;
        this.elements.devicesGrid.innerHTML = devices.map(renderDeviceCard).join('');
        this.elements.roomNavButtons.innerHTML = renderRoomNavButtons();
    },

    /**
     * Update the current view
     */
    updateView() {
        const { currentView, selectedRoomId } = AppState;

        // Update view visibility
        this.elements.homeView.classList.toggle('active', currentView === 'home');
        this.elements.roomView.classList.toggle('active', currentView === 'room');

        // Update navigation active states
        this.elements.homeNavBtn.classList.toggle('active', currentView === 'home');

        // Render appropriate content
        if (currentView === 'home') {
            this.renderHomeView();
        } else if (currentView === 'room' && selectedRoomId) {
            this.renderRoomView(selectedRoomId);
        }
    },

    /**
     * Update active device count in header
     */
    updateActiveCount() {
        const count = AppState.getActiveDeviceCount();
        this.elements.activeDevicesCount.textContent = `${count} device${count !== 1 ? 's' : ''} active`;
    },

    /**
     * Update room cards when devices change
     */
    updateRoomCards() {
        if (AppState.currentView === 'home') {
            this.elements.roomsGrid.innerHTML = AppState.rooms.map(renderRoomCard).join('');
        }
    },

    /**
     * Update a single device card
     */
    updateDeviceCard(device) {
        const card = document.querySelector(`[data-device-card="${device.id}"]`);
        if (card) {
            // Add animation
            card.classList.add('state-change');
            setTimeout(() => card.classList.remove('state-change'), 400);

            // Update state class
            card.classList.toggle('device-on', device.status);
            card.classList.toggle('device-off', !device.status);

            // Update status text
            const statusText = card.querySelector('.device-status-text strong');
            if (statusText) {
                statusText.textContent = device.getStatusText();
            }

            // Update controls visibility for thermostat/dimmer
            if (device.type === DeviceType.THERMOSTAT) {
                const tempControl = card.querySelector('.temperature-control');
                if (tempControl) {
                    tempControl.style.opacity = device.status ? '' : '0.5';
                    tempControl.style.pointerEvents = device.status ? '' : 'none';
                }
            } else if (device.type === DeviceType.DIMMER) {
                const sliderControl = card.querySelector('.slider-control');
                if (sliderControl) {
                    sliderControl.style.opacity = device.status ? '' : '0.5';
                    sliderControl.style.pointerEvents = device.status ? '' : 'none';
                }
            }
        }
    },

    /**
     * Update device value display
     */
    updateDeviceValue(device) {
        if (device.type === DeviceType.THERMOSTAT) {
            const display = document.querySelector(`[data-temp-display="${device.id}"]`);
            if (display) {
                display.textContent = device.value;
                display.classList.add('pulse');
                setTimeout(() => display.classList.remove('pulse'), 300);
            }
        } else if (device.type === DeviceType.DIMMER) {
            const display = document.querySelector(`[data-brightness-display="${device.id}"]`);
            if (display) {
                display.textContent = `${device.value}%`;
            }
        }

        // Update status text
        const card = document.querySelector(`[data-device-card="${device.id}"]`);
        if (card) {
            const statusText = card.querySelector('.device-status-text strong');
            if (statusText) {
                statusText.textContent = device.getStatusText();
            }
        }
    },

    /**
     * Show a toast notification
     */
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span>${type === 'success' ? '✓' : 'ℹ️'}</span>
            <span>${message}</span>
        `;
        
        this.elements.toastContainer.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// ============================================
// APPLICATION INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize state with mock data
    AppState.init();
    
    // Initialize UI controller
    UIController.init();
    
    // Render initial view
    UIController.renderHomeView();

    console.log('🏠 Smart Home Control Panel initialized successfully!');
    console.log(`📊 Loaded ${AppState.rooms.length} rooms and ${AppState.devices.length} devices`);
});

// ============================================
// DOCUMENTATION: STATE PROPAGATION
// ============================================
/**
 * HOW STATE CHANGES PROPAGATE THROUGH THE UI:
 * ============================================
 * 
 * 1. USER INTERACTION
 *    └── User interacts with a control (toggle switch, button, slider)
 * 
 * 2. EVENT HANDLING (Delegated Events)
 *    └── UIController catches the event via delegated listeners
 *    └── Extracts device ID and action from data attributes
 * 
 * 3. STATE UPDATE
 *    └── UIController calls AppState methods (toggleDevice, updateDeviceValue)
 *    └── AppState modifies the device object directly
 *    └── AppState dispatches a custom 'stateChange' event with type and data
 * 
 * 4. UI UPDATE (Reactive)
 *    └── UIController listens for 'stateChange' events
 *    └── handleStateChange() routes to appropriate update method:
 *        - device-toggle → updateDeviceCard(), updateActiveCount(), updateRoomCards()
 *        - device-value → updateDeviceValue()
 *        - navigation → updateView()
 * 
 * 5. VISUAL FEEDBACK
 *    └── CSS animations provide immediate feedback (pulse, state-change)
 *    └── Toast notifications confirm user actions
 *    └── UI elements update to reflect new state
 * 
 * KEY DESIGN DECISIONS:
 * - Centralized state in AppState object (single source of truth)
 * - Event-driven updates using CustomEvent API
 * - Delegated event handling for dynamic content
 * - Minimal DOM updates (only affected elements)
 * - Immediate visual feedback via CSS animations
 */
