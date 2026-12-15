CREATE TABLE `feedback_reports` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`feedback_id` integer NOT NULL,
	`visitor` text NOT NULL,
	`created` integer NOT NULL,
	FOREIGN KEY (`feedback_id`) REFERENCES `node_feedback`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `one_report` ON `feedback_reports` (`feedback_id`,`visitor`);--> statement-breakpoint
CREATE INDEX `recent_reports` ON `feedback_reports` (`created`);