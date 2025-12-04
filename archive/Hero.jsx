import React, { useEffect, useState, useRef, useContext } from 'react'
import { DestinationContext } from '../context/DestinationContext'

// Hero component dengan dynamic background + carousel thumbnail horizontal
// Background dari hero_image_url, carousel dari images array

export default function Hero({ destination, destinations = [] }){
  const base = import.meta.env.VITE_IMAGEKIT_URL || 'https://ik.imagekit.io/your_imagekit_id'
  const { updateActiveDestination } = useContext(DestinationContext)

  function getImageUrl(path, opts = { w: 1920, h: 1080, q: 80 }){
    if(!path) return ''
    const p = path.startsWith('/') ? path.slice(1) : path
    if(base.includes('imagekit')){
      return `${base}/tr:w-${opts.w},h-${opts.h},q=${opts.q}/${p}`
    }
    return `${base}${path}`
  }

  // If no destination provided, render a simple placeholder
  if(!destination) {
    return (
      <section className="hero-section" style={{backgroundColor:'#222', height:'50vh', display:'flex', alignItems:'center', justifyContent:'center'}}>
        <div style={{textAlign:'center', color:'white'}}>
          <h2>We Go Trip</h2>
          <p>Loading destinasi...</p>
        </div>
      </section>
    )
  }

  // Build image URLs for hero
  const heroImagePath = destination.image_background || ''
  
  // Carousel dari semua destinations (show thumbnail carousel)
  const carouselDests = destinations.length > 0 ? destinations : [destination]

  console.log('[Hero] Destination:', destination.name)
  console.log('[Hero] image_background:', heroImagePath)
  console.log('[Hero] Carousel destinations:', carouselDests.length)
  console.log('[Hero] Carousel dests detail:', carouselDests.map(d => ({
    name: d.name,
    image_carousel: d.image_carousel,
    image_background: d.image_background
  })))

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [displayData, setDisplayData] = useState({
    title: destination.name,
    location: destination.location,
    description: destination.short_desc,
    price: destination.price_from
  })
  const autoRef = useRef(null)

  // When the destination changes, reset carousel
  useEffect(() => {
    setActiveImageIndex(0)
    setDisplayData({
      title: destination.name,
      location: destination.location,
      description: destination.short_desc,
      price: destination.price_from
    })
    updateActiveDestination(destination)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination])

  // When carousel selection changes, update active destination to carousel item
  useEffect(() => {
    if(carouselDests[activeImageIndex]){
      const selectedDest = carouselDests[activeImageIndex]
      setDisplayData({
        title: selectedDest.name,
        location: selectedDest.location,
        description: selectedDest.short_desc,
        price: selectedDest.price_from
      })
      updateActiveDestination(selectedDest)
      console.log('[Hero] Carousel selected:', selectedDest.name)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeImageIndex])

  function startAuto(){
    stopAuto()
    if(carouselDests.length <= 1) return
    autoRef.current = setInterval(() => {
      setActiveImageIndex(i => (i + 1) % carouselDests.length)
    }, 6000)
  }

  function stopAuto(){
    if(autoRef.current) clearInterval(autoRef.current)
    autoRef.current = null
  }

  function selectImage(idx){
    setActiveImageIndex(idx)
    startAuto()
  }

  function prevImage(){
    setActiveImageIndex(i => (i - 1 + carouselDests.length) % carouselDests.length)
    startAuto()
  }

  function nextImage(){
    setActiveImageIndex(i => (i + 1) % carouselDests.length)
    startAuto()
  }

  // Generate WhatsApp link
  function generateWaLink(){
    const phone = (destination.whatsapp_number || '').replace(/[^0-9]/g, '')
    let template = destination.wa_message_template || 'Halo, saya tertarik dengan paket {{name}}.'
    template = template.replace(/{{\s*name\s*}}/gi, destination.name || '')
    template = template.replace(/{{\s*price_from\s*}}/gi, destination.price_from ? destination.price_from.toString() : '')
    template = template.replace(/{{\s*location\s*}}/gi, destination.location || '')
    const encoded = encodeURIComponent(template)
    return phone ? `https://wa.me/${phone}?text=${encoded}` : `https://api.whatsapp.com/send?text=${encoded}`
  }

  // Hero background dari current selected destination (via carousel)
  const currentDest = carouselDests[activeImageIndex] || destination
  const displayImage = getImageUrl(currentDest.image_background || '')
  console.log('[Hero] Display background URL:', displayImage)

  return (
    <section className="hero-section" style={{
      backgroundImage: `url(${displayImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      {/* Overlay gradient */}
      <div className="hero-overlay"></div>

      {/* Content container */}
      <div className="hero-wrapper">
        {/* Left side: Text content */}
        <div className="hero-text-box">
          <h1 className="hero-title">{displayData.title}</h1>
          <p className="hero-location">{displayData.location}</p>
          <p className="hero-description">{displayData.description}</p>
          
          <div className="hero-booking-section">
            <div className="price-block">
              <span className="price-label">Mulai dari</span>
              <span className="price-amount">Rp {displayData.price?.toLocaleString('id-ID')}</span>
            </div>
            <a className="btn-pesan" href={generateWaLink()} target="_blank" rel="noopener noreferrer">
              Pesan Sekarang
            </a>
          </div>
        </div>

        {/* Right side: Bottom carousel */}
        <div className="carousel-bottom">
          <div className="carousel-track">
            {carouselDests.map((dest, idx) => (
              <div
                key={idx}
                className={`carousel-item ${idx === activeImageIndex ? 'active' : ''}`}
                onClick={() => selectImage(idx)}
              >
                <img src={dest.image_carousel} alt={dest.name} />
              </div>
            ))}
          </div>

          {/* Navigation controls */}
          <div className="carousel-controls">
            <button className="carousel-btn prev" onClick={prevImage} aria-label="Previous">‹</button>
            <button className="carousel-btn next" onClick={nextImage} aria-label="Next">›</button>
            <div className="carousel-dots">
              {carouselDests.map((_, idx) => (
                <button
                  key={idx}
                  className={`dot ${idx === activeImageIndex ? 'active' : ''}`}
                  onClick={() => selectImage(idx)}
                  aria-label={`Destination ${idx + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
