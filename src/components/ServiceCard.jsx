import Icon from './Icon.jsx'

export default function ServiceCard({ service }) {
  return (
    <article className="panel service-detail-card">
      <div className="service-detail-top">
        <span className="service-detail-icon"><Icon name={service.icon} size={20} /></span>
        <span className="service-operational"><i />{service.status}</span>
      </div>
      <h2>{service.name}</h2>
      <p>{service.description}</p>
      <div className="service-detail-foot"><span>Response time</span><strong>{service.latency}</strong></div>
      <div className="service-card-note"><Icon name="layers" size={14} /> Local development status</div>
    </article>
  )
}
