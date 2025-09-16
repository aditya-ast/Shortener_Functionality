import { pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { userTable } from './user.model.js';

export const urlTable = pgTable("url", {
    id: uuid().primaryKey().defaultRandom(),
    shortCode: varchar('code', {length:155}).notNull(),
    targetURL: text('target_url').notNull(),
    userId: uuid('user_id').references(() => userTable.id).notNull(),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').$onUpdate( () => new Date()),
})