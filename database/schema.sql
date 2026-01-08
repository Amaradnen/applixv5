-- APPLIX v5 (PostgreSQL)
-- Recommended: enable extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ORGS (tenants)
CREATE TABLE IF NOT EXISTS orgs (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name         TEXT NOT NULL,
  slug         TEXT NOT NULL UNIQUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- USERS
CREATE TABLE IF NOT EXISTS users (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  email        TEXT NOT NULL UNIQUE,
  name         TEXT,
  hashed_password TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- MEMBERSHIPS
CREATE TYPE membership_role AS ENUM ('OWNER','ADMIN','STAFF','SUPPORT');
CREATE TABLE IF NOT EXISTS memberships (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id       TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  user_id      TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role         membership_role NOT NULL DEFAULT 'STAFF',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(org_id, user_id)
);

-- NFC CARDS
CREATE TABLE IF NOT EXISTS nfc_cards (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id       TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  owner_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  material     TEXT NOT NULL DEFAULT 'pvc',
  layout       TEXT NOT NULL DEFAULT 'minimal',
  config       JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS nfc_cards_org_id_idx ON nfc_cards(org_id);

-- PROFILES (public profile pages)
CREATE TABLE IF NOT EXISTS profiles (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id       TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  handle       TEXT NOT NULL,
  template     TEXT NOT NULL DEFAULT 'business',
  data         JSONB NOT NULL DEFAULT '{}'::jsonb,
  published    BOOLEAN NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(org_id, handle)
);

-- PRODUCTS (cards, subscriptions, etc.)
CREATE TABLE IF NOT EXISTS products (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id       TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  sku          TEXT NOT NULL,
  name         TEXT NOT NULL,
  type         TEXT NOT NULL, -- 'card' | 'subscription' | 'digital'
  price_cents  INTEGER NOT NULL,
  currency     TEXT NOT NULL DEFAULT 'EUR',
  active       BOOLEAN NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(org_id, sku)
);

-- ORDERS
CREATE TYPE order_status AS ENUM ('DRAFT','PAID','FULFILLED','CANCELLED');
CREATE TABLE IF NOT EXISTS orders (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id       TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  user_id      TEXT REFERENCES users(id) ON DELETE SET NULL,
  status       order_status NOT NULL DEFAULT 'DRAFT',
  total_cents  INTEGER NOT NULL DEFAULT 0,
  currency     TEXT NOT NULL DEFAULT 'EUR',
  customer     JSONB NOT NULL DEFAULT '{}'::jsonb,
  shipping     JSONB NOT NULL DEFAULT '{}'::jsonb,
  payment      JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS orders_org_id_idx ON orders(org_id);

-- ORDER ITEMS
CREATE TABLE IF NOT EXISTS order_items (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  order_id     TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id   TEXT REFERENCES products(id) ON DELETE SET NULL,
  name         TEXT NOT NULL,
  qty          INTEGER NOT NULL DEFAULT 1,
  price_cents  INTEGER NOT NULL,
  meta         JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS order_items_order_id_idx ON order_items(order_id);

-- AI CHATS + MESSAGES
CREATE TABLE IF NOT EXISTS ai_chats (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id       TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  user_id      TEXT REFERENCES users(id) ON DELETE SET NULL,
  model        TEXT NOT NULL,
  title        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TYPE ai_message_role AS ENUM ('USER','MODEL','SYSTEM');
CREATE TABLE IF NOT EXISTS ai_messages (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  chat_id      TEXT NOT NULL REFERENCES ai_chats(id) ON DELETE CASCADE,
  role         ai_message_role NOT NULL,
  content      TEXT NOT NULL,
  tokens       INTEGER NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ai_messages_chat_id_idx ON ai_messages(chat_id);

-- SUBSCRIPTIONS
CREATE TYPE subscription_status AS ENUM ('TRIAL','ACTIVE','PAUSED','CANCELED');
CREATE TABLE IF NOT EXISTS subscriptions (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id       TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  user_id      TEXT REFERENCES users(id) ON DELETE SET NULL,
  status       subscription_status NOT NULL DEFAULT 'TRIAL',
  plan         TEXT NOT NULL,
  price_cents  INTEGER NOT NULL,
  currency     TEXT NOT NULL DEFAULT 'EUR',
  started_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  ends_at      TIMESTAMPTZ
);

-- AUDIT LOGS
CREATE TABLE IF NOT EXISTS audit_logs (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id      TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action       TEXT NOT NULL,
  meta         JSONB,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
