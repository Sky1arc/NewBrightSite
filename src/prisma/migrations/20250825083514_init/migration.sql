/*
  Warnings:

  - You are about to drop the column `category` on the `Deck` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Deck" DROP COLUMN "category",
ADD COLUMN     "type" TEXT;
