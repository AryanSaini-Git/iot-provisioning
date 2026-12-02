import DeviceTable from '../components/DeviceTable.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function ProvisioningPage({ devices, pendingCount, onAddDevice, onProvision }) {
  const pendingDevices = devices.filter((device) => device.status === 'Pending')

  return (
    <>
      <PageHeader isPageTitle eyebrow="ENROLLMENT WORKFLOW" title="Provisioning queue" description="Verify device identity and activate trusted devices.">
        <button type="button" className="primary-button" onClick={onAddDevice}><Icon name="plus" size={17} /> Enroll device</button>
      </PageHeader>
      <div className="provisioning-banner">
        <span className="banner-shield"><Icon name="shield" size={22} /></span>
        <div><strong>Secure onboarding pipeline</strong><p>New devices are registered and identity-checked before being recorded in the local ledger.</p></div>
        <span className="banner-status"><i /> Pipeline ready</span>
      </div>
      <section className="panel full-page-panel">
        <div className="panel-heading devices-toolbar"><div><h2>Awaiting provisioning <span className="title-count">{pendingCount}</span></h2><p>Select a device to complete its local enrollment.</p></div></div>
        <DeviceTable devices={pendingDevices} onProvision={onProvision} showAll />
        {pendingCount === 0 && <div className="empty-state"><span className="empty-state-icon success-empty"><Icon name="check" size={22} /></span><strong>All devices are provisioned</strong><p>Newly enrolled devices will appear here.</p><button type="button" className="text-button" onClick={onAddDevice}>Enroll a device <Icon name="arrow" size={14} /></button></div>}
      </section>
    </>
  )
}
