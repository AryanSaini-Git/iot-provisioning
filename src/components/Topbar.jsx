import Icon from './Icon.jsx'

export default function Topbar({ activePage, onToggleMenu, onToast }) {
  return (
    <header className="topbar">
      <button type="button" className="mobile-menu-button" onClick={onToggleMenu} aria-label="Toggle navigation"><span /><span /><span /></button>
      <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{activePage}</strong></div>
      <div className="topbar-actions">
        <div className="environment-badge"><span />Development</div>
        <button type="button" className="icon-button notification-button" aria-label="Notifications" onClick={() => onToast('You’re all caught up')}><Icon name="bell" size={19} /><i /></button>
        <div className="topbar-divider" />
        <button type="button" className="help-button" onClick={() => onToast('Your local workspace is ready to explore')}>Help center <Icon name="arrow" size={14} /></button>
      </div>
    </header>
  )
}
