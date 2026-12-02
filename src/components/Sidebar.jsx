import { navigationItems } from '../data/provisioningData.js'
import Icon from './Icon.jsx'

export default function Sidebar({ activePage, deviceCount, mobileMenuOpen, onNavigate, onSignOut, userName }) {
  return (
    <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onNavigate('Overview') }}>
        <span className="brand-mark"><Icon name="layers" size={21} /></span>
        <span className="brand-name">IOT-Provisioning Devices</span>
      </a>
      <div className="workspace-switcher">
        <span className="workspace-avatar">I</span>
        <span className="workspace-text"><strong>IOT-Provisioning Devices</strong><small>Enterprise workspace</small></span>
        <span className="switch-chevron"><Icon name="chevron" size={15} /></span>
      </div>
      <div className="nav-section-label">WORKSPACE</div>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <button type="button" className={`nav-item ${activePage === item.label ? 'nav-item-active' : ''}`} key={item.label} onClick={() => onNavigate(item.label)}>
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
            {item.label === 'Devices' && <span className="nav-count">{String(deviceCount).padStart(2, '0')}</span>}
          </button>
        ))}
      </nav>
      <div className="nav-section-label services-nav-label">MANAGEMENT</div>
      <nav className="primary-nav" aria-label="Management navigation">
        <button type="button" className={`nav-item ${activePage === 'Services' ? 'nav-item-active' : ''}`} onClick={() => onNavigate('Services')}>
          <Icon name="hub" size={18} /><span>Microservices</span><span className="nav-live-dot" />
        </button>
        <button type="button" className={`nav-item ${activePage === 'Settings' ? 'nav-item-active' : ''}`} onClick={() => onNavigate('Settings')}>
          <Icon name="settings" size={18} /><span>Settings</span>
        </button>
      </nav>
      <div className="sidebar-bottom">
        <div className="network-card">
          <div className="network-card-top"><span className="network-pulse" />Development network</div>
          <p>Private test environment</p>
          <div className="network-card-foot"><span>Chain ID</span><strong>NX-1042</strong></div>
        </div>
        <button type="button" className="profile-button" onClick={onSignOut} aria-label="Sign out">
          <span className="profile-avatar">{userName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span>
          <span className="profile-text"><strong>{userName}</strong><small>Signed in</small></span>
          <Icon name="logOut" size={18} />
        </button>
      </div>
    </aside>
  )
}
