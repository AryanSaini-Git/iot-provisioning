import Icon from './Icon.jsx'

function getStatus(device) {
  const label = device.status === 'Inactive' ? 'Offline' : device.status
  const supportedStatus = ['Active', 'Pending', 'Offline', 'Blocked'].includes(label) ? label : 'Offline'

  return {
    label: supportedStatus,
    className: supportedStatus.toLowerCase(),
  }
}

export default function DeviceCard({ device, onViewDetails, onConfigure, onProvision, onToggleStatus, onDelete }) {
  const status = getStatus(device)

  return (
    <article className={`device-card device-card-${status.className}`}>
      <div className="device-card-top">
        <span className={`device-avatar device-avatar-${device.icon || 'devices'}`}><Icon name={device.icon || 'devices'} size={19} /></span>
        <span className={`device-card-status status-${status.className}`}><i />{status.label}</span>
      </div>
      <div className="device-card-identity">
        <span className="device-card-kicker">DEVICE ID</span>
        <code>{device.id}</code>
      </div>
      <h3>{device.name}</h3>
      <div className="device-card-facts">
        <div><span>TYPE</span><strong>{device.type}</strong></div>
        <div><span>LOCATION</span><strong><Icon name="pin" size={13} />{device.location}</strong></div>
      </div>
      <div className="device-card-last-seen"><span className="device-connection-mark" />Last seen <strong>{device.lastSeen}</strong></div>
      <div className="device-card-footer">
        <button type="button" className="device-details-button" onClick={() => onViewDetails(device)}>View details <Icon name="arrow" size={14} /></button>
        <div className="device-card-actions">
          <button type="button" className="device-configure-button" onClick={() => onConfigure(device)}><Icon name="settings" size={14} />Configure</button>
          {device.status === 'Pending' && <button type="button" className="device-provision-button" onClick={() => onProvision(device)}>Provision</button>}
          {device.status === 'Active' && <button type="button" className="device-deactivate-button" onClick={() => onToggleStatus(device)}>Deactivate</button>}
          {device.status === 'Inactive' && <button type="button" className="device-activate-button" onClick={() => onToggleStatus(device)}>Activate</button>}
          <button type="button" className="device-delete-button" aria-label={`Delete ${device.name}`} title="Delete device" onClick={() => onDelete(device)}><Icon name="trash" size={15} /></button>
        </div>
      </div>
    </article>
  )
}
