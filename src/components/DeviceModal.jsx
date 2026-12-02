import Icon from './Icon.jsx'

export default function DeviceModal({ form, setForm, onClose, onSubmit }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="device-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading"><div><span className="modal-icon"><Icon name="devices" size={19} /></span><div><h2 id="modal-title">Add a device</h2><p>Start a new secure enrollment.</p></div></div><button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close dialog"><Icon name="close" size={19} /></button></div>
        <form onSubmit={onSubmit}>
          <label className="form-label">Device name<input autoFocus required maxLength={60} value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="e.g. East wing temperature sensor" /></label>
          <label className="form-label">Device type<select value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))}><option>Temperature</option><option>Motion sensor</option><option>Edge gateway</option><option>Camera</option><option>Flow sensor</option><option>Other</option></select></label>
          <label className="form-label">Location<input required maxLength={60} value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} placeholder="e.g. Building A, Floor 2" /></label>
          <div className="modal-note"><Icon name="shield" size={15} /><span>Identity checks are simulated. Device data stays in this browser.</span></div>
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Icon name="plus" size={16} /> Add to queue</button></div>
        </form>
      </section>
    </div>
  )
}
