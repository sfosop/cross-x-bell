-- +goose Up
-- Расширение для UUID
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Пользователи
CREATE TABLE IF NOT EXISTS users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email         text NOT NULL UNIQUE,
  username      text NOT NULL,
  password_hash text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Товары
CREATE TABLE IF NOT EXISTS products (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text NOT NULL,
  price_cents integer NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Демо-данные
INSERT INTO products (title, price_cents) VALUES
('Амулет тьмы', 1999),
('Эликсир ночи', 1499),
('Свиток теней', 999)
ON CONFLICT DO NOTHING;
