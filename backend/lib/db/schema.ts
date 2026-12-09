import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const userRole = sqliteTable("user_role", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text().notNull(),
	isStaff: int({ mode: "boolean" }).default(false).notNull(),
});

export const users = sqliteTable("users", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text().notNull(),
	phoneNumber: int().notNull(),
	image: text(),
	role: text()
		.references(() => userRole.id)
		.notNull(),
});

export const eventType = sqliteTable("event_type", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text().notNull(),
});

export const serviceType = sqliteTable("service_type", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text().notNull(),
});

export const events = sqliteTable("events", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text().notNull(),
	location: text().notNull(),
	dateTime: int({ mode: "timestamp" }).notNull(),
	type: text().references(() => eventType.id),
	serviceType: text().references(() => serviceType.id),
});

export const event_user = sqliteTable("event_user", {
	eventId: text().references(() => events.id),
	userId: text().references(() => users.id),
	isContactPerson: int({ mode: "boolean" }).default(false).notNull(),
});
