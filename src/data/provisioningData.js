export const STORAGE_KEY = 'iot-provisioning-devices-v1'

export const initialDevices = [
  { id: 'DV-2048', name: 'North gate sensor', type: 'Motion sensor', location: 'North entrance', status: 'Active', lastSeen: 'Just now', icon: 'radar' },
  { id: 'DV-2047', name: 'Warehouse gateway', type: 'Edge gateway', location: 'Warehouse A', status: 'Active', lastSeen: '2 min ago', icon: 'hub' },
  { id: 'DV-2046', name: 'Cold room monitor', type: 'Temperature', location: 'Cold storage', status: 'Pending', lastSeen: 'Waiting for setup', icon: 'temperature' },
  { id: 'DV-2045', name: 'Loading bay camera', type: 'Camera', location: 'Loading bay 02', status: 'Active', lastSeen: '5 min ago', icon: 'camera' },
  { id: 'DV-2044', name: 'Water flow meter', type: 'Flow sensor', location: 'Utility room', status: 'Inactive', lastSeen: 'Yesterday', icon: 'water' },
  { id: 'DV-2043', name: 'Air quality node', type: 'Air quality', location: 'Office floor 3', status: 'Active', lastSeen: '8 min ago', icon: 'radar' },
  { id: 'DV-2042', name: 'Smart irrigation valve', type: 'Flow sensor', location: 'West greenhouse', status: 'Pending', lastSeen: 'Waiting for setup', icon: 'water' },
  { id: 'DV-2041', name: 'Solar inverter gateway', type: 'Edge gateway', location: 'Rooftop array', status: 'Active', lastSeen: '12 min ago', icon: 'hub' },
  { id: 'DV-2040', name: 'Vibration monitor', type: 'Motion sensor', location: 'Production line 1', status: 'Inactive', lastSeen: 'Yesterday', icon: 'radar' },
  { id: 'DV-2039', name: 'Perimeter beacon', type: 'Motion sensor', location: 'East fence', status: 'Active', lastSeen: '1 min ago', icon: 'radar' },
]

export const initialEvents = [
  { id: 'evt-1', title: 'Device identity verified', detail: 'North gate sensor · Identity service', time: '2 min ago', kind: 'verified', hash: '0x8c4a...91f2' },
  { id: 'evt-2', title: 'New device registered', detail: 'Warehouse gateway · Registry service', time: '18 min ago', kind: 'registered', hash: '0x2d7b...4a08' },
  { id: 'evt-3', title: 'Credential rotation complete', detail: 'Loading bay camera · Key service', time: '1 hr ago', kind: 'security', hash: '0xa13e...bb71' },
  { id: 'evt-4', title: 'Firmware attestation passed', detail: 'North gate sensor · Attestation service', time: '3 hr ago', kind: 'verified', hash: '0x76f9...1d33' },
]

export const initialServices = [
  { name: 'Identity service', description: 'Device identity & certificates', status: 'Operational', icon: 'fingerprint', latency: '42 ms' },
  { name: 'Device registry', description: 'Enrollment & device metadata', status: 'Operational', icon: 'database', latency: '28 ms' },
  { name: 'Attestation service', description: 'Firmware integrity checks', status: 'Operational', icon: 'shield', latency: '67 ms' },
  { name: 'Ledger connector', description: 'Blockchain event anchoring', status: 'Operational', icon: 'blocks', latency: '84 ms' },
]

export const navigationItems = [
  { label: 'Overview', icon: 'grid' },
  { label: 'Devices', icon: 'devices' },
  { label: 'Provisioning', icon: 'pulse' },
  { label: 'Ledger', icon: 'blocks' },
]
