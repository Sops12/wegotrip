import React, { useContext, useState, useEffect } from 'react'
import { DestinationContext } from '../context/DestinationContext'
import { FaInstagram } from 'react-icons/fa'
import { SiTiktok } from 'react-icons/si'

export default function Sections({ onDestinationClick }){
  const { activeDestination, destinations, updateActiveDestination } = useContext(DestinationContext)
  const [homeCarouselIndex, setHomeCarouselIndex] = useState(0)
  const [waMessage, setWaMessage] = useState('')
  
  // Sync carousel index with active destination
  useEffect(() => {
    if (activeDestination && destinations.length > 0) {
      const index = destinations.findIndex(d => d.id === activeDestination.id)
      if (index !== -1) {
        setHomeCarouselIndex(index)
      }
    }
  }, [activeDestination, destinations])

  // Get background image from active destination (local path)
  const bgPath = activeDestination?.image_background || ''
  const bgImage = bgPath ? `url(${bgPath})` : ''
  console.log('[Sections] Active destination:', activeDestination?.name, '| Background path:', bgPath)

  const bgStyle = {
    backgroundImage: bgImage 
      ? `linear-gradient(135deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 100%), ${bgImage}`
      : `linear-gradient(135deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 100%)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    transition: 'background-image 0.5s ease-in-out'
  }

  // Handle carousel thumbnail click: update active destination
  function handleCarouselClick(idx){
    if(destinations[idx]){
      setHomeCarouselIndex(idx)
      updateActiveDestination(destinations[idx])
      console.log('[Sections] Carousel clicked:', destinations[idx].name)
      // Smooth scroll to trips section
      setTimeout(() => {
        document.getElementById('destination-trips')?.scrollIntoView({behavior:'smooth'})
      }, 100)
    }
  }

  function openWhatsAppForTrip(trip){
    try{
      const phone = '6285156894654'
      const tripName = trip?.name || ''
      const destName = activeDestination?.name || ''
      const text = `Halo, saya tertarik paket \"${tripName}\" di ${destName}. Mohon informasinya.`
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
      window.open(url, '_blank')
    }catch(err){
      console.error('[Sections] Failed to open WhatsApp:', err)
    }
  }

  function formatPrice(price) {
    if (!price) return '-'
    const formatted = new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
    return `Rp. ${formatted}`
  }

  function getImageUrl(imagePath) {
    if (!imagePath) return ''
    return imagePath.startsWith('http') ? imagePath : imagePath
  }

  // Get carousel image URL (local path)
  function getCarouselImageUrl(imagePath) {
    if (!imagePath) return ''
    // If it's already a full URL, use it; otherwise use local path
    return imagePath.startsWith('http') ? imagePath : imagePath
  }

  return (
    <>
      {/* Home Section */}
      <section id="home" className="page-section section-home">
        <div className="section-overlay" style={bgStyle}></div>
        <div className="home-layout">
          {/* Left: Content */}
          <div className="home-content">
            <h1 key={activeDestination?.id || 'default'} className="home-title">
              {activeDestination?.name || 'Welcome'}
            </h1>
            <p key={`desc-${activeDestination?.id || 'default'}`} className="home-description">
              {activeDestination?.short_desc || 'Jelajahi keindahan destinasi wisata Indonesia bersama kami.'}
            </p>
            <button 
              className="btn-see-more" 
              onClick={() => {
                if (activeDestination && onDestinationClick) {
                  onDestinationClick(activeDestination.id)
                } else {
                  document.getElementById('destinations')?.scrollIntoView({behavior:'smooth'})
                }
              }}
            >
              see more
            </button>
          </div>

          {/* Right: Carousel Thumbnails Only */}
          <div className="home-carousel">
            <div className="carousel-thumbnails">
              {destinations.map((dest, idx) => {
                const carouselImageUrl = getCarouselImageUrl(dest.image_carousel)
                return (
                  <div
                    key={dest.id}
                    className={`carousel-thumb ${idx === homeCarouselIndex ? 'active' : ''}`}
                    onClick={() => handleCarouselClick(idx)}
                  >
                    {carouselImageUrl ? (
                      <img src={carouselImageUrl} alt={dest.name} />
                    ) : (
                      <div className="carousel-thumb-placeholder">
                        <span>{dest.name}</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Destination Trips Section - Dynamic based on active destination */}
      {activeDestination && activeDestination.trips && activeDestination.trips.length > 0 && (
        <section id="destination-trips" className="destination-trips-dynamic-section">
          <div className="destination-trips-dynamic-overlay" style={bgStyle}></div>
          <div className="destination-trips-dynamic-content">
            <h2 className="destination-trips-title">{activeDestination.name} - Paket Trip</h2>
            <div className="destination-trips-list">
              {activeDestination.trips.map((trip, index) => {
                // Variasi positioning: center, right, left, center, etc.
                let positionClass = 'trip-card-center'
                if (index === 0) positionClass = 'trip-card-left'
                else if (index === 1) positionClass = 'trip-card-right'
                else if (index === 2) positionClass = 'trip-card-left'
                else positionClass = index % 2 === 0 ? 'trip-card-left' : 'trip-card-right'
                
                return (
                <div key={trip.id} className="destination-trip-card-section">
                  <div className="destination-trip-card-content">
                    <div
                      className={`trip-card-wrapper ${positionClass}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => openWhatsAppForTrip(trip)}
                      onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') openWhatsAppForTrip(trip) }}
                    >
                      {trip.image_url && (
                        <div className="trip-card-image">
                          <img 
                            src={getImageUrl(trip.image_url)} 
                            alt={trip.name}
                            onLoad={() => console.log('[Sections] Trip image loaded:', trip.image_url)}
                            onError={(e) => {
                              console.error('[Sections] Image failed to load:', trip.image_url, getImageUrl(trip.image_url))
                              e.target.style.display = 'none'
                            }}
                          />
                          {trip.image_description && (
                            <div className="trip-image-description">
                              {trip.image_description}
                            </div>
                          )}
                        </div>
                      )}
                      <div className="trip-card-content">
                        <h3 className="trip-card-title">{trip.name}</h3>
                        {trip.description && (
                          <p className="trip-card-desc">{trip.description}</p>
                        )}
                        {trip.duration && (
                          <p className="trip-card-duration">Trip {trip.duration} di {activeDestination.name}</p>
                        )}
                        {trip.price && (
                          <div className="trip-card-pricing">
                            {trip.min_participants ? (
                              <p className="trip-price-line">
                                Harga paket Tour/pax + Primebizz Hotel : {formatPrice(trip.price)}/Orang (Minimal {trip.min_participants} Orang)
                              </p>
                            ) : (
                              <p className="trip-price-line">
                                Harga paket Tour/pax + Primebizz Hotel : {formatPrice(trip.price)}/Orang
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <section id="about" className="page-section section-about">
        <div className="section-overlay" style={bgStyle}></div>
        <div className="section-inner section-content">
          <h2>About We Go Trip</h2>
          <div className="about-content-minimal">
            <p className="about-description">We Go Trip adalah platform booking wisata yang menyediakan paket tour ke destinasi-destinasi terbaik di Indonesia. Dengan pengalaman lebih dari 5 tahun, kami berkomitmen memberikan pengalaman wisata yang tak terlupakan.</p>
            <div className="about-features-minimal">
              <div className="about-feature-item">
                <span className="feature-check">✓</span>
                <span className="feature-text">Paket wisata terpercaya dan terjangkau</span>
              </div>
              <div className="about-feature-item">
                <span className="feature-check">✓</span>
                <span className="feature-text">Pemandu wisata profesional dan berpengalaman</span>
              </div>
              <div className="about-feature-item">
                <span className="feature-check">✓</span>
                <span className="feature-text">Fasilitas lengkap dan kenyamanan terjamin</span>
              </div>
              <div className="about-feature-item">
                <span className="feature-check">✓</span>
                <span className="feature-text">Customer service 24/7 siap membantu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section (WhatsApp-first) */}
      <section id="contact" className="page-section section-contact">
        <div className="section-overlay" style={bgStyle}></div>
        <div className="section-inner section-content">
          <h2>Contact Us</h2>
          <div className="contact-content-wrapper contact-grid-reverse">
            <div className="contact-direct-card">
              <h3>Hubungi via WhatsApp</h3>
              <p className="contact-direct-note">Untuk respon cepat, kirim pesan langsung ke WhatsApp kami.</p>
              <textarea
                className="contact-direct-textarea"
                placeholder="Tulis pesan Anda..."
                rows={5}
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
              />
              <div className="contact-direct-actions">
                <button
                  type="button"
                  className="btn-submit"
                  onClick={() => {
                    const phone = '6285156894654'
                    const text = waMessage && waMessage.trim() ? waMessage : 'Halo, saya tertarik dengan informasi paket wisata.'
                    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
                    window.open(url, '_blank')
                  }}
                >
                  Kirim via WhatsApp
                </button>
              </div>
              <div className="contact-info-quick">
                <div><strong>WhatsApp:</strong> <a href="https://wa.me/+6285156894654">+62 851 5689 4654</a></div>
                <div><strong>Email:</strong> <a href="mailto:info@wegotrip.com">info@wegotrip.com</a></div>
              </div>
            </div>

            <div className="contact-socials">
              <h3>Ikuti Kami</h3>
              <div className="social-list">
                <a className="social-icon" href="https://www.instagram.com/wegotrip.bjm/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <FaInstagram className="social-svg" aria-hidden="true" />
                  <span className="social-label">@wegotrip.bjm</span>
                </a>
                <a className="social-icon" href="https://www.tiktok.com/@wegotrip.bjm" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <SiTiktok className="social-svg" aria-hidden="true" />
                  <span className="social-label">@wegotrip.bjm</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
