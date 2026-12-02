import { initialDevices, initialEvents, initialServices, STORAGE_KEY } from '../data/provisioningData.js'

const LEGACY_STORAGE_KEY = 'nexora-iot-console-v1'

export function readStoredData() {
  try {
    const currentSaved = window.localStorage.getItem(STORAGE_KEY)
    const saved = currentSaved || window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!saved) return { devices: initialDevices, events: initialEvents, services: initialServices }

    const parsed = JSON.parse(saved)
    if (Array.isArray(parsed.devices) && Array.isArray(parsed.events) && Array.isArray(parsed.services)) {
      if (!currentSaved) {
        window.localStorage.setItem(STORAGE_KEY, saved)
        window.localStorage.removeItem(LEGACY_STORAGE_KEY)
      }
      const savedDeviceIds = new Set(parsed.devices.map((device) => device.id))
      const deletedDeviceIds = Array.isArray(parsed.deletedDeviceIds) ? parsed.deletedDeviceIds : []
      const deletedDeviceIdSet = new Set(deletedDeviceIds)
      return {
        ...parsed,
        deletedDeviceIds,
        devices: [
          ...parsed.devices,
          ...initialDevices.filter((device) => !savedDeviceIds.has(device.id) && !deletedDeviceIdSet.has(device.id)),
        ],
      }
    }

    console.error('Saved provisioning data has an invalid format. Starting with default data.')
  } catch (error) {
    console.error('Could not read saved provisioning data.', error)
  }

  return { devices: initialDevices, events: initialEvents, services: initialServices }
}

export function persistData(data) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function makeEvent(title, detail, kind = 'verified') {
  const timestamp = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date())
  const values = new Uint8Array(8)
  window.crypto.getRandomValues(values)

  return {
    id: `evt-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
    title,
    detail,
    time: `Today, ${timestamp}`,
    kind,
    hash: `0x${Array.from(values, (value) => value.toString(16).padStart(2, '0')).join('')}`,
  }
}
