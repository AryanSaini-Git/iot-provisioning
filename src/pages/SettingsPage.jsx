import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { STORAGE_KEY } from '../data/provisioningData.js'

export default function SettingsPage({ storageError, onExport }) {
  return (
    <>
      <PageHeader isPageTitle eyebrow="PREFERENCES" title="Workspace settings" description="Manage local workspace data and preferences." />
      <section className="panel settings-panel">
        <div className="settings-section"><div><h2>Local data</h2><p>Device records, service status, and audit events are kept in this browser using localStorage.</p></div><button type="button" className="secondary-button" onClick={onExport}><Icon name="download" size={16} /> Export data</button></div>
        <div className="settings-divider" />
        <div className="settings-section"><div><h2>Development environment</h2><p>This local workspace does not connect to a blockchain or remote microservices.</p></div><span className="environment-badge"><span /> Development</span></div>
        <div className="settings-divider" />
        <div className="settings-section"><div><h2>Storage key</h2><p className="storage-key">{STORAGE_KEY}</p></div><span className="storage-status"><i />{storageError ? 'Unavailable' : 'Local storage active'}</span></div>
      </section>
    </>
  )
}
