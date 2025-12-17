-- AlterTable
ALTER TABLE `customers` ADD COLUMN `reset_token` VARCHAR(255) NULL,
    ADD COLUMN `reset_token_expires_at` DATETIME(3) NULL;
