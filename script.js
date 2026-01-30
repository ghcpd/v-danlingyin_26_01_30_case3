const initialRooms = [
  {
    id: "living",
    name: "Living Room",
    devices: [
      { id: "living-light-1", roomId: "living", type: "light", status: "on", value: 80 },
      { id: "living-light-2", roomId: "living", type: "light", status: "off", value: 0 },
      { id: "living-thermo", roomId: "living", type: "thermostat", status: "on", value: 72 },
      { id: "living-plug", roomId: "living", type: "plug", status: "on", value: 1 },
    ],
  },
  {
    id: "bedroom",
    name: "Bedroom",
    devices: [
      { id: "bed-light", roomId: "bedroom", type: "light", status: "off", value: 0 },
      { id: "bed-thermo", roomId: "bedroom", type: "thermostat", status: "on", value: 70 },
      { id: "bed-plug", roomId: "bedroom", type: "plug", status: "off", value: 0 },
    ],
  },
  {
    id: "kitchen",
    name: "Kitchen",
    devices: [
      { id: "kit-light", roomId: "kitchen", type: "light", status: "on", value: 90 },
      { id: "kit-thermo", roomId: "kitchen", type: "thermostat", status: "on", value: 68 },
      { id: "kit-plug", roomId: "kitchen", type: "plug", status: "on", value: 1 },
    ],
  },
];

const state = {
  rooms: deepClone(initialRooms),
  activeRoomId: null,
  view: "home",
};

const homeView = document.querySelector("#home-view");
const roomView = document.querySelector("#room-view");
const roomGrid = document.querySelector("#room-grid");
const deviceList = document.querySelector("#device-list");
const heroStats = document.querySelector("#hero-stats");
const roomMeta = document.querySelector("#room-meta");
const roomCrumb = document.querySelector("#room-crumb");
const backBtn = document.querySelector("#back-btn");
const resetBtn = document.querySelector("#reset-btn");

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function summarizeRoom(room) {
  const total = room.devices.length;
  const active = room.devices.filter((d) => d.status === "on").length;
  const thermostats = room.devices.filter((d) => d.type === "thermostat");
  const avgTemp = thermostats.length
    ? Math.round(
        thermostats.reduce((sum, d) => sum + Number(d.value || 0), 0) / thermostats.length
      )
    : null;
  return { total, active, avgTemp };
}

function setView(view, roomId) {
  state.view = view;
  state.activeRoomId = roomId || null;
  homeView.classList.toggle("active", view === "home");
  roomView.classList.toggle("active", view === "room");
  if (view === "home") {
    renderHome();
  } else if (roomId) {
    renderRoom(roomId);
  }
}

function renderHome() {
  heroStats.innerHTML = buildHeroStats();
  roomGrid.innerHTML = state.rooms
    .map((room) => {
      const summary = summarizeRoom(room);
      const activeLabel = summary.active ? `${summary.active} active` : "All idle";
      const badgeClass = summary.active ? "badge online" : "badge";
      return `
        <article class="room-card" data-room="${room.id}">
          <div class="title-row">
            <div>
              <h3>${room.name}</h3>
              <p class="room-meta">${summary.total} devices · ${activeLabel}</p>
            </div>
            <span class="${badgeClass}">${summary.active ? "Online" : "Offline"}</span>
          </div>
          <div class="room-footer">
            <span class="count">Lights: ${room.devices.filter((d) => d.type === "light").length}</span>
            <span class="count">Plugs: ${room.devices.filter((d) => d.type === "plug").length}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function buildHeroStats() {
  const totalRooms = state.rooms.length;
  const totalDevices = state.rooms.reduce((acc, room) => acc + room.devices.length, 0);
  const totalActive = state.rooms.reduce(
    (acc, room) => acc + room.devices.filter((d) => d.status === "on").length,
    0
  );
  const thermostats = state.rooms
    .flatMap((r) => r.devices)
    .filter((d) => d.type === "thermostat");
  const avgTemp = thermostats.length
    ? Math.round(thermostats.reduce((sum, d) => sum + d.value, 0) / thermostats.length)
    : null;

  return `
    <div class="stat-card">
      <div class="label">Rooms</div>
      <div class="value">${totalRooms}</div>
    </div>
    <div class="stat-card">
      <div class="label">Devices</div>
      <div class="value">${totalDevices}</div>
    </div>
    <div class="stat-card">
      <div class="label">Active</div>
      <div class="value">${totalActive}</div>
    </div>
    <div class="stat-card">
      <div class="label">Avg Temp</div>
      <div class="value">${avgTemp !== null ? `${avgTemp}°F` : "--"}</div>
    </div>
  `;
}

function renderRoom(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  const summary = summarizeRoom(room);
  roomCrumb.textContent = room.name;
  roomMeta.textContent = `${summary.total} devices · ${summary.active} active`;

  deviceList.innerHTML = room.devices
    .map((device) => buildDeviceCard(room.id, device))
    .join("");
}

function buildDeviceCard(roomId, device) {
  const statusClass = device.status === "on" ? "on" : "off";
  const isOn = device.status === "on";

  if (device.type === "thermostat") {
    return `
      <article class="device-card" data-device="${device.id}" data-room="${roomId}">
        <div class="header">
          <div>
            <h3>${prettyName(device.type)}</h3>
            <p class="device-type">Thermostat</p>
          </div>
          <span class="device-status"><span class="dot ${statusClass}"></span> ${isOn ? "On" : "Off"}</span>
        </div>
        <div class="control-row">
          <input class="range" type="range" min="60" max="82" step="0.5" value="${device.value}" data-action="set-temp" data-room="${roomId}" data-device="${device.id}">
          <span class="value-pill">${device.value}°F</span>
        </div>
      </article>
    `;
  }

  const label = device.type === "light" ? "Light" : "Smart Plug";
  return `
    <article class="device-card" data-device="${device.id}" data-room="${roomId}">
      <div class="header">
        <div>
          <h3>${prettyName(device.id)}</h3>
          <p class="device-type">${label}</p>
        </div>
        <span class="device-status"><span class="dot ${statusClass}"></span> ${isOn ? "On" : "Off"}</span>
      </div>
      <div class="control-row">
        <div class="value-pill">${label}</div>
        <div class="toggle ${isOn ? "on" : ""}" role="switch" aria-checked="${isOn}" data-action="toggle" data-room="${roomId}" data-device="${device.id}"></div>
      </div>
    </article>
  `;
}

function prettyName(value) {
  return value
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

function updateDevice(roomId, deviceId, updates) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  const device = room.devices.find((d) => d.id === deviceId);
  if (!device) return;
  Object.assign(device, updates);
  // Rerender to reflect the simulated state change everywhere.
  if (state.view === "home") {
    renderHome();
  } else {
    renderRoom(roomId);
  }
}

roomGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-room]");
  if (!card) return;
  const roomId = card.dataset.room;
  setView("room", roomId);
});

deviceList.addEventListener("click", (event) => {
  const toggle = event.target.closest('[data-action="toggle"]');
  if (!toggle) return;
  const { room: roomId, device: deviceId } = toggle.dataset;
  const room = state.rooms.find((r) => r.id === roomId);
  const device = room?.devices.find((d) => d.id === deviceId);
  if (!device) return;
  const nextStatus = device.status === "on" ? "off" : "on";
  updateDevice(roomId, deviceId, { status: nextStatus });
});

deviceList.addEventListener("input", (event) => {
  const slider = event.target;
  if (slider.dataset.action !== "set-temp") return;
  const { room: roomId, device: deviceId } = slider.dataset;
  const value = Number(slider.value);
  updateDevice(roomId, deviceId, { value, status: "on" });
});

backBtn.addEventListener("click", () => setView("home"));

resetBtn.addEventListener("click", () => {
  state.rooms = deepClone(initialRooms);
  setView("home");
});

setView("home");
