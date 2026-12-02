import Icon from './Icon.jsx'

export default function ServiceStrip({ services }) {
  return (
    <div className="service-strip">
      {services.map((service) => (
        <div className="service-item" key={service.name}>
          <span className="service-icon"><Icon name={service.icon} size={16} /></span>
          <span className="service-item-name">{service.name}</span>
          <span className="service-ok-dot" />
        </div>
      ))}
    </div>
  )
}
