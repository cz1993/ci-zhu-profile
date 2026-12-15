CREATE TABLE `node_feedback` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`node` text NOT NULL,
	`visitor` text NOT NULL,
	`kind` text NOT NULL,
	`name` text,
	`body` text,
	`status` text NOT NULL,
	`created` integer NOT NULL,
	CONSTRAINT "feedback_type" CHECK(("node_feedback"."kind" = 'endorsement' AND "node_feedback"."body" IS NULL AND "node_feedback"."name" IS NULL)
    OR ("node_feedback"."kind" = 'comment' AND "node_feedback"."body" IS NOT NULL AND length("node_feedback"."body") BETWEEN 1 AND 360)),
	CONSTRAINT "feedback_status" CHECK("node_feedback"."status" IN ('pending','approved','hidden'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `one_endorsement` ON `node_feedback` (`node`,`visitor`) WHERE "node_feedback"."kind" = 'endorsement';--> statement-breakpoint
CREATE INDEX `by_topic` ON `node_feedback` (`node`,`status`,`kind`,`id`);--> statement-breakpoint
CREATE INDEX `by_visitor` ON `node_feedback` (`visitor`,`created`);--> statement-breakpoint
CREATE INDEX `recent_feedback` ON `node_feedback` (`created`);