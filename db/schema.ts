import { sql } from "drizzle-orm";
import { check, index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const feedback = sqliteTable(
  "node_feedback",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    node: text("node").notNull(),
    visitor: text("visitor").notNull(),
    kind: text("kind", { enum: ["endorsement", "comment"] }).notNull(),
    name: text("name"),
    body: text("body"),
    status: text("status", { enum: ["pending", "approved", "hidden"] }).notNull(),
    created: integer("created").notNull(),
  },
  (table) => [
    check(
      "feedback_type",
      sql`(${table.kind} = 'endorsement' AND ${table.body} IS NULL AND ${table.name} IS NULL)
    OR (${table.kind} = 'comment' AND ${table.body} IS NOT NULL AND length(${table.body}) BETWEEN 1 AND 360)`,
    ),
    check("feedback_status", sql`${table.status} IN ('pending','approved','hidden')`),
    uniqueIndex("one_endorsement")
      .on(table.node, table.visitor)
      .where(sql`${table.kind} = 'endorsement'`),
    index("by_topic").on(table.node, table.status, table.kind, table.id),
    index("by_visitor").on(table.visitor, table.created),
    index("recent_feedback").on(table.created),
  ],
);

export const reports = sqliteTable(
  "feedback_reports",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    feedbackId: integer("feedback_id")
      .notNull()
      .references(() => feedback.id, { onDelete: "cascade" }),
    visitor: text("visitor").notNull(),
    created: integer("created").notNull(),
  },
  (table) => [
    uniqueIndex("one_report").on(table.feedbackId, table.visitor),
    index("recent_reports").on(table.created),
  ],
);

// Visitors can report the aggregate count without learning who endorsed a node.
export const countReports = sqliteTable(
  "endorsement_reports",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    node: text("node").notNull(),
    visitor: text("visitor").notNull(),
    created: integer("created").notNull(),
  },
  (table) => [
    uniqueIndex("one_count_report").on(table.node, table.visitor),
    index("recent_count_reports").on(table.created),
  ],
);
