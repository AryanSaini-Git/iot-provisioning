import DeviceTable from '../components/DeviceTable.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function DevicesPage({ devices, totalCount, query, onQueryChange, statusFilter, onStatusFilterChange, onAddDevice, onProvision, onToggleStatus, onDelete, onExport }) {
  return (
    <>
      <PageHeader isPageTitle eyebrow="DEVICE MANAGEMENT" title="Your devices" description="Manage identities and provisioning across your network.">
        <button type="button" className="primary-button" onClick={onAddDevice}><Icon name="plus" size={17} /> Add device</button>
      </PageHeader>
      <section className="panel full-page-panel">
        <div className="panel-heading devices-toolbar">
          <div><h2>Device registry <span className="title-count">{totalCount}</span></h2><p>Device records are stored in this browser.</p></div>
          <div className="table-actions">
            <label className="search-field"><Icon name="search" size={17} /><input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search devices" /></label>
            <select className="filter-select" value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)} aria-label="Filter devices by status"><option>All status</option><option>Active</option><option>Pending</option><option value="Inactive">Offline</option><option>Blocked</option></select>
            <button type="button" className="icon-button export-button" aria-label="Export data" onClick={onExport}><Icon name="download" size={17} /></button>
          </div>
        </div>
        {devices.length > 0
          ? <DeviceTable devices={devices} onProvision={onProvision} onToggleStatus={onToggleStatus} onDelete={onDelete} showAll />
          : <div className="empty-state"><span className="empty-state-icon"><Icon name="search" size={22} /></span><strong>No devices found</strong><p>Try a different search or status filter.</p></div>}
      </section>
    </>
  )
}
