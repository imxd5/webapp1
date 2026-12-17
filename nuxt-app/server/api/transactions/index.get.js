export default defineEventHandler(() => {
    return db.prepare('SELECT* FROM transactions ORDER BY date DESC, id DESC').all()
})