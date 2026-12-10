import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const user = sqliteTable("user", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	authId: text().notNull(), // provided by google auth.
	name: text().notNull(),
	image: text(),
	email: text().notNull(),
	createdAt: int({ mode: "timestamp" }).notNull().default(new Date()),
});

export const userSession = sqliteTable("userSession", {
	id: text().references(() => user.id),
	createdAt: int({ mode: "timestamp" }).notNull().default(new Date()),
});

export const peopleRole = sqliteTable("user_role", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text().notNull(),
	isStaff: int({ mode: "boolean" }).default(false).notNull(),
});

export const people = sqliteTable("people", {
	id: text()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	name: text().notNull(),
	phoneNumber: int().notNull(),
	image: text(),
	role: text()
		.references(() => peopleRole.id)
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

export const event_user = sqliteTable("event_people", {
	eventId: text().references(() => events.id),
	userId: text().references(() => people.id),
	isContactPerson: int({ mode: "boolean" }).default(false).notNull(),
});
