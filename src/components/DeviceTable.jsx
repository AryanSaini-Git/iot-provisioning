import Icon from './Icon.jsx'

export default function DeviceTable({ devices, onProvision, onToggleStatus, onDelete, showAll = false }) {
  return (
    <div className="table-scroll">
      <table className="device-table">
        <thead><tr><th>DEVICE</th><th>LOCATION</th><th>STATUS</th><th>LAST SEEN</th><th aria-label="Actions" /></tr></thead>
        <tbody>
          {devices.map((device) => (
            <tr key={device.id}>
              <td><div className="device-name-cell"><span className={`device-avatar device-avatar-${device.icon}`}><Icon name={device.icon} size={16} /></span><span><strong>{device.name}</strong><small>{device.id} <span>·</span> {device.type}</small></span></div></td>
              <td><span className="location-cell"><Icon name="pin" size={14} />{device.location}</span></td>
              <td><span className={`device-status status-${device.status.toLowerCase()}`}><i />{device.status}</span></td>
              <td><span className="last-seen">{device.lastSeen}</span></td>
              <td className="device-actions">
                <div className="device-action-group">
                  {device.status === 'Pending' && <button type="button" className="provision-button" onClick={() => onProvision(device)}>{showAll ? 'Provision' : 'Set up'} <Icon name="arrow" size={13} /></button>}
                  {onToggleStatus && device.status !== 'Pending' && <button type="button" className={`status-toggle-button ${device.status === 'Active' ? 'status-toggle-deactivate' : 'status-toggle-activate'}`} onClick={() => onToggleStatus(device)}>{device.status === 'Active' ? 'Deactivate' : 'Activate'}</button>}
                  {onDelete && <button type="button" className="icon-button delete-device-button" aria-label={`Delete ${device.name}`} title="Delete device" onClick={() => onDelete(device)}><Icon name="trash" size={15} /></button>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
