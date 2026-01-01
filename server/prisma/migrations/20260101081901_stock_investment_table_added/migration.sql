-- CreateTable
CREATE TABLE `StockInvestment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `symbol` VARCHAR(191) NOT NULL,
    `exchange` VARCHAR(191) NOT NULL,
    `currency` VARCHAR(191) NOT NULL,
    `quantity` DOUBLE NOT NULL,
    `buyPrice` DOUBLE NOT NULL,
    `buyDate` DATETIME(3) NOT NULL,
    `latestPrice` DOUBLE NULL,
    `lastFetchedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `StockInvestment_userId_idx`(`userId`),
    UNIQUE INDEX `StockInvestment_userId_symbol_exchange_key`(`userId`, `symbol`, `exchange`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
