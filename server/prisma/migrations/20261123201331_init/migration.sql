-- CreateEnum
CREATE TYPE "Status" AS ENUM ('good', 'partial', 'bad');

-- CreateEnum
CREATE TYPE "CheckValue" AS ENUM ('yes', 'no', 'na');

-- CreateEnum
CREATE TYPE "State" AS ENUM ('pending', 'published', 'rejected', 'hidden');

-- CreateTable
CREATE TABLE "categories" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "examples" (
    "id" SERIAL NOT NULL,
    "slug" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "photoUrl" TEXT NOT NULL,
    "altText" TEXT,
    "website" TEXT,
    "instagram" TEXT,
    "phone" TEXT,
    "entrance" "CheckValue" NOT NULL,
    "handrails" "CheckValue" NOT NULL,
    "width" "CheckValue" NOT NULL,
    "threshold" "CheckValue" NOT NULL,
    "door" "CheckValue" NOT NULL,
    "callButton" "CheckValue" NOT NULL,
    "status" "Status",
    "state" "State" NOT NULL DEFAULT 'pending',
    "categoryId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "publishedAt" TIMESTAMP(3),

    CONSTRAINT "examples_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reactions" (
    "id" SERIAL NOT NULL,
    "exampleId" INTEGER NOT NULL,
    "deviceId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reactions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "examples_slug_key" ON "examples"("slug");

-- CreateIndex
CREATE INDEX "examples_state_status_idx" ON "examples"("state", "status");

-- CreateIndex
CREATE UNIQUE INDEX "reactions_exampleId_deviceId_key" ON "reactions"("exampleId", "deviceId");

-- AddForeignKey
ALTER TABLE "examples" ADD CONSTRAINT "examples_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reactions" ADD CONSTRAINT "reactions_exampleId_fkey" FOREIGN KEY ("exampleId") REFERENCES "examples"("id") ON DELETE CASCADE ON UPDATE CASCADE;
