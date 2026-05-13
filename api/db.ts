import { Database } from "bun:sqlite";

export function newDatabase(pathToDB: string): Database {
  const db = new Database(pathToDB);
  autoMigrate(db);
  return db;
}

function autoMigrate(db: Database) {
  const userTable = `
    CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        creater_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        password TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL
    )`;

  db.exec(userTable);

  const refreshTokenTable = `
  CREATE TABLE IF NOT EXISTS refresh_token (
        token TEXT PRIMARY KEY,
        creater_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  )`;
}
