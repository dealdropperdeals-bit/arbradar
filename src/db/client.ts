import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

import Database from "better-sqlite3";

const globalForDatabase = globalThis as unknown as {
  scannerDb: Database.Database | undefined;
};

const databasePath = resolve(
  /* turbopackIgnore: true */ process.cwd(),
  process.env.DATABASE_URL ?? "./db/scanner.db",
);

mkdirSync(dirname(databasePath), { recursive: true });

export const db =
  globalForDatabase.scannerDb ??
  new Database(databasePath, {
    fileMustExist: false,
  });

db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS opportunities (
    id TEXT PRIMARY KEY,
    product_title TEXT NOT NULL,
    brand TEXT NOT NULL,
    category TEXT NOT NULL,
    retailer_name TEXT NOT NULL,
    source_name TEXT NOT NULL,
    source_url TEXT NOT NULL,
    image_url TEXT NOT NULL,
    sku_or_identifier TEXT NOT NULL,
    current_price REAL NOT NULL,
    estimated_resale_price REAL NOT NULL,
    estimated_fees REAL NOT NULL,
    estimated_shipping_cost REAL NOT NULL,
    estimated_net_profit REAL NOT NULL,
    estimated_margin_percent REAL NOT NULL,
    sales_velocity_hint TEXT NOT NULL,
    competition_level_hint TEXT NOT NULL,
    condition_assumption TEXT NOT NULL,
    stock_signal TEXT NOT NULL,
    buy_score INTEGER NOT NULL,
    risk_score INTEGER NOT NULL,
    opportunity_score INTEGER NOT NULL,
    lead_score INTEGER NOT NULL,
    score_reasons TEXT NOT NULL,
    recommended_action TEXT NOT NULL,
    saved INTEGER NOT NULL DEFAULT 0,
    hidden INTEGER NOT NULL DEFAULT 0,
    tags TEXT NOT NULL DEFAULT '[]',
    notes TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

if (process.env.NODE_ENV !== "production") {
  globalForDatabase.scannerDb = db;
}
