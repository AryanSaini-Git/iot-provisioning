import Icon from './Icon.jsx'

export default function StatCard({ label, icon, iconClass, value, suffix, trend, trendUp, footnote, dotClass }) {
  return (
    <article className="stat-card">
      <div className="stat-card-head"><span>{label}</span><span className={`stat-icon ${iconClass}`}><Icon name={icon} size={18} /></span></div>
      <div className="stat-value">{value}{suffix && <span className="stat-percent">{suffix}</span>}<span className={`stat-trend ${trendUp ? 'stat-trend-up' : ''}`}>{trendUp && <Icon name="arrow" size={12} />}{trend}</span></div>
      <div className="stat-bottom"><span className={`stat-dot ${dotClass}`} />{footnote}</div>
    </article>
  )
}
