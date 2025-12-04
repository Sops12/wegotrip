const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main(){
  console.log('Start seeding...')

  // Clear existing data to ensure fresh paths
  await prisma.trip.deleteMany({})
  await prisma.package.deleteMany({})
  await prisma.destination.deleteMany({})
  console.log('Deleted all previous trips, packages and destinations.')

  const dest1 = await prisma.destination.create({
    data: {
      name: 'Bali Lovina',
      short_desc: 'Pulau Bali, surga tropis di jantung Indonesia, menawarkan pengalaman wisata yang tak terlupakan. Nikmati pantai berpasir putih dan pemandangan sunset yang memukau.',
      location: 'Bali',
      price_from: 4500000,
      image_background: '/images/bali-background.png',
      image_carousel: '/images/bali-carou.png',
      whatsapp_number: '628119876543',
      wa_message_template: 'Halo, saya tertarik dengan paket {{name}} (mulai dari Rp {{price_from}}). Apakah masih tersedia?',
      is_featured: true,
    },
    include: {
      packages: true,
    }
  })

  await prisma.package.createMany({
    data: [
      { name: 'Paket Tour 3H 2M (Bedugul - Bali Selatan)', price: 1170000, description: 'Harga paket Tour/pax + Primebizz Hotel : Rp. 1.170.000/Orang (Minimal 4 Orang)', destinationId: dest1.id },
      { name: 'Paket Tour 3H 2M (Ubud)', price: 1125000, description: 'Harga paket Tour/pax + Primebizz Hotel : Rp. 1.125.000/Orang (Minimal 5 Orang)', destinationId: dest1.id },
    ]
  })

  // Add trips for Bali
  await prisma.trip.createMany({
    data: [
      {
        name: 'Paket Tour 3H 2M (Bedugul - Bali Selatan)',
        description: 'Harga paket Tour/pax + Primebiz Hotel',
        duration: '3H 2M',
        price: 1770000,
        min_participants: 4,
        image_url: '/images/bali-carou.png',
        image_description: null, // Nanti user tambahkan sendiri
        destinationId: dest1.id
      },
      {
        name: 'Paket Tour 3H 2M (Bedugul - Bali Selatan)',
        description: 'Harga paket Tour/pax + Primebiz Hotel',
        duration: '3H 2M',
        price: 1725000,
        min_participants: 5,
        image_url: '/images/bali-carou.png',
        image_description: null,
        destinationId: dest1.id
      },
      {
        name: 'Sehari menyapa Pura Ulun Danu Bratan',
        description: 'Trip di Pura Ulun Danu Bratan',
        duration: '5 hari 4 malam',
        price: 2500000,
        min_participants: 2,
        image_url: '/images/bali-carou.png',
        image_description: null,
        destinationId: dest1.id
      },
      {
        name: 'Sehari menyapa Pura Ulun Danu Bratan',
        description: 'Trip di Pura Ulun Danu Bratan',
        duration: '7 hari 6 malam',
        price: 3200000,
        min_participants: 2,
        image_url: '/images/bali-carou.png',
        image_description: null,
        destinationId: dest1.id
      }
    ]
  })

  const dest2 = await prisma.destination.create({
    data: {
      name: 'Bromo Tour',
      short_desc: 'Gunung Bromo menawarkan pengalaman magis terutama saat matahari terbit, ketika cahaya pagi menyinari kabut tipis dan siluet gunung-gunung yang megah.',
      location: 'Bromo',
      price_from: 2400000,
      image_background: '/images/bromo-background.png',
      image_carousel: '/images/bromo-carou.png',
      whatsapp_number: '628123456789',
      wa_message_template: 'Hi, mau tanya untuk paket {{name}} di {{location}}. Harga mulai Rp {{price_from}} kan?',
      is_featured: false,
    }
  })

  await prisma.package.createMany({
    data: [
      { name: 'Bromo Midnight Tour', price: 550000, description: 'Paket wisata Bromo Midnight keberangkatan dari Malang/Batu. Private trip.', destinationId: dest2.id },
      { name: 'Bromo Sunrise Tour 2H 1M', price: 950000, description: 'Menginap 1 malam di Cemoro Lawang, menikmati sunrise dan lautan pasir.', destinationId: dest2.id },
    ]
  })

  // Add trips for Bromo
  await prisma.trip.createMany({
    data: [
      {
        name: 'Bromo Midnight Tour',
        description: 'Paket wisata Bromo Midnight keberangkatan dari Malang/Batu',
        duration: '1 hari',
        price: 550000,
        min_participants: 1,
        image_url: '/images/bromo-carou.png',
        image_description: null,
        destinationId: dest2.id
      },
      {
        name: 'Bromo Sunrise Tour',
        description: 'Menginap di Cemoro Lawang, menikmati sunrise dan lautan pasir',
        duration: '2H 1M',
        price: 950000,
        min_participants: 2,
        image_url: '/images/bromo-carou.png',
        image_description: null,
        destinationId: dest2.id
      }
    ]
  })

  const dest3 = await prisma.destination.create({
    data: {
      name: 'Raja Ampat',
      short_desc: 'Raja Ampat dikenal sebagai surga bahari dengan keanekaragaman laut terbaik. Jelajahi terumbu karang alami dan kehidupan laut yang menakjubkan.',
      location: 'Raja Ampat',
      price_from: 450000,
      image_background: '/images/ampat-background.png',
      image_carousel: '/images/ampat-carou.png',
      whatsapp_number: '628123456789',
      wa_message_template: 'Hi, mau tanya untuk paket {{name}} di {{location}}. Harga mulai Rp {{price_from}} kan?',
      is_featured: false,
    }
  })

  await prisma.package.createMany({
    data: [
      { name: 'Raja Ampat Tour 4H 3M (Pianemo)', price: 2800000, description: 'Tour Pianemo, Telaga Bintang, dan snorkeling di spot terbaik Raja Ampat.', destinationId: dest3.id },
    ]
  })

  // Add trips for Raja Ampat
  await prisma.trip.createMany({
    data: [
      {
        name: 'Raja Ampat Tour 4H 3M (Pianemo)',
        description: 'Tour Pianemo, Telaga Bintang, dan snorkeling di spot terbaik Raja Ampat',
        duration: '4H 3M',
        price: 2800000,
        min_participants: 2,
        image_url: '/images/ampat-carou.png',
        image_description: null,
        destinationId: dest3.id
      }
    ]
  })

  console.log('Seeded destinations, packages, and trips:')
  console.log({ dest1, dest2, dest3 })
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
