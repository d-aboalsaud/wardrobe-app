import * as SQLite from 'expo-sqlite';

export type ItemStatus = 'AVAILABLE' | 'IN_WASH' | 'PACKED';

export type ClothingItem = {
  id: number;
  type: string;
  photo: string;
  color: string | null;
  brand: string | null;
  occasionTags: string | null;
  status: ItemStatus;
  warmthLevel: number | null;
  standalone: number;
  createdAt: string;
};

const db = SQLite.openDatabaseSync('wardrobe.db');

export function initDb() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS clothing_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      photo TEXT NOT NULL,
      color TEXT,
      brand TEXT,
      occasionTags TEXT,
      status TEXT NOT NULL DEFAULT 'AVAILABLE',
      warmthLevel INTEGER,
      standalone INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL
    );
  `);
}

export function getAllItems(): ClothingItem[] {
  return db.getAllSync<ClothingItem>(
    'SELECT * FROM clothing_items ORDER BY createdAt DESC'
  );
}

export function getAvailableItems(): ClothingItem[] {
  return db.getAllSync<ClothingItem>(
    "SELECT * FROM clothing_items WHERE status = 'AVAILABLE'"
  );
}

export type NewClothingItem = {
  type: string;
  photo: string;
  color?: string | null;
  brand?: string | null;
  occasionTags?: string | null;
  status?: ItemStatus;
  warmthLevel?: number | null;
  standalone?: boolean;
};

export function createItem(item: NewClothingItem) {
  db.runSync(
    `INSERT INTO clothing_items
      (type, photo, color, brand, occasionTags, status, warmthLevel, standalone, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    item.type,
    item.photo,
    item.color ?? null,
    item.brand ?? null,
    item.occasionTags ?? null,
    item.status ?? 'AVAILABLE',
    item.warmthLevel ?? null,
    item.standalone ? 1 : 0,
    new Date().toISOString()
  );
}
