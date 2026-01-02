-- CreateTable
CREATE TABLE `FinancialHealthScore` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `score` INTEGER NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `savingsScore` INTEGER NOT NULL,
    `expensesScore` INTEGER NOT NULL,
    `budgetsScore` INTEGER NOT NULL,
    `investmentsScore` INTEGER NOT NULL,
    `debtScore` INTEGER NOT NULL,
    `summary` TEXT NOT NULL,
    `strengths` JSON NOT NULL,
    `weaknesses` JSON NOT NULL,
    `recommendations` JSON NOT NULL,
    `aiResponse` JSON NOT NULL,
    `generatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expiresAt` DATETIME(3) NOT NULL,
    `modelUsed` VARCHAR(191) NOT NULL DEFAULT 'gemini-2.5-flash',

    INDEX `FinancialHealthScore_userId_idx`(`userId`),
    UNIQUE INDEX `FinancialHealthScore_userId_key`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `FinancialHealthScore` ADD CONSTRAINT `FinancialHealthScore_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
