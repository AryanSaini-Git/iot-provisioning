import { useState } from 'react'
import ActivityFeed from '../components/ActivityFeed.jsx'
import DeviceCarousel from '../components/DeviceCarousel.jsx'
import DeviceDetailsModal from '../components/DeviceDetailsModal.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ServiceStrip from '../components/ServiceStrip.jsx'
import StatCard from '../components/StatCard.jsx'

export default function OverviewPage({ devices, events, services, activeCount, pendingCount, userName, onAddDevice, onNavigate, onProvision, onToggleStatus, onDelete, onUpdateDevice, onExport }) {
  const [deviceDialog, setDeviceDialog] = useState(null)

  return (
    <>
      <PageHeader eyebrow="DEVICE OPERATIONS" title={`Good morning, ${userName}`} description="Identity, enrollment and service status across your IoT fleet.">
        <button type="button" className="primary-button" onClick={onAddDevice}><Icon name="plus" size={17} /> Add device</button>
      </PageHeader>
      <section className="stats-grid" aria-label="Device statistics">
        <StatCard label="Total devices" icon="devices" iconClass="stat-icon-lavender" value={String(devices.length).padStart(2, '0')} trend="in network" footnote="Across all locations" dotClass="stat-dot-lavender" />
        <StatCard label="Active devices" icon="pulse" iconClass="stat-icon-mint" value={String(activeCount).padStart(2, '0')} trend="Online" trendUp footnote="Reporting normally" dotClass="stat-dot-green" />
        <StatCard label="Pending setup" icon="clock" iconClass="stat-icon-peach" value={String(pendingCount).padStart(2, '0')} trend={pendingCount ? 'Needs attention' : 'All caught up'} footnote="Provisioning queue" dotClass={pendingCount ? 'stat-dot-amber' : 'stat-dot-green'} />
        <StatCard label="Services online" icon="hub" iconClass="stat-icon-blue" value={String(services.filter((service) => service.status === 'Operational').length).padStart(2, '0')} trend="Operational" trendUp footnote="Identity to ledger" dotClass="stat-dot-green" />
      </section>
      <section className="overview-grid">
        <article className="panel device-panel">
          <div className="panel-heading"><div><h2>Devices</h2><p>Your connected device fleet</p></div><button type="button" className="text-button" onClick={() => onNavigate('Devices')}>View all <Icon name="arrow" size={14} /></button></div>
          <DeviceCarousel
            key={devices.map((device) => device.id).join('|')}
            devices={devices}
            onViewDetails={(device) => setDeviceDialog({ device, mode: 'details' })}
            onConfigure={(device) => setDeviceDialog({ device, mode: 'configure' })}
            onProvision={onProvision}
            onToggleStatus={onToggleStatus}
            onDelete={onDelete}
          />
          <button type="button" className="panel-footer-link" onClick={() => onNavigate('Devices')}>Manage all devices <Icon name="arrow" size={14} /></button>
        </article>
        <article className="panel activity-panel">
          <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest events across your network</p></div><button type="button" className="icon-button subtle-icon-button" aria-label="Export activity" onClick={onExport}><Icon name="download" size={17} /></button></div>
          <ActivityFeed events={events.slice(0, 4)} />
          <button type="button" className="panel-footer-link" onClick={() => onNavigate('Ledger')}>Explore the ledger <Icon name="arrow" size={14} /></button>
        </article>
      </section>
      <section className="bottom-grid">
        <article
          className="panel service-panel"
          role="link"
          aria-label="Open Microservices page"
          tabIndex={0}
          onClick={() => onNavigate('Services')}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              onNavigate('Services')
            }
          }}
        >
          <div className="panel-heading service-panel-heading"><div><h2>Microservices</h2><p>Provisioning pipeline status</p></div><span className="status-summary"><span /> All systems operational</span></div>
          <ServiceStrip services={services.slice(0, 4)} />
        </article>
        <article className="ledger-callout">
          <div className="callout-content">
            <span className="callout-icon"><Icon name="blocks" size={19} /></span>
            <div className="callout-label">PROVISIONING AUDIT TRAIL</div>
            <h2>Identity events,<br />recorded by design.</h2>
            <p>Review every enrollment and verification from one local ledger.</p>
            <button type="button" className="callout-link" onClick={() => onNavigate('Ledger')}>Explore ledger <Icon name="arrow" size={14} /></button>
          </div>
        </article>
      </section>
      {deviceDialog && <DeviceDetailsModal device={deviceDialog.device} mode={deviceDialog.mode} onClose={() => setDeviceDialog(null)} onSave={onUpdateDevice} />}
    </>
  )
}
