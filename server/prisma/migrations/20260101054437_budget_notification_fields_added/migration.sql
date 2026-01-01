/*
  Warnings:

  - You are about to drop the column `alertSent80` on the `Budget` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Budget` DROP COLUMN `alertSent80`,
    ADD COLUMN `notified100` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `notified80` BOOLEAN NOT NULL DEFAULT false;
