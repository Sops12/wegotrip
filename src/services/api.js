const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:4000'

export async function fetchDestinations() {
  try {
    const res = await fetch(`${API_BASE}/destinations`)
    if (!res.ok) throw new Error(`API error: ${res.status}`)
    const data = await res.json()
    return data
  } catch (err) {
    console.error('[API] fetchDestinations error:', err)
    throw err
  }
}

export async function getDestinationById(id) {
  try {
    const res = await fetch(`${API_BASE}/destinations/${id}`)
    if (!res.ok) throw new Error(`API error: ${res.status}`)
    const data = await res.json()
    return data
  } catch (err) {
    console.error('[API] getDestinationById error:', err)
    throw err
  }
}

export async function getFeaturedDestination() {
  const items = await fetchDestinations()
  return items.find(d => d.is_featured) || items[0]
}