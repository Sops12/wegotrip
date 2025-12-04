import React, { createContext, useState, useCallback } from 'react'

export const DestinationContext = createContext()

export function DestinationProvider({ children }){
  const [activeDestination, setActiveDestination] = useState(null)
  const [destinations, setDestinations] = useState([])

  const updateActiveDestination = (dest) => {
    console.log('[Context] Updating active destination to:', dest?.name);
    setActiveDestination(dest)
  }

  const updateDestinations = useCallback((dests) => {
    setDestinations(dests)
    // Use functional update to safely set initial destination without causing re-fetch loops
    setActiveDestination(prevActive => {
      if (dests.length > 0 && !prevActive) {
        return dests[0]
      }
      return prevActive
    })
  }, [])

  const value = {
    activeDestination,
    destinations,
    updateActiveDestination,
    updateDestinations
  }

  return (
    <DestinationContext.Provider value={value}>
      {children}
    </DestinationContext.Provider>
  )
}
