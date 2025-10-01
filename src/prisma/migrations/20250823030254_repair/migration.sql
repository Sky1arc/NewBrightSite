/*
  Warnings:

  - Made the column `gameType` on table `Card` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."Card" ALTER COLUMN "gameType" SET NOT NULL;
