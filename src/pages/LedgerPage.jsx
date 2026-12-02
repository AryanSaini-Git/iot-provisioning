import ActivityFeed from '../components/ActivityFeed.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'

export default function LedgerPage({ events, onExport }) {
  return (
    <>
      <PageHeader isPageTitle eyebrow="AUDIT & TRUST" title="Local ledger" description="Review device events recorded in this workspace.">
        <button type="button" className="secondary-button" onClick={onExport}><Icon name="download" size={16} /> Export records</button>
      </PageHeader>
      <div className="ledger-notice"><Icon name="blocks" size={17} /><span><strong>Development ledger.</strong> Events are simulated locally; no blockchain transaction is sent.</span><span className="notice-chain-id">NX-1042 · TEST NETWORK</span></div>
      <section className="panel full-page-panel ledger-page-panel">
        <div className="panel-heading"><div><h2>Recorded events <span className="title-count">{events.length}</span></h2><p>Local audit history stored in this browser.</p></div><span className="ledger-live"><i /> Local ledger active</span></div>
        <ActivityFeed events={events} expanded />
      </section>
    </>
  )
}
