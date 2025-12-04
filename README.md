# We Go Trip — Frontend demo (Hero section)

Demo project: React + Vite hero section for "We Go Trip" (open trip booking). This repo includes a responsive hero with a carousel and dynamic background powered by ImageKit image URLs.

## What is included

- Vite + React scaffold
- `src/components/Hero.jsx` — hero with carousel and dynamic background
- `src/styles.css` — styles

## Setup

1. Install dependencies

```bash
# on Windows (cmd.exe)
cd "c:\Users\Sopian\Documents\Project for web"
npm install
npm run dev
```

2. Configure ImageKit URL endpoint

Create a `.env` file in project root with:

```
VITE_IMAGEKIT_URL="https://ik.imagekit.io/your_imagekit_id"
```

Replace `https://ik.imagekit.io/your_imagekit_id` with your ImageKit URL endpoint. Upload images to ImageKit and note their path (e.g., `/wegotrip/hero-1.jpg`). Update `src/components/Hero.jsx` imagePaths array with the correct paths or update via code to fetch from your backend.

3. Open the dev server (printed by `npm run dev`) and you should see the hero section.

## Notes on PostgreSQL backend

This repo is frontend-only. For the booking system you can build a backend (Node.js/Express, or NestJS, etc.) that connects to PostgreSQL. Typical flow:

- Users, trips, bookings tables in PostgreSQL
- REST API to list trips, create bookings
- Upload trip images to ImageKit (via ImageKit SDK or server-side upload) and store the ImageKit file path or URL in the DB

If you want, saya bisa bantu scaffold backend (Express + TypeORM or Prisma + PostgreSQL) dan endpoint untuk listing trips.

## Next steps I can do for you

- Scaffold backend with PostgreSQL + Prisma and sample trip endpoints
- Add upload flow to upload images to ImageKit from backend
- Implement trip listing page and booking flow in React

Sampaikan langkah mana yang ingin dikerjakan selanjutnya.
