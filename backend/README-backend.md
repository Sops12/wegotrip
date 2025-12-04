# We Go Trip — Backend (Express + Prisma)

This is a minimal backend scaffold for the We Go Trip demo. It uses Express and Prisma (PostgreSQL).

What is included
- Express server with endpoint `GET /destinations` which returns destinations and their images.
- Prisma schema (`prisma/schema.prisma`) matching the ERD: `Destination` and `DestinationImage` models.
- Seed script (`prisma/seed.js`) to insert example records.
- `.env.example` for configuration.

Quick start (local Postgres)
1. Copy `.env.example` to `.env` and set `DATABASE_URL` to your Postgres connection string:

   Example:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/wegotrip_db?schema=public"
   PORT=4000
   IMAGEKIT_URL="https://ik.imagekit.io/your_imagekit_id"
   ```

2. Install dependencies (from `backend` folder):

   ```cmd
   cd "c:\Users\Sopian\Documents\Project for web\backend"
   npm install
   ```

3. Generate Prisma client and run migration (this will require a running Postgres DB):

   ```cmd
   npx prisma generate
   npx prisma migrate dev --name init
   ```

   - If you prefer not to run migrations, you can use `prisma db pull` against an existing schema.

4. Seed sample data:

   ```cmd
   npm run seed
   ```

5. Start the server:

   ```cmd
   npm run dev
   ```

6. Test API:
   - `GET http://localhost:4000/destinations`
   - `GET http://localhost:4000/health`

Notes
- The seed script uses `upsert` so it is safe to re-run.
- The `hero_image_url` and `image_url` fields store paths (e.g. `/wegotrip/hero-1.jpg`). Combine with `IMAGEKIT_URL` from env on the frontend.

If you want, saya bisa:
- Jalankan migration & seed sekarang jika Anda memberikan akses ke database (DATABASE_URL) atau menyiapkan temporary local Postgres (e.g., via Docker). 
- Tambahkan endpoint untuk upload image yang menghubungkan ke ImageKit (server-side upload) dan menyimpan path di DB.
