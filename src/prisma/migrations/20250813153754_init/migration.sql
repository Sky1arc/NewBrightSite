/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `Deck` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."Card" ADD COLUMN     "gameType" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Deck_name_key" ON "public"."Deck"("name");
