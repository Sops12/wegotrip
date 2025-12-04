require('dotenv').config()
console.log('[INFO] Loading env variables...')
console.log('[INFO] DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET')
console.log('[INFO] PORT:', process.env.PORT || 4000)

const express = require('express')
const cors = require('cors')
const { PrismaClient } = require('@prisma/client')

console.log('[INFO] Creating Prisma client...')
let prisma
try {
  prisma = new PrismaClient({
    log: ['error', 'warn'],
    datasources: {
      db: {
        url: process.env.DATABASE_URL
      }
    }
  })
  console.log('[INFO] Prisma client created')
  // Test Prisma connection immediately
  prisma.$connect().then(() => {
    console.log('[INFO] Prisma connection successful')
  }).catch(err => {
    console.error('[ERROR] Prisma connection failed:', err.message)
    process.exit(1)
  })
} catch (err) {
  console.error('[ERROR] Failed to create Prisma client:', err.message)
  process.exit(1)
}

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000
console.log('[INFO] Express initialized, PORT =', PORT)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// GET /destinations - return list of destinations
app.get('/destinations', async (req, res) => {
  try {
    console.log('[DEBUG] GET /destinations called')
    const items = await prisma.destination.findMany({
      orderBy: { is_featured: 'desc' },
      include: {
        packages: true,
        trips: true,
      }
    })

    // Map to API-friendly shape
    const result = items.map(d => ({
      id: d.id,
      name: d.name,
      short_desc: d.short_desc,
      location: d.location,
      price_from: d.price_from,
      image_background: d.image_background,
      image_carousel: d.image_carousel,
      whatsapp_number: d.whatsapp_number,
      wa_message_template: d.wa_message_template,
      is_featured: d.is_featured,
      created_at: d.created_at,
      packages: d.packages.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        description: p.description,
      })),
      trips: d.trips.map(t => ({
        id: t.id,
        name: t.name,
        description: t.description,
        duration: t.duration,
        price: t.price,
        min_participants: t.min_participants,
        image_url: t.image_url,
        image_description: t.image_description,
      }))
    }))

    console.log(`[DEBUG] Found ${result.length} destinations`)
    res.json(result)
  } catch (err) {
    console.error('[ERROR] /destinations error:', err)
    res.status(500).json({ error: 'Internal server error', message: err.message })
  }
})

// GET /destinations/:id - return single destination with trips
app.get('/destinations/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    console.log('[DEBUG] GET /destinations/:id called, id:', id)
    
    const destination = await prisma.destination.findUnique({
      where: { id },
      include: {
        packages: true,
        trips: {
          orderBy: { created_at: 'asc' }
        }
      }
    })

    if (!destination) {
      return res.status(404).json({ error: 'Destination not found' })
    }

    const result = {
      id: destination.id,
      name: destination.name,
      short_desc: destination.short_desc,
      location: destination.location,
      price_from: destination.price_from,
      image_background: destination.image_background,
      image_carousel: destination.image_carousel,
      whatsapp_number: destination.whatsapp_number,
      wa_message_template: destination.wa_message_template,
      is_featured: destination.is_featured,
      created_at: destination.created_at,
      packages: destination.packages.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        description: p.description,
      })),
      trips: destination.trips.map(t => ({
        id: t.id,
        name: t.name,
        description: t.description,
        duration: t.duration,
        price: t.price,
        min_participants: t.min_participants,
        image_url: t.image_url,
        image_description: t.image_description,
      }))
    }

    console.log(`[DEBUG] Found destination: ${result.name} with ${result.trips.length} trips`)
    res.json(result)
  } catch (err) {
    console.error('[ERROR] /destinations/:id error:', err)
    res.status(500).json({ error: 'Internal server error', message: err.message })
  }
})

const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`[SUCCESS] Backend listening on http://127.0.0.1:${PORT}`)
  console.log(`[INFO] API endpoints:`)
  console.log(`      GET http://127.0.0.1:${PORT}/health`)
  console.log(`      GET http://127.0.0.1:${PORT}/destinations`)
  console.log(`      GET http://127.0.0.1:${PORT}/destinations/:id`)
})

server.on('error', (err) => {
  console.error('[ERROR] Server error:', err.message)
  if(err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`)
  }
  process.exit(1)
})

process.on('unhandledRejection', (reason, promise) => {
  console.error('[ERROR] Unhandled Rejection at:', promise, 'reason:', reason)
})

process.on('uncaughtException', (error) => {
  console.error('[ERROR] Uncaught Exception:', error)
  process.exit(1)
})
