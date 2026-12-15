CREATE TABLE `endorsement_reports` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`node` text NOT NULL,
	`visitor` text NOT NULL,
	`created` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `one_count_report` ON `endorsement_reports` (`node`,`visitor`);--> statement-breakpoint
CREATE INDEX `recent_count_reports` ON `endorsement_reports` (`created`);