export default defineEventHandler(async(event) => {
    const body = await readBody(event)
    const data = validateTransaction(body)

    const result = db.prepare(`
        INSERT INTO transactions (title, amount, type, category, date)
        VALUES(?,?,?,?,?)
        `).run(data.title,data.amount,data.type, data.category,data.date)

        setResponseStatus(event, 201)
        return db.prepare('SELECT * FROM transactions WHERE id  = ?').get(result.lastInsertRowid)
})



