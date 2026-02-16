-- DropForeignKey
ALTER TABLE `Budget` DROP FOREIGN KEY `Budget_userId_fkey`;

-- DropForeignKey
ALTER TABLE `LockedExchangeRate` DROP FOREIGN KEY `LockedExchangeRate_userId_fkey`;

-- DropForeignKey
ALTER TABLE `MfaOtp` DROP FOREIGN KEY `MfaOtp_userId_fkey`;

-- DropForeignKey
ALTER TABLE `PlaidItem` DROP FOREIGN KEY `PlaidItem_userId_fkey`;

-- DropIndex
DROP INDEX `LockedExchangeRate_userId_fkey` ON `LockedExchangeRate`;

-- DropIndex
DROP INDEX `MfaOtp_userId_fkey` ON `MfaOtp`;

-- DropIndex
DROP INDEX `PlaidItem_userId_fkey` ON `PlaidItem`;

-- AddForeignKey
ALTER TABLE `MfaOtp` ADD CONSTRAINT `MfaOtp_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PlaidItem` ADD CONSTRAINT `PlaidItem_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Budget` ADD CONSTRAINT `Budget_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LockedExchangeRate` ADD CONSTRAINT `LockedExchangeRate_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StockInvestment` ADD CONSTRAINT `StockInvestment_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
