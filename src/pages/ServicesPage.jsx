import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ServiceCard from '../components/ServiceCard.jsx'

export default function ServicesPage({ services }) {
  return (
    <>
      <PageHeader isPageTitle eyebrow="PLATFORM HEALTH" title="Microservices" description="Independent services in the device onboarding pipeline.">
        <span className="status-summary status-summary-page"><span /> All systems operational</span>
      </PageHeader>
      <div className="service-grid">{services.map((service) => <ServiceCard service={service} key={service.name} />)}</div>
      <section className="panel architecture-panel">
        <div className="panel-heading"><div><h2>Provisioning architecture</h2><p>Each service has a distinct responsibility in the local workflow.</p></div></div>
        <div className="architecture-flow">
          {services.map((service, index) => (
            <div className="architecture-step" key={service.name}>
              <span className="architecture-number">0{index + 1}</span>
              <span className="architecture-icon"><Icon name={service.icon} size={18} /></span>
              <strong>{service.name}</strong>
              {index < services.length - 1 && <span className="architecture-connector"><Icon name="arrow" size={14} /></span>}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
