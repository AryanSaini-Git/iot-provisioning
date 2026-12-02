import { useState } from 'react'
import Icon from './Icon.jsx'

export default function DeviceDetailsModal({ device, mode, onClose, onSave }) {
  const [editing, setEditing] = useState(mode === 'configure')
  const [form, setForm] = useState({ name: device.name, type: device.type, location: device.location })
  const [validationMessage, setValidationMessage] = useState('')

  function submit(event) {
    event.preventDefault()
    const updatedDevice = { ...device, name: form.name.trim(), type: form.type.trim(), location: form.location.trim() }
    if (!updatedDevice.name || !updatedDevice.type || !updatedDevice.location) {
      setValidationMessage('Enter a name, type, and location to save this device.')
      return
    }

    onSave(updatedDevice)
    onClose()
  }

  const status = device.status === 'Inactive' ? 'Offline' : device.status

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="device-modal device-inspector-modal" role="dialog" aria-modal="true" aria-labelledby="device-modal-title">
        <div className="modal-heading">
          <div><span className="modal-icon"><Icon name={device.icon || 'devices'} size={19} /></span><div><h2 id="device-modal-title">{editing ? 'Configure device' : device.name}</h2><p>{device.id}</p></div></div>
          <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close dialog"><Icon name="close" size={19} /></button>
        </div>
        {editing ? (
          <form onSubmit={submit}>
            <label className="form-label">Device name<input required maxLength={60} value={form.name} onChange={(event) => { setForm((current) => ({ ...current, name: event.target.value })); setValidationMessage('') }} /></label>
            <label className="form-label">Device type<input required maxLength={60} value={form.type} onChange={(event) => { setForm((current) => ({ ...current, type: event.target.value })); setValidationMessage('') }} /></label>
            <label className="form-label">Location<input required maxLength={60} value={form.location} onChange={(event) => { setForm((current) => ({ ...current, location: event.target.value })); setValidationMessage('') }} /></label>
            {validationMessage && <p className="modal-validation-message" role="alert">{validationMessage}</p>}
            <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button">Save changes</button></div>
          </form>
        ) : (
          <>
            <div className="inspector-status"><span className={`device-card-status status-${status.toLowerCase()}`}><i />{status}</span></div>
            <dl className="inspector-facts">
              <div><dt>Device type</dt><dd>{device.type}</dd></div>
              <div><dt>Location</dt><dd>{device.location}</dd></div>
              <div><dt>Last seen</dt><dd>{device.lastSeen}</dd></div>
              <div><dt>Device identity</dt><dd className="inspector-identity"><Icon name="shield" size={14} />Registered locally</dd></div>
            </dl>
            <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Close</button><button type="button" className="primary-button" onClick={() => setEditing(true)}><Icon name="settings" size={15} /> Configure</button></div>
          </>
        )}
      </section>
    </div>
  )
}
