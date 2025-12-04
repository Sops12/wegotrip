import React, { useEffect, useState, useContext } from 'react'
import Navbar from './components/Navbar'
import Sections from './components/Sections'

import { DestinationProvider, DestinationContext } from './context/DestinationContext'
import { getFeaturedDestination, fetchDestinations } from './services/api'

function AppContent(){
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedDestinationId, setSelectedDestinationId] = useState(null)
  const { updateActiveDestination, updateDestinations } = useContext(DestinationContext)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData(){
    try {
      setLoading(true)
      setError(null)
      const featured = await getFeaturedDestination()
      const allDests = await fetchDestinations()
      
      updateActiveDestination(featured)
      updateDestinations(allDests)
    } catch (err) {
      console.error('Error loading data:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleDestinationClick(destinationId) {
    setSelectedDestinationId(destinationId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleBackToHome() {
    setSelectedDestinationId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return (
      <div className="app-root">
        <div className="loading-screen">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-root">
      <Navbar />
      {selectedDestinationId ? (
        <DestinationDetail 
          destinationId={selectedDestinationId} 
          onBack={handleBackToHome}
        />
      ) : (
        <Sections onDestinationClick={handleDestinationClick} />
      )}
    </div>
  )
}

export default function App(){
  return (
    <DestinationProvider>
      <AppContent />
    </DestinationProvider>
  )
}
