import {DatabaseSync}from 'node:sqlite'

const db = new DatabaseSync(':memory:')

db.exec(`
    CREATE TABLE transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXET NOT NULL, 
    amount REAL NOT NULL
   )
    `)

    db.exec(`INSERT INTO transactions (title, amount) VALUES ('ข้าวมันไก่', 50)`)
    db.exec(`INSERT INTO transactions (title, amount) VALUES ('ค่าหอ', 3500)`)

    console.log('หลังเพิ่มข้อมูล')
    console.table(db.prepare('SELECT* FROM transactions').all())

    db.exec(`UPDATE transactions SET amount = 60 WHERE id = 1`)
    
    console.log('หลังแก้ไขรายการ id 1')
    console.table(db.prepare('SELECT* FROM transactions').all())

    db.exec(`DELETE FROM transactions WHERE id = 2`)

    console.log('หลังลบรายการ id 2')
    console.table(db.prepare('SELECT* FROM transactions').all())
 
    
