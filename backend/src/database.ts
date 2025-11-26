import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';

const DB_PATH = path.resolve(__dirname, '../data.db');

export let db: Database<sqlite3.Database, sqlite3.Statement>;

export async function openDb() {
    db = await open({
        filename: DB_PATH,
        driver: sqlite3.Database
    });
}

export async function initDb(): Promise<Database<sqlite3.Database, sqlite3.Statement>> {
    await openDb();

    await db.exec(`
        CREATE TABLE IF NOT EXISTS todos (
            id INTEGER PRIMARY KEY,
            userId INTEGER,
            title TEXT,
            completed INTEGER
        );
  `);

    return db;
}

export async function getDb(): Promise<Database<sqlite3.Database, sqlite3.Statement>> {
    if (!db) {
        await initDb();
    }
    return db;
}