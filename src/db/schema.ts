import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core';

export const medicines = sqliteTable('medicines', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  name_kn: text('name_kn'),
  generic_name: text('generic_name'),
  type: text('type').notNull(),
  indication: text('indication').notNull(),
  dosage: text('dosage'),
  price: real('price').notNull(),
  unit: text('unit').notNull(),
  manufacturer: text('manufacturer'),
  organic: integer('organic', { mode: 'boolean' }).default(false),
  description: text('description'),
  description_kn: text('description_kn'),
  usage_instructions: text('usage_instructions'),
  usage_instructions_kn: text('usage_instructions_kn'),
  created_at: text('created_at').notNull(),
});

export const medicine_inventory = sqliteTable('medicine_inventory', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  medicine_id: integer('medicine_id').references(() => medicines.id),
  shop_name: text('shop_name').notNull(),
  shop_name_kn: text('shop_name_kn'),
  location: text('location').notNull(),
  location_kn: text('location_kn'),
  price: real('price').notNull(),
  stock_status: text('stock_status').notNull(), // in_stock/low_stock/out_of_stock
  phone: text('phone'),
  rating: real('rating'),
  created_at: text('created_at').notNull(),
});

export const marketplace_products = sqliteTable('marketplace_products', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  name_kn: text('name_kn'),
  category: text('category').notNull(),
  subcategory: text('subcategory'),
  description: text('description'),
  created_at: text('created_at').notNull(),
});

export const product_listings = sqliteTable('product_listings', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  product_id: integer('product_id').references(() => marketplace_products.id),
  seller_name: text('seller_name').notNull(),
  seller_location: text('seller_location').notNull(),
  price: real('price').notNull(),
  unit: text('unit').notNull(),
  quantity_available: integer('quantity_available').notNull(),
  rating: real('rating'),
  reviews_count: integer('reviews_count').default(0),
  verified_seller: integer('verified_seller', { mode: 'boolean' }).default(false),
  vendor_name: text('vendor_name'),
  vendor_name_kn: text('vendor_name_kn'),
  location: text('location'),
  location_kn: text('location_kn'),
  phone: text('phone'),
  stock_available: integer('stock_available'),
  created_at: text('created_at').notNull(),
});

export const mandis = sqliteTable('mandis', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  name_kn: text('name_kn'),
  location: text('location').notNull(),
  location_kn: text('location_kn'),
  state: text('state').notNull().default('Karnataka'),
  address: text('address'),
  contact_phone: text('contact_phone'),
  created_at: text('created_at').notNull(),
});

export const mandi_shops = sqliteTable('mandi_shops', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mandi_id: integer('mandi_id').references(() => mandis.id),
  shop_name: text('shop_name').notNull(),
  shop_name_kn: text('shop_name_kn'),
  owner_name: text('owner_name').notNull(),
  shop_number: text('shop_number'),
  phone: text('phone'),
  rating: real('rating').default(4.0),
  created_at: text('created_at').notNull(),
});

export const mandi_rates = sqliteTable('mandi_rates', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  mandi_id: integer('mandi_id').references(() => mandis.id),
  shop_id: integer('shop_id').references(() => mandi_shops.id),
  commodity: text('commodity').notNull(),
  commodity_kn: text('commodity_kn'),
  opening_price: real('opening_price').notNull(),
  closing_price: real('closing_price').notNull(),
  modal_price: real('modal_price').notNull(),
  quantity_traded: real('quantity_traded').notNull(),
  unit: text('unit').notNull(),
  quality_grade: text('quality_grade').notNull(),
  date: text('date').notNull(),
  mandi_name: text('mandi_name').notNull(),
  mandi_name_kn: text('mandi_name_kn'),
  shop_name: text('shop_name').notNull(),
  shop_name_kn: text('shop_name_kn'),
  created_at: text('created_at').notNull(),
});