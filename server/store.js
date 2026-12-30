import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

export function openInbox(directory = process.env.DATA_DIR || "data") {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(directory, "inbox.sqlite"), {
    timeout: 3000,
  });
  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY,
      received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL
    ) STRICT
  `);
  const insert = db.prepare(
    "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
  );
  return {
    save({ name, email, message }) {
      insert.run(name, email, message);
    },
    list() {
      return db.prepare("SELECT * FROM messages ORDER BY id DESC").iterate();
    },
    close() {
      db.close();
    },
  };
}
