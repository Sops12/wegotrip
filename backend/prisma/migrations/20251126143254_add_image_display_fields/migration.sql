-- DropForeignKey
ALTER TABLE "DestinationImage" DROP CONSTRAINT "DestinationImage_destinationId_fkey";

-- AlterTable
ALTER TABLE "DestinationImage" ADD COLUMN     "description_display" TEXT,
ADD COLUMN     "title_display" TEXT;

-- AddForeignKey
ALTER TABLE "DestinationImage" ADD CONSTRAINT "DestinationImage_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "Destination"("id") ON DELETE CASCADE ON UPDATE CASCADE;
