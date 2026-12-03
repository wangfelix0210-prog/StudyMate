import {sqliteTable,text} from 'drizzle-orm/sqlite-core';
export const requests=sqliteTable('matching_requests',{id:text('id').primaryKey(),name:text('name').notNull(),email:text('email').notNull(),course:text('course').notNull(),days:text('days').notNull(),time:text('time').notNull(),style:text('style').notNull(),location:text('location').notNull(),createdAt:text('created_at').notNull()});
