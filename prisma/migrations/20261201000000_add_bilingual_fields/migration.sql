-- AlterTable BlogPost: add EN and SQ translation columns
ALTER TABLE "BlogPost" ADD COLUMN "titleEn" TEXT;
ALTER TABLE "BlogPost" ADD COLUMN "excerptEn" TEXT;
ALTER TABLE "BlogPost" ADD COLUMN "contentEn" TEXT;
ALTER TABLE "BlogPost" ADD COLUMN "titleSq" TEXT;
ALTER TABLE "BlogPost" ADD COLUMN "excerptSq" TEXT;
ALTER TABLE "BlogPost" ADD COLUMN "contentSq" TEXT;

-- AlterTable ProductCategory: add EN and SQ name columns
ALTER TABLE "ProductCategory" ADD COLUMN "nameEn" TEXT;
ALTER TABLE "ProductCategory" ADD COLUMN "nameSq" TEXT;

-- AlterTable Product: add EN and SQ title/description columns
ALTER TABLE "Product" ADD COLUMN "titleEn" TEXT;
ALTER TABLE "Product" ADD COLUMN "descriptionEn" TEXT;
ALTER TABLE "Product" ADD COLUMN "titleSq" TEXT;
ALTER TABLE "Product" ADD COLUMN "descriptionSq" TEXT;
