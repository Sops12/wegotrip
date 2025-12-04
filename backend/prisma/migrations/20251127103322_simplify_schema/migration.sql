/*
  Warnings:

  - You are about to drop the column `hero_image_url` on the `Destination` table. All the data in the column will be lost.
  - You are about to drop the `DestinationImage` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "DestinationImage" DROP CONSTRAINT "DestinationImage_destinationId_fkey";

-- AlterTable
ALTER TABLE "Destination" DROP COLUMN "hero_image_url",
ADD COLUMN     "image_background" TEXT,
ADD COLUMN     "image_carousel" TEXT;

-- DropTable
DROP TABLE "DestinationImage";
