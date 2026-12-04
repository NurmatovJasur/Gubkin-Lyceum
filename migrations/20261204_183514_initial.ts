import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`news\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text DEFAULT 'Другое' NOT NULL,
  	\`date\` text NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`published\` integer DEFAULT true,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`news_image_idx\` ON \`news\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`news_slug_idx\` ON \`news\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`news_updated_at_idx\` ON \`news\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`news_created_at_idx\` ON \`news\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`news_locales\` (
  	\`title\` text NOT NULL,
  	\`excerpt\` text NOT NULL,
  	\`body\` text,
  	\`place\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`news_locales_locale_parent_id_unique\` ON \`news_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`news_locales_parent_id_idx\` ON \`news_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`events_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`events_text_order_idx\` ON \`events_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`events_text_parent_id_idx\` ON \`events_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`events_text_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events_text\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`events_text_locales_locale_parent_id_unique\` ON \`events_text_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_text_locales_parent_id_idx\` ON \`events_text_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`events\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`date\` text NOT NULL,
  	\`time\` text,
  	\`image_id\` integer,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`events_image_idx\` ON \`events\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`events_slug_idx\` ON \`events\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`events_updated_at_idx\` ON \`events\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`events_created_at_idx\` ON \`events\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`events_locales\` (
  	\`title\` text NOT NULL,
  	\`place\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`events_locales_locale_parent_id_unique\` ON \`events_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`events_locales_parent_id_idx\` ON \`events_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_study\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`directions_study_order_idx\` ON \`directions_study\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`directions_study_parent_id_idx\` ON \`directions_study\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_study_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions_study\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`directions_study_locales_locale_parent_id_unique\` ON \`directions_study_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`directions_study_locales_parent_id_idx\` ON \`directions_study_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_subjects\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`directions_subjects_order_idx\` ON \`directions_subjects\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`directions_subjects_parent_id_idx\` ON \`directions_subjects\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_subjects_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions_subjects\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`directions_subjects_locales_locale_parent_id_unique\` ON \`directions_subjects_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`directions_subjects_locales_parent_id_idx\` ON \`directions_subjects_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_skills\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`directions_skills_order_idx\` ON \`directions_skills\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`directions_skills_parent_id_idx\` ON \`directions_skills\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_skills_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions_skills\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`directions_skills_locales_locale_parent_id_unique\` ON \`directions_skills_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`directions_skills_locales_parent_id_idx\` ON \`directions_skills_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_activities\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`directions_activities_order_idx\` ON \`directions_activities\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`directions_activities_parent_id_idx\` ON \`directions_activities\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_activities_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions_activities\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`directions_activities_locales_locale_parent_id_unique\` ON \`directions_activities_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`directions_activities_locales_parent_id_idx\` ON \`directions_activities_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_next\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`directions_next_order_idx\` ON \`directions_next\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`directions_next_parent_id_idx\` ON \`directions_next\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions_next_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions_next\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`directions_next_locales_locale_parent_id_unique\` ON \`directions_next_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`directions_next_locales_parent_id_idx\` ON \`directions_next_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`directions\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`image_id\` integer,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`directions__order_idx\` ON \`directions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`directions_image_idx\` ON \`directions\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`directions_slug_idx\` ON \`directions\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`directions_updated_at_idx\` ON \`directions\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`directions_created_at_idx\` ON \`directions\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`directions_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text NOT NULL,
  	\`intro\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`directions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`directions_locales_locale_parent_id_unique\` ON \`directions_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`directions_locales_parent_id_idx\` ON \`directions_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`faq\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`faq__order_idx\` ON \`faq\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`faq_updated_at_idx\` ON \`faq\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`faq_created_at_idx\` ON \`faq\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`faq_locales\` (
  	\`question\` text NOT NULL,
  	\`answer\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`faq\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`faq_locales_locale_parent_id_unique\` ON \`faq_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`faq_locales_parent_id_idx\` ON \`faq_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`teachers\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`rank\` text DEFAULT 'leading' NOT NULL,
  	\`photo_id\` integer,
  	\`photo_kind\` text DEFAULT 'portrait' NOT NULL,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`teachers__order_idx\` ON \`teachers\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`teachers_photo_idx\` ON \`teachers\` (\`photo_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`teachers_slug_idx\` ON \`teachers\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`teachers_updated_at_idx\` ON \`teachers\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`teachers_created_at_idx\` ON \`teachers\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`teachers_locales\` (
  	\`name\` text NOT NULL,
  	\`subject\` text NOT NULL,
  	\`role\` text NOT NULL,
  	\`bio\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`teachers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`teachers_locales_locale_parent_id_unique\` ON \`teachers_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`teachers_locales_parent_id_idx\` ON \`teachers_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`staff_scope\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`staff\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`staff_scope_order_idx\` ON \`staff_scope\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`staff_scope_parent_id_idx\` ON \`staff_scope\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`staff_scope_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`staff_scope\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`staff_scope_locales_locale_parent_id_unique\` ON \`staff_scope_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`staff_scope_locales_parent_id_idx\` ON \`staff_scope_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`staff\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`level\` text DEFAULT 'services' NOT NULL,
  	\`cabinet\` text,
  	\`photo_id\` integer,
  	\`photo_kind\` text DEFAULT 'portrait' NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`staff__order_idx\` ON \`staff\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`staff_photo_idx\` ON \`staff\` (\`photo_id\`);`)
  await db.run(sql`CREATE INDEX \`staff_updated_at_idx\` ON \`staff\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`staff_created_at_idx\` ON \`staff\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`staff_locales\` (
  	\`surname\` text NOT NULL,
  	\`given_names\` text NOT NULL,
  	\`position\` text NOT NULL,
  	\`degree\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`staff\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`staff_locales_locale_parent_id_unique\` ON \`staff_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`staff_locales_parent_id_idx\` ON \`staff_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`partners\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`logo_id\` integer,
  	\`on_dark\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`partners__order_idx\` ON \`partners\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`partners_logo_idx\` ON \`partners\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`partners_updated_at_idx\` ON \`partners\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`partners_created_at_idx\` ON \`partners\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`partners_locales\` (
  	\`name\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`partners\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`partners_locales_locale_parent_id_unique\` ON \`partners_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`partners_locales_parent_id_idx\` ON \`partners_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`clubs_text\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`clubs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`clubs_text_order_idx\` ON \`clubs_text\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`clubs_text_parent_id_idx\` ON \`clubs_text\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`clubs_text_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`clubs_text\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`clubs_text_locales_locale_parent_id_unique\` ON \`clubs_text_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`clubs_text_locales_parent_id_idx\` ON \`clubs_text_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`clubs_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`photo_id\` integer NOT NULL,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`clubs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`clubs_photos_order_idx\` ON \`clubs_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`clubs_photos_parent_id_idx\` ON \`clubs_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`clubs_photos_photo_idx\` ON \`clubs_photos\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`clubs\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`cover_id\` integer,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`cover_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`clubs__order_idx\` ON \`clubs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`clubs_cover_idx\` ON \`clubs\` (\`cover_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`clubs_slug_idx\` ON \`clubs\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`clubs_updated_at_idx\` ON \`clubs\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`clubs_created_at_idx\` ON \`clubs\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`clubs_locales\` (
  	\`title\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`clubs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`clubs_locales_locale_parent_id_unique\` ON \`clubs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`clubs_locales_parent_id_idx\` ON \`clubs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`facilities_photos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`photo_id\` integer NOT NULL,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`facilities\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`facilities_photos_order_idx\` ON \`facilities_photos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`facilities_photos_parent_id_idx\` ON \`facilities_photos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`facilities_photos_photo_idx\` ON \`facilities_photos\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`facilities\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`icon\` text DEFAULT 'classroom' NOT NULL,
  	\`tile\` text DEFAULT 'small' NOT NULL,
  	\`count\` text,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`facilities__order_idx\` ON \`facilities\` (\`_order\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`facilities_slug_idx\` ON \`facilities\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`facilities_updated_at_idx\` ON \`facilities\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`facilities_created_at_idx\` ON \`facilities\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`facilities_locales\` (
  	\`title\` text NOT NULL,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`facilities\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`facilities_locales_locale_parent_id_unique\` ON \`facilities_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`facilities_locales_parent_id_idx\` ON \`facilities_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_images\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumbnail_url\` text,
  	\`sizes_thumbnail_width\` numeric,
  	\`sizes_thumbnail_height\` numeric,
  	\`sizes_thumbnail_mime_type\` text,
  	\`sizes_thumbnail_filesize\` numeric,
  	\`sizes_thumbnail_filename\` text
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_images_key_idx\` ON \`site_images\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`site_images_updated_at_idx\` ON \`site_images\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`site_images_created_at_idx\` ON \`site_images\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`site_images_filename_idx\` ON \`site_images\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`site_images_sizes_thumbnail_sizes_thumbnail_filename_idx\` ON \`site_images\` (\`sizes_thumbnail_filename\`);`)
  await db.run(sql`CREATE TABLE \`site_images_locales\` (
  	\`label\` text NOT NULL,
  	\`alt\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_images\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_images_locales_locale_parent_id_unique\` ON \`site_images_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_images_locales_parent_id_idx\` ON \`site_images_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumbnail_url\` text,
  	\`sizes_thumbnail_width\` numeric,
  	\`sizes_thumbnail_height\` numeric,
  	\`sizes_thumbnail_mime_type\` text,
  	\`sizes_thumbnail_filesize\` numeric,
  	\`sizes_thumbnail_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_thumbnail_sizes_thumbnail_filename_idx\` ON \`media\` (\`sizes_thumbnail_filename\`);`)
  await db.run(sql`CREATE TABLE \`media_locales\` (
  	\`alt\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`media_locales_locale_parent_id_unique\` ON \`media_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`media_locales_parent_id_idx\` ON \`media_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`role\` text DEFAULT 'editor' NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`news_id\` integer,
  	\`events_id\` integer,
  	\`directions_id\` integer,
  	\`faq_id\` integer,
  	\`teachers_id\` integer,
  	\`staff_id\` integer,
  	\`partners_id\` integer,
  	\`clubs_id\` integer,
  	\`facilities_id\` integer,
  	\`site_images_id\` integer,
  	\`media_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`news_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`events_id\`) REFERENCES \`events\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`directions_id\`) REFERENCES \`directions\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faq_id\`) REFERENCES \`faq\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`teachers_id\`) REFERENCES \`teachers\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`staff_id\`) REFERENCES \`staff\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`partners_id\`) REFERENCES \`partners\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`clubs_id\`) REFERENCES \`clubs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`facilities_id\`) REFERENCES \`facilities\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`site_images_id\`) REFERENCES \`site_images\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_news_id_idx\` ON \`payload_locked_documents_rels\` (\`news_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_events_id_idx\` ON \`payload_locked_documents_rels\` (\`events_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_directions_id_idx\` ON \`payload_locked_documents_rels\` (\`directions_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_faq_id_idx\` ON \`payload_locked_documents_rels\` (\`faq_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_teachers_id_idx\` ON \`payload_locked_documents_rels\` (\`teachers_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_staff_id_idx\` ON \`payload_locked_documents_rels\` (\`staff_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_partners_id_idx\` ON \`payload_locked_documents_rels\` (\`partners_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_clubs_id_idx\` ON \`payload_locked_documents_rels\` (\`clubs_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_facilities_id_idx\` ON \`payload_locked_documents_rels\` (\`facilities_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_site_images_id_idx\` ON \`payload_locked_documents_rels\` (\`site_images_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`home_page_why_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_why_paragraphs_order_idx\` ON \`home_page_why_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_why_paragraphs_parent_id_idx\` ON \`home_page_why_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_why_paragraphs_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_why_paragraphs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_why_paragraphs_locales_locale_parent_id_unique\` ON \`home_page_why_paragraphs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_why_paragraphs_locales_parent_id_idx\` ON \`home_page_why_paragraphs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_why_closing\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_why_closing_order_idx\` ON \`home_page_why_closing\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_why_closing_parent_id_idx\` ON \`home_page_why_closing\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_why_closing_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_why_closing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_why_closing_locales_locale_parent_id_unique\` ON \`home_page_why_closing_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_why_closing_locales_parent_id_idx\` ON \`home_page_why_closing_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_manifesto_lines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_manifesto_lines_order_idx\` ON \`home_page_manifesto_lines\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_manifesto_lines_parent_id_idx\` ON \`home_page_manifesto_lines\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_manifesto_lines_locales\` (
  	\`text\` text,
  	\`accent\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_manifesto_lines\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_manifesto_lines_locales_locale_parent_id_unique\` ON \`home_page_manifesto_lines_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_manifesto_lines_locales_parent_id_idx\` ON \`home_page_manifesto_lines_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_teachers_intro_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_teachers_intro_heading_order_idx\` ON \`home_page_teachers_intro_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_teachers_intro_heading_parent_id_idx\` ON \`home_page_teachers_intro_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_teachers_intro_heading_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_teachers_intro_heading\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_teachers_intro_heading_locales_locale_parent_id_un\` ON \`home_page_teachers_intro_heading_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_teachers_intro_heading_locales_parent_id_idx\` ON \`home_page_teachers_intro_heading_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_advantages\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`number\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_advantages_order_idx\` ON \`home_page_advantages\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_advantages_parent_id_idx\` ON \`home_page_advantages\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_advantages_locales\` (
  	\`title\` text NOT NULL,
  	\`lead\` text NOT NULL,
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_advantages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_advantages_locales_locale_parent_id_unique\` ON \`home_page_advantages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_advantages_locales_parent_id_idx\` ON \`home_page_advantages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_life_frames\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`overlay\` numeric DEFAULT 0.5,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_life_frames_order_idx\` ON \`home_page_life_frames\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_life_frames_parent_id_idx\` ON \`home_page_life_frames\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_life_frames_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_life_frames\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_life_frames_locales_locale_parent_id_unique\` ON \`home_page_life_frames_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_life_frames_locales_parent_id_idx\` ON \`home_page_life_frames_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_campus_windows\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`href\` text,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_campus_windows_order_idx\` ON \`home_page_campus_windows\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_campus_windows_parent_id_idx\` ON \`home_page_campus_windows\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_campus_windows_image_idx\` ON \`home_page_campus_windows\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_campus_windows_locales\` (
  	\`title\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_campus_windows\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_campus_windows_locales_locale_parent_id_unique\` ON \`home_page_campus_windows_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_campus_windows_locales_parent_id_idx\` ON \`home_page_campus_windows_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`home_page_locales\` (
  	\`about_short\` text NOT NULL,
  	\`why_heading\` text NOT NULL,
  	\`manifesto_label\` text,
  	\`manifesto_place\` text,
  	\`manifesto_source\` text,
  	\`programs_intro_heading\` text NOT NULL,
  	\`programs_intro_heading_accent\` text NOT NULL,
  	\`teachers_intro_text\` text,
  	\`partners_intro_heading\` text,
  	\`partners_intro_heading_accent\` text,
  	\`socials_intro_heading_line1\` text,
  	\`socials_intro_heading_line2\` text,
  	\`socials_intro_heading_accent\` text,
  	\`socials_intro_text\` text,
  	\`director_word_title\` text,
  	\`director_word_quote\` text,
  	\`campus_intro_lead\` text,
  	\`campus_intro_accent\` text,
  	\`campus_intro_text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_locales_locale_parent_id_unique\` ON \`home_page_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_locales_parent_id_idx\` ON \`home_page_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_heading_order_idx\` ON \`about_page_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_heading_parent_id_idx\` ON \`about_page_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_heading_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_heading\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_heading_locales_locale_parent_id_unique\` ON \`about_page_heading_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_heading_locales_parent_id_idx\` ON \`about_page_heading_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_paragraphs_order_idx\` ON \`about_page_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_paragraphs_parent_id_idx\` ON \`about_page_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_paragraphs_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_paragraphs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_paragraphs_locales_locale_parent_id_unique\` ON \`about_page_paragraphs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_paragraphs_locales_parent_id_idx\` ON \`about_page_paragraphs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`stats_students\` text,
  	\`stats_students_approx\` integer DEFAULT true,
  	\`stats_group_size\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`about_page_locales\` (
  	\`flight_gallery_intro_heading\` text,
  	\`flight_gallery_intro_text\` text,
  	\`stats_students_label\` text,
  	\`stats_directions_label\` text,
  	\`stats_teachers_label\` text,
  	\`stats_group_size_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_locales_locale_parent_id_unique\` ON \`about_page_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_locales_parent_id_idx\` ON \`about_page_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`admission_page_intro_heading\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`admission_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`admission_page_intro_heading_order_idx\` ON \`admission_page_intro_heading\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`admission_page_intro_heading_parent_id_idx\` ON \`admission_page_intro_heading\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`admission_page_intro_heading_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`admission_page_intro_heading\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`admission_page_intro_heading_locales_locale_parent_id_unique\` ON \`admission_page_intro_heading_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`admission_page_intro_heading_locales_parent_id_idx\` ON \`admission_page_intro_heading_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`admission_page_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`number\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`admission_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`admission_page_steps_order_idx\` ON \`admission_page_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`admission_page_steps_parent_id_idx\` ON \`admission_page_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`admission_page_steps_locales\` (
  	\`title\` text NOT NULL,
  	\`lead\` text NOT NULL,
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`admission_page_steps\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`admission_page_steps_locales_locale_parent_id_unique\` ON \`admission_page_steps_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`admission_page_steps_locales_parent_id_idx\` ON \`admission_page_steps_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`admission_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`admission_page_locales\` (
  	\`intro_text\` text,
  	\`directions_page_intro_lead\` text,
  	\`directions_page_intro_text\` text,
  	\`phone_note\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`admission_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`admission_page_locales_locale_parent_id_unique\` ON \`admission_page_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`admission_page_locales_parent_id_idx\` ON \`admission_page_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_sport_facts_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`count\` text,
  	\`icon\` text DEFAULT 'gym',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`campus_pages_sport_facts_items_order_idx\` ON \`campus_pages_sport_facts_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_sport_facts_items_parent_id_idx\` ON \`campus_pages_sport_facts_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_sport_facts_items_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages_sport_facts_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`campus_pages_sport_facts_items_locales_locale_parent_id_uniq\` ON \`campus_pages_sport_facts_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_sport_facts_items_locales_parent_id_idx\` ON \`campus_pages_sport_facts_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_sport_benefits\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'heart',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`campus_pages_sport_benefits_order_idx\` ON \`campus_pages_sport_benefits\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_sport_benefits_parent_id_idx\` ON \`campus_pages_sport_benefits\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_sport_benefits_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages_sport_benefits\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`campus_pages_sport_benefits_locales_locale_parent_id_unique\` ON \`campus_pages_sport_benefits_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_sport_benefits_locales_parent_id_idx\` ON \`campus_pages_sport_benefits_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_grounds_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`campus_pages_grounds_paragraphs_order_idx\` ON \`campus_pages_grounds_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_grounds_paragraphs_parent_id_idx\` ON \`campus_pages_grounds_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_grounds_paragraphs_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages_grounds_paragraphs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`campus_pages_grounds_paragraphs_locales_locale_parent_id_uni\` ON \`campus_pages_grounds_paragraphs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_grounds_paragraphs_locales_parent_id_idx\` ON \`campus_pages_grounds_paragraphs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_grounds_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`count\` text,
  	\`icon\` text DEFAULT 'tree',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`campus_pages_grounds_stats_order_idx\` ON \`campus_pages_grounds_stats\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_grounds_stats_parent_id_idx\` ON \`campus_pages_grounds_stats\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages_grounds_stats_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages_grounds_stats\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`campus_pages_grounds_stats_locales_locale_parent_id_unique\` ON \`campus_pages_grounds_stats_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_grounds_stats_locales_parent_id_idx\` ON \`campus_pages_grounds_stats_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`campus_pages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`campus_pages_locales\` (
  	\`sport_title\` text NOT NULL,
  	\`sport_menu_label\` text,
  	\`sport_lead\` text,
  	\`sport_text\` text,
  	\`sport_benefits_title\` text,
  	\`sport_partners_title\` text,
  	\`sport_partners_text\` text,
  	\`sport_join_title\` text,
  	\`sport_join_text\` text,
  	\`grounds_title\` text,
  	\`facilities_group_title\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`campus_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`campus_pages_locales_locale_parent_id_unique\` ON \`campus_pages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`campus_pages_locales_parent_id_idx\` ON \`campus_pages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_contacts_address_lines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_contacts_address_lines_order_idx\` ON \`site_settings_contacts_address_lines\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_contacts_address_lines_parent_id_idx\` ON \`site_settings_contacts_address_lines\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_contacts_address_lines_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_contacts_address_lines\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_contacts_address_lines_locales_locale_parent_i\` ON \`site_settings_contacts_address_lines_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_contacts_address_lines_locales_parent_id_idx\` ON \`site_settings_contacts_address_lines_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contacts_phone\` text NOT NULL,
  	\`contacts_email\` text,
  	\`contacts_map_query\` text,
  	\`socials_telegram_label\` text,
  	\`socials_telegram_href\` text,
  	\`socials_instagram_label\` text,
  	\`socials_instagram_href\` text,
  	\`seeded\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`site_settings_locales\` (
  	\`contacts_address_full\` text NOT NULL,
  	\`contacts_city\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_locales_locale_parent_id_unique\` ON \`site_settings_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_locales_parent_id_idx\` ON \`site_settings_locales\` (\`_parent_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`news\`;`)
  await db.run(sql`DROP TABLE \`news_locales\`;`)
  await db.run(sql`DROP TABLE \`events_text\`;`)
  await db.run(sql`DROP TABLE \`events_text_locales\`;`)
  await db.run(sql`DROP TABLE \`events\`;`)
  await db.run(sql`DROP TABLE \`events_locales\`;`)
  await db.run(sql`DROP TABLE \`directions_study\`;`)
  await db.run(sql`DROP TABLE \`directions_study_locales\`;`)
  await db.run(sql`DROP TABLE \`directions_subjects\`;`)
  await db.run(sql`DROP TABLE \`directions_subjects_locales\`;`)
  await db.run(sql`DROP TABLE \`directions_skills\`;`)
  await db.run(sql`DROP TABLE \`directions_skills_locales\`;`)
  await db.run(sql`DROP TABLE \`directions_activities\`;`)
  await db.run(sql`DROP TABLE \`directions_activities_locales\`;`)
  await db.run(sql`DROP TABLE \`directions_next\`;`)
  await db.run(sql`DROP TABLE \`directions_next_locales\`;`)
  await db.run(sql`DROP TABLE \`directions\`;`)
  await db.run(sql`DROP TABLE \`directions_locales\`;`)
  await db.run(sql`DROP TABLE \`faq\`;`)
  await db.run(sql`DROP TABLE \`faq_locales\`;`)
  await db.run(sql`DROP TABLE \`teachers\`;`)
  await db.run(sql`DROP TABLE \`teachers_locales\`;`)
  await db.run(sql`DROP TABLE \`staff_scope\`;`)
  await db.run(sql`DROP TABLE \`staff_scope_locales\`;`)
  await db.run(sql`DROP TABLE \`staff\`;`)
  await db.run(sql`DROP TABLE \`staff_locales\`;`)
  await db.run(sql`DROP TABLE \`partners\`;`)
  await db.run(sql`DROP TABLE \`partners_locales\`;`)
  await db.run(sql`DROP TABLE \`clubs_text\`;`)
  await db.run(sql`DROP TABLE \`clubs_text_locales\`;`)
  await db.run(sql`DROP TABLE \`clubs_photos\`;`)
  await db.run(sql`DROP TABLE \`clubs\`;`)
  await db.run(sql`DROP TABLE \`clubs_locales\`;`)
  await db.run(sql`DROP TABLE \`facilities_photos\`;`)
  await db.run(sql`DROP TABLE \`facilities\`;`)
  await db.run(sql`DROP TABLE \`facilities_locales\`;`)
  await db.run(sql`DROP TABLE \`site_images\`;`)
  await db.run(sql`DROP TABLE \`site_images_locales\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`media_locales\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`home_page_why_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`home_page_why_paragraphs_locales\`;`)
  await db.run(sql`DROP TABLE \`home_page_why_closing\`;`)
  await db.run(sql`DROP TABLE \`home_page_why_closing_locales\`;`)
  await db.run(sql`DROP TABLE \`home_page_manifesto_lines\`;`)
  await db.run(sql`DROP TABLE \`home_page_manifesto_lines_locales\`;`)
  await db.run(sql`DROP TABLE \`home_page_teachers_intro_heading\`;`)
  await db.run(sql`DROP TABLE \`home_page_teachers_intro_heading_locales\`;`)
  await db.run(sql`DROP TABLE \`home_page_advantages\`;`)
  await db.run(sql`DROP TABLE \`home_page_advantages_locales\`;`)
  await db.run(sql`DROP TABLE \`home_page_life_frames\`;`)
  await db.run(sql`DROP TABLE \`home_page_life_frames_locales\`;`)
  await db.run(sql`DROP TABLE \`home_page_campus_windows\`;`)
  await db.run(sql`DROP TABLE \`home_page_campus_windows_locales\`;`)
  await db.run(sql`DROP TABLE \`home_page\`;`)
  await db.run(sql`DROP TABLE \`home_page_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_heading\`;`)
  await db.run(sql`DROP TABLE \`about_page_heading_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`about_page_paragraphs_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page\`;`)
  await db.run(sql`DROP TABLE \`about_page_locales\`;`)
  await db.run(sql`DROP TABLE \`admission_page_intro_heading\`;`)
  await db.run(sql`DROP TABLE \`admission_page_intro_heading_locales\`;`)
  await db.run(sql`DROP TABLE \`admission_page_steps\`;`)
  await db.run(sql`DROP TABLE \`admission_page_steps_locales\`;`)
  await db.run(sql`DROP TABLE \`admission_page\`;`)
  await db.run(sql`DROP TABLE \`admission_page_locales\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_sport_facts_items\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_sport_facts_items_locales\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_sport_benefits\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_sport_benefits_locales\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_grounds_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_grounds_paragraphs_locales\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_grounds_stats\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_grounds_stats_locales\`;`)
  await db.run(sql`DROP TABLE \`campus_pages\`;`)
  await db.run(sql`DROP TABLE \`campus_pages_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_contacts_address_lines\`;`)
  await db.run(sql`DROP TABLE \`site_settings_contacts_address_lines_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings_locales\`;`)
}
