CREATE TABLE `matching_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`course` text NOT NULL,
	`days` text NOT NULL,
	`time` text NOT NULL,
	`style` text NOT NULL,
	`location` text NOT NULL,
	`created_at` text NOT NULL
);
