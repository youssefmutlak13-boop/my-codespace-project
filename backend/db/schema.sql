CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE games (
  id UUID PRIMARY KEY,
  white_id UUID REFERENCES users(id),
  black_id UUID REFERENCES users(id),
  pgn TEXT NOT NULL,
  result TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE moves (
  id UUID PRIMARY KEY,
  game_id UUID REFERENCES games(id),
  ply INTEGER NOT NULL,
  san TEXT NOT NULL,
  fen TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE ratings (
  user_id UUID PRIMARY KEY REFERENCES users(id),
  rating INTEGER NOT NULL DEFAULT 1500,
  deviation INTEGER NOT NULL DEFAULT 350,
  volatility REAL NOT NULL DEFAULT 0.06
);

CREATE TABLE refresh_tokens (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  token_hash TEXT NOT NULL,
  expires_at TIMESTAMP NOT NULL
);

CREATE TABLE puzzles (
  id UUID PRIMARY KEY,
  fen TEXT NOT NULL,
  solution TEXT[] NOT NULL,
  rating INTEGER NOT NULL DEFAULT 1500
);

CREATE TABLE reports (
  id UUID PRIMARY KEY,
  reporter_id UUID REFERENCES users(id),
  reported_id UUID REFERENCES users(id),
  reason TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);
