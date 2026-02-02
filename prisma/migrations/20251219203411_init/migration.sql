-- CreateTable
CREATE TABLE "Bread" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "year_created" INTEGER,
    "description" TEXT NOT NULL,
    "characteristics" TEXT NOT NULL,
    "ingredients" TEXT NOT NULL,
    "image_url" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "Bread_country_idx" ON "Bread"("country");

-- CreateIndex
CREATE INDEX "Bread_name_idx" ON "Bread"("name");
