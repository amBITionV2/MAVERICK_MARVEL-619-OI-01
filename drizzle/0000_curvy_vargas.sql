CREATE TABLE `mandi_rates` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`mandi_id` integer,
	`shop_id` integer,
	`commodity` text NOT NULL,
	`commodity_kn` text,
	`price` real NOT NULL,
	`unit` text NOT NULL,
	`quality` text NOT NULL,
	`date` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`mandi_id`) REFERENCES `mandis`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`shop_id`) REFERENCES `mandi_shops`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `mandi_shops` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`mandi_id` integer,
	`shop_name` text NOT NULL,
	`shop_name_kn` text,
	`owner_name` text NOT NULL,
	`phone` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`mandi_id`) REFERENCES `mandis`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `mandis` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`name_kn` text,
	`location` text NOT NULL,
	`location_kn` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `marketplace_products` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`name_kn` text,
	`category` text NOT NULL,
	`description` text,
	`image_url` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `medicine_inventory` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`medicine_id` integer,
	`shop_name` text NOT NULL,
	`shop_name_kn` text,
	`location` text NOT NULL,
	`location_kn` text,
	`price` real NOT NULL,
	`stock_status` text NOT NULL,
	`phone` text,
	`rating` real,
	`created_at` text NOT NULL,
	FOREIGN KEY (`medicine_id`) REFERENCES `medicines`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `medicines` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`name_kn` text,
	`disease` text NOT NULL,
	`type` text NOT NULL,
	`description` text,
	`usage_instructions` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `product_listings` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`product_id` integer,
	`vendor_name` text NOT NULL,
	`vendor_name_kn` text,
	`location` text NOT NULL,
	`location_kn` text,
	`price` real NOT NULL,
	`unit` text NOT NULL,
	`stock_available` integer NOT NULL,
	`rating` real,
	`phone` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`product_id`) REFERENCES `marketplace_products`(`id`) ON UPDATE no action ON DELETE no action
);
