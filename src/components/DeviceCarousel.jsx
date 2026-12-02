import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import DeviceCard from './DeviceCard.jsx'

export default function DeviceCarousel({ devices, onViewDetails, onConfigure, onProvision, onToggleStatus, onDelete }) {
  const trackRef = useRef(null)
  const touchStart = useRef(null)
  const wheelGesture = useRef({ accumulatedDelta: 0, coolingDown: false, timeout: null })
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(activeIndex)

  const goToDevice = (index) => {
    setActiveIndex(Math.max(0, Math.min(devices.length - 1, index)))
  }

  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return

    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStart.current.x
    const deltaY = touch.clientY - touchStart.current.y
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      goToDevice(activeIndex + (deltaX < 0 ? 1 : -1))
    }
    touchStart.current = null
  }

  const canNavigate = devices.length > 1

  useEffect(() => {
    const track = trackRef.current
    if (!track || !canNavigate) return

    const gesture = wheelGesture.current
    const restartCooldown = () => {
      clearTimeout(gesture.timeout)
      gesture.timeout = setTimeout(() => {
        gesture.accumulatedDelta = 0
        gesture.coolingDown = false
        gesture.timeout = null
      }, 260)
    }
    const handleWheel = (event) => {
      if (event.ctrlKey || event.deltaMode !== 0) return

      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (!delta) return

      if (gesture.coolingDown) {
        event.preventDefault()
        restartCooldown()
        return
      }

      gesture.accumulatedDelta += delta
      if (Math.abs(gesture.accumulatedDelta) < 36) return

      const currentIndex = activeIndexRef.current
      const nextIndex = Math.max(0, Math.min(devices.length - 1, currentIndex + (gesture.accumulatedDelta > 0 ? 1 : -1)))
      gesture.accumulatedDelta = 0
      if (nextIndex === currentIndex) return

      event.preventDefault()
      gesture.coolingDown = true
      restartCooldown()
      setActiveIndex(nextIndex)
    }

    track.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      track.removeEventListener('wheel', handleWheel)
      clearTimeout(gesture.timeout)
      gesture.accumulatedDelta = 0
      gesture.coolingDown = false
      gesture.timeout = null
    }
  }, [canNavigate, devices.length])

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  return (
    <section className="device-carousel" aria-label="Device card stack">
      <div className="device-carousel-topline">
        <div><span className="carousel-live-indicator" />{devices.length} registered {devices.length === 1 ? 'device' : 'devices'}</div>
        {canNavigate && (
          <div className="device-carousel-controls">
            <span className="carousel-position" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(devices.length).padStart(2, '0')}</span>
            <button type="button" className="carousel-arrow" aria-label="Previous device" disabled={activeIndex === 0} onClick={() => goToDevice(activeIndex - 1)}><Icon name="chevron" size={17} /></button>
            <button type="button" className="carousel-arrow carousel-arrow-next" aria-label="Next device" disabled={activeIndex >= devices.length - 1} onClick={() => goToDevice(activeIndex + 1)}><Icon name="chevron" size={17} /></button>
          </div>
        )}
      </div>
      <div ref={trackRef} className="device-carousel-track" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStart.current = null }} aria-label="Scroll or swipe to browse devices">
        {devices.map((device, index) => {
          const offset = index - activeIndex
          const stackPosition = Math.abs(offset) > 2 ? (offset < 0 ? 'far-left' : 'far-right') : String(offset)

          return (
            <div
              className={`device-carousel-slide ${index === activeIndex ? 'device-carousel-slide-active' : ''}`}
              data-device-index={index}
              data-offset={stackPosition}
              key={device.id}
              aria-hidden={index !== activeIndex}
              inert={index !== activeIndex}
            >
              <DeviceCard
                device={device}
                onViewDetails={onViewDetails}
                onConfigure={onConfigure}
                onProvision={onProvision}
                onToggleStatus={onToggleStatus}
                onDelete={onDelete}
              />
            </div>
          )
        })}
      </div>
      {canNavigate && (
        <nav className="device-carousel-pagination" aria-label="Device carousel pages">
          {devices.map((device, index) => (
            <button
              type="button"
              key={device.id}
              className={`carousel-dot ${activeIndex === index ? 'carousel-dot-active' : ''}`}
              aria-label={`Show ${device.name}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              onClick={() => goToDevice(index)}
            />
          ))}
        </nav>
      )}
    </section>
  )
}
