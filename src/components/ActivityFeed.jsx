import Icon from './Icon.jsx'

export default function ActivityFeed({ events, expanded = false }) {
  return (
    <div className={`activity-list ${expanded ? 'activity-list-expanded' : ''}`}>
      {events.map((event) => (
        <div className="activity-item" key={event.id}>
          <span className={`activity-icon activity-icon-${event.kind}`}><Icon name={event.kind === 'security' ? 'shield' : event.kind === 'registered' ? 'plus' : 'check'} size={15} /></span>
          <div className="activity-copy"><strong>{event.title}</strong><span>{event.detail}</span>{expanded && <code>{event.hash}</code>}</div>
          <time>{event.time}</time>
        </div>
      ))}
      {events.length === 0 && <div className="activity-empty">No activity yet. Events will appear here as devices are enrolled.</div>}
    </div>
  )
}
