-- CreateTable
CREATE TABLE "ClothingItem" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" TEXT NOT NULL,
    "photo" TEXT NOT NULL,
    "color" TEXT,
    "brand" TEXT,
    "occasionTags" TEXT,
    "status" TEXT NOT NULL DEFAULT 'AVAILABLE',
    "warmthLevel" INTEGER,
    "standalone" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
