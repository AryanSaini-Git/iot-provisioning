import { useEffect, useMemo, useState } from 'react'
import '../App.css'
import DeviceModal from './DeviceModal.jsx'
import Icon from './Icon.jsx'
import PageFooter from './PageFooter.jsx'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import { makeEvent, persistData, readStoredData } from '../utils/provisioningStorage.js'
import { clearSignedInEmail, readSignedInEmail, saveSignedInEmail } from '../utils/localAuthentication.js'
import DevicesPage from '../pages/DevicesPage.jsx'
import LedgerPage from '../pages/LedgerPage.jsx'
import OverviewPage from '../pages/OverviewPage.jsx'
import ProvisioningPage from '../pages/ProvisioningPage.jsx'
import ServicesPage from '../pages/ServicesPage.jsx'
import SettingsPage from '../pages/SettingsPage.jsx'
import AuthenticationPage from '../pages/AuthenticationPage.jsx'

const INITIAL_PAGE = 'Overview'

function getDisplayNameFromEmail(email) {
  const username = email.split('@')[0]
  const words = username.split(/[._+-]+/).filter(Boolean)
  return words.map((word) => `${word[0].toUpperCase()}${word.slice(1)}`).join(' ') || 'there'
}

export default function ProvisioningApp() {
  const [signedInEmail, setSignedInEmail] = useState(readSignedInEmail)
  const [data, setData] = useState(readStoredData)
  const [activePage, setActivePage] = useState(INITIAL_PAGE)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All status')
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [storageError, setStorageError] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', type: 'Temperature', location: '' })

  useEffect(() => {
    window.history.replaceState({ appPage: INITIAL_PAGE }, '', window.location.href)

    function handlePopState(event) {
      if (typeof event.state?.appPage === 'string') {
        setActivePage(event.state.appPage)
      }
      setMobileMenuOpen(false)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const activeCount = data.devices.filter((device) => device.status === 'Active').length
  const pendingCount = data.devices.filter((device) => device.status === 'Pending').length
  const userName = getDisplayNameFromEmail(signedInEmail)
  const isAuthenticated = Boolean(signedInEmail)
  const filteredDevices = useMemo(() => data.devices.filter((device) => {
    const matchesQuery = `${device.name} ${device.id} ${device.type} ${device.location}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (statusFilter === 'All status' || device.status === statusFilter)
  }), [data.devices, query, statusFilter])

  if (!isAuthenticated) {
    return <AuthenticationPage onAuthenticate={signIn} />
  }

  function saveData(nextData) {
    setData(nextData)
    try {
      persistData(nextData)
      setStorageError(false)
    } catch (error) {
      console.error('Could not save provisioning data to local storage.', error)
      setStorageError(true)
    }
  }

  function addDevice(event) {
    event.preventDefault()
    const name = form.name.trim()
    const location = form.location.trim()
    if (!name || !location) return

    const newDevice = {
      id: `DV-${Math.floor(2050 + Math.random() * 8000)}`,
      name,
      type: form.type,
      location,
      status: 'Pending',
      lastSeen: 'Waiting for setup',
      icon: 'devices',
    }

    saveData({
      ...data,
      devices: [newDevice, ...data.devices],
      events: [makeEvent('Device enrollment requested', `${name} · Registry service`, 'registered'), ...data.events],
    })
    setForm({ name: '', type: 'Temperature', location: '' })
    setModalOpen(false)
    setToast(`${name} added to the provisioning queue`)
    navigateTo('Devices')
  }

  function provisionDevice(device) {
    saveData({
      ...data,
      devices: data.devices.map((item) => item.id === device.id
        ? { ...item, status: 'Active', lastSeen: 'Just now' }
        : item),
      events: [makeEvent('Device identity verified', `${device.name} · Identity service`), ...data.events],
    })
    setToast(`${device.name} provisioned successfully`)
  }

  function toggleDeviceStatus(device) {
    const status = device.status === 'Active' ? 'Inactive' : 'Active'
    saveData({
      ...data,
      devices: data.devices.map((item) => item.id === device.id
        ? { ...item, status, lastSeen: status === 'Active' ? 'Just now' : item.lastSeen }
        : item),
      events: [makeEvent(`Device ${status.toLowerCase()}`, `${device.name} · Device registry`), ...data.events],
    })
    setToast(`${device.name} ${status === 'Active' ? 'activated' : 'deactivated'}`)
  }

  function updateDevice(device) {
    saveData({
      ...data,
      devices: data.devices.map((item) => item.id === device.id ? { ...item, name: device.name, type: device.type, location: device.location } : item),
      events: [makeEvent('Device configuration updated', `${device.name} · Registry service`, 'security'), ...data.events],
    })
    setToast(`${device.name} configuration saved`)
  }

  function deleteDevice(device) {
    if (!window.confirm(`Delete "${device.name}" from your device registry?`)) return

    saveData({
      ...data,
      devices: data.devices.filter((item) => item.id !== device.id),
      deletedDeviceIds: [...new Set([...(data.deletedDeviceIds || []), device.id])],
      events: [makeEvent('Device removed from registry', `${device.name} · Device registry`, 'security'), ...data.events],
    })
    setToast(`${device.name} deleted`)
  }

  function exportData() {
    const file = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'iot-provisioning-devices-data.json'
    link.click()
    URL.revokeObjectURL(url)
    setToast('Your provisioning data has been exported')
  }

  function navigateTo(page) {
    if (page !== activePage) {
      window.history.pushState({ appPage: page }, '', window.location.href)
    }
    setActivePage(page)
    setMobileMenuOpen(false)
  }

  function signIn(email, keepSignedIn) {
    if (keepSignedIn) {
      try {
        saveSignedInEmail(email)
      } catch (error) {
        console.error('Could not save the sign-in session.', error)
        throw new Error('Could not save your sign-in. Check browser storage and try again.', { cause: error })
      }
    } else {
      clearSignedInEmail()
    }
    setSignedInEmail(email)
  }

  function signOut() {
    try {
      clearSignedInEmail()
    } catch (error) {
      console.error('Could not clear the sign-in session.', error)
    }
    setSignedInEmail('')
  }

  function renderPage() {
    switch (activePage) {
      case 'Devices':
        return <DevicesPage devices={filteredDevices} totalCount={data.devices.length} query={query} onQueryChange={setQuery} statusFilter={statusFilter} onStatusFilterChange={setStatusFilter} onAddDevice={() => setModalOpen(true)} onProvision={provisionDevice} onToggleStatus={toggleDeviceStatus} onDelete={deleteDevice} onExport={exportData} />
      case 'Provisioning':
        return <ProvisioningPage devices={data.devices} pendingCount={pendingCount} onAddDevice={() => setModalOpen(true)} onProvision={provisionDevice} />
      case 'Ledger':
        return <LedgerPage events={data.events} onExport={exportData} />
      case 'Services':
        return <ServicesPage services={data.services} />
      case 'Settings':
        return <SettingsPage storageError={storageError} onExport={exportData} />
      default:
        return <OverviewPage devices={data.devices} events={data.events} services={data.services} activeCount={activeCount} pendingCount={pendingCount} userName={userName} onAddDevice={() => setModalOpen(true)} onNavigate={navigateTo} onProvision={provisionDevice} onToggleStatus={toggleDeviceStatus} onDelete={deleteDevice} onUpdateDevice={updateDevice} onExport={exportData} />
    }
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} deviceCount={data.devices.length} mobileMenuOpen={mobileMenuOpen} onNavigate={navigateTo} onSignOut={signOut} userName={userName} />
      <main className="main-area">
        <Topbar activePage={activePage} onToggleMenu={() => setMobileMenuOpen((open) => !open)} onToast={setToast} />
        <div className="page-content">
          {storageError && <div className="storage-warning" role="alert">Browser storage is unavailable. Changes may not persist after you close this tab.</div>}
          {renderPage()}
          <PageFooter />
        </div>
      </main>
      {mobileMenuOpen && <button type="button" className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileMenuOpen(false)} />}
      {modalOpen && <DeviceModal form={form} setForm={setForm} onClose={() => setModalOpen(false)} onSubmit={addDevice} />}
      {toast && <div className="toast" role="status"><span className="toast-check"><Icon name="check" size={15} /></span>{toast}</div>}
    </div>
  )
}
