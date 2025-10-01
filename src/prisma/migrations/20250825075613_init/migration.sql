/*
  Warnings:

  - You are about to drop the column `gameType` on the `Card` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Card" DROP COLUMN "gameType",
ADD COLUMN     "slug" TEXT,
ALTER COLUMN "difficulty" SET DEFAULT 'Easy',
ALTER COLUMN "difficulty" SET DATA TYPE TEXT;
