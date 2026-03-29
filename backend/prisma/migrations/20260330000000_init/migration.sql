CREATE TABLE `users` (
  `id` VARCHAR(191) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `password_hash` VARCHAR(191) NOT NULL,
  `display_name` VARCHAR(191) NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

  UNIQUE INDEX `users_email_key`(`email`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `job_records` (
  `id` VARCHAR(191) NOT NULL,
  `user_id` VARCHAR(191) NOT NULL,
  `company_name` VARCHAR(191) NOT NULL,
  `recruit_type` VARCHAR(191) NOT NULL,
  `position` VARCHAR(191) NOT NULL,
  `apply_date` VARCHAR(191) NOT NULL,
  `assessment_date` VARCHAR(191) NOT NULL DEFAULT '',
  `written_test_date` VARCHAR(191) NOT NULL DEFAULT '',
  `first_interview_date` VARCHAR(191) NOT NULL DEFAULT '',
  `second_interview_date` VARCHAR(191) NOT NULL DEFAULT '',
  `third_interview_date` VARCHAR(191) NOT NULL DEFAULT '',
  `hr_interview_date` VARCHAR(191) NOT NULL DEFAULT '',
  `result_date` VARCHAR(191) NOT NULL DEFAULT '',
  `status` VARCHAR(191) NOT NULL,
  `referral_name` VARCHAR(191) NOT NULL DEFAULT '',
  `apply_link` VARCHAR(191) NOT NULL DEFAULT '',
  `deadline_date` VARCHAR(191) NOT NULL DEFAULT '',
  `next_follow_up_date` VARCHAR(191) NOT NULL DEFAULT '',
  `notes` TEXT NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

  INDEX `job_records_user_id_updated_at_idx`(`user_id`, `updated_at`),
  INDEX `job_records_user_id_status_idx`(`user_id`, `status`),
  INDEX `job_records_user_id_recruit_type_idx`(`user_id`, `recruit_type`),
  INDEX `job_records_user_id_next_follow_up_date_idx`(`user_id`, `next_follow_up_date`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `reminder_reads` (
  `id` VARCHAR(191) NOT NULL,
  `user_id` VARCHAR(191) NOT NULL,
  `reminder_id` VARCHAR(191) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

  UNIQUE INDEX `reminder_reads_user_id_reminder_id_key`(`user_id`, `reminder_id`),
  INDEX `reminder_reads_user_id_idx`(`user_id`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `job_records`
  ADD CONSTRAINT `job_records_user_id_fkey`
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`)
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `reminder_reads`
  ADD CONSTRAINT `reminder_reads_user_id_fkey`
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`)
  ON DELETE CASCADE ON UPDATE CASCADE;
