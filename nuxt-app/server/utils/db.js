import { DatabaseSync} from 'node:sqlite'

export const db = new DatabaseSync('data.sqlite')

db.exec(`
    CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    amount REAL NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('income','expense')),
    category TEXT NOT NULL,
    date TEXT NOT NULL
)
    `)
