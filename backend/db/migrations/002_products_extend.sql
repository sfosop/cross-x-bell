-- Добавляем поля описания и картинки к товарам
ALTER TABLE products
    ADD COLUMN IF NOT EXISTS description text DEFAULT '' NOT NULL,
    ADD COLUMN IF NOT EXISTS image_url  text DEFAULT '' NOT NULL;
