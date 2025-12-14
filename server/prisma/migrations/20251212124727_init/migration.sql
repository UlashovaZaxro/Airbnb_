/*
  Warnings:

  - Changed the type of `type` on the `listing` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "listing" DROP COLUMN "type",
ADD COLUMN     "type" "Type" NOT NULL;

-- CreateIndex
CREATE INDEX "listing_type_idx" ON "listing"("type");
