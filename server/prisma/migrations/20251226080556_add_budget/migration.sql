/*
  Warnings:

  - You are about to drop the `PlaidAccount` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PlaidTransaction` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `PlaidAccount` DROP FOREIGN KEY `PlaidAccount_plaidItemId_fkey`;

-- DropForeignKey
ALTER TABLE `PlaidTransaction` DROP FOREIGN KEY `PlaidTransaction_accountId_fkey`;

-- DropTable
DROP TABLE `PlaidAccount`;

-- DropTable
DROP TABLE `PlaidTransaction`;

-- CreateTable
CREATE TABLE `Budget` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `month` VARCHAR(191) NOT NULL,
    `limit` DOUBLE NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Budget_userId_category_month_key`(`userId`, `category`, `month`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Budget` ADD CONSTRAINT `Budget_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
