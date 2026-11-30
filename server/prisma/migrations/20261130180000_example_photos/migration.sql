-- CreateTable
CREATE TABLE "example_photos" (
    "id" SERIAL NOT NULL,
    "exampleId" INTEGER NOT NULL,
    "url" TEXT NOT NULL,
    "altText" TEXT,
    "order" INTEGER NOT NULL,

    CONSTRAINT "example_photos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "example_photos_exampleId_idx" ON "example_photos"("exampleId");

-- AddForeignKey
ALTER TABLE "example_photos" ADD CONSTRAINT "example_photos_exampleId_fkey" FOREIGN KEY ("exampleId") REFERENCES "examples"("id") ON DELETE CASCADE ON UPDATE CASCADE;

