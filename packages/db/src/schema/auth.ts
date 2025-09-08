import { index, pgTable, uniqueIndex } from "drizzle-orm/pg-core";

export const users = pgTable(
  "user",
  (t) => ({
    id: t.uuid("id").notNull().primaryKey().defaultRandom(),
    createdAt: t
      .timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: t
      .timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    name: t.text("name"),
    email: t.text("email").notNull().unique(),
    emailVerified: t.boolean("email_verified").notNull().default(false),
    image: t.text("image"),
    role: t
      .text("role", { enum: ["user", "admin"] })
      .notNull()
      .default("user"),
    banned: t.boolean("banned"),
    banReason: t.text("ban_reason"),
    banExpires: t.timestamp("ban_expires", { withTimezone: true }),
  }),
  (table) => [index().on(table.email)],
);

export type User = typeof users.$inferSelect;
export type UserRole = User["role"];

export const accounts = pgTable(
  "account",
  (t) => ({
    id: t.uuid("id").notNull().primaryKey().defaultRandom(),
    userId: t
      .uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: t
      .timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: t
      .timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    providerId: t.varchar("provider_id", { length: 255 }).notNull(),
    accountId: t.varchar("account_id", { length: 255 }).notNull(),
    refreshToken: t.varchar("refresh_token", { length: 255 }),
    accessToken: t.text("access_token"),
    accessTokenExpiresAt: t.timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: t.timestamp("refresh_token_expires_at"),
    scope: t.varchar("scope", { length: 255 }),
    idToken: t.text("id_token"),
    password: t.text("password"),
  }),
  (table) => [
    uniqueIndex().on(table.providerId, table.accountId),
    index().on(table.userId),
  ],
);

export type Account = typeof accounts.$inferSelect;

export const sessions = pgTable(
  "session",
  (t) => ({
    id: t.uuid("id").notNull().primaryKey().defaultRandom(),
    createdAt: t
      .timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: t
      .timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    token: t.varchar("token", { length: 255 }).notNull(),
    userId: t
      .uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: t.timestamp("expires_at", { withTimezone: true }).notNull(),
    ipAddress: t.text("ip_address"),
    userAgent: t.text("user_agent"),
    impersonatedBy: t.text("impersonated_by"),
  }),
  (table) => [index().on(table.userId, table.token)],
);

export type Session = typeof sessions.$inferSelect;

export const verifications = pgTable(
  "verification",
  (t) => ({
    id: t.uuid("id").notNull().primaryKey().defaultRandom(),
    createdAt: t
      .timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: t
      .timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    identifier: t.text("identifier").notNull(),
    value: t.text("value").notNull(),
    expiresAt: t.timestamp("expires_at", { mode: "date" }).notNull(),
  }),
  (table) => [index().on(table.identifier)],
);

export type Verification = typeof verifications.$inferSelect;
