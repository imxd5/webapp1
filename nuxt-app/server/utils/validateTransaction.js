function isText(value) {
    return typeof value === 'string' && value.trim() !== ''
}

export function validateTransaction(body) {
    const data = body ?? {}
    let message = ''

    if (!isText(data.title)) {
        message = 'กรุณากรอกชื่อรายการ'
    } else if (typeof data.amount !== 'number' || ! (data.amount > 0)) {
        message = 'จำนวนเงินต้องเป็นตัวเลขที่มากกว่า 0'
    } else if (data.type !== 'income' && data.type !== 'expense') {
        message = ' ประเภทต้องเป็น income หรือ expense'
    } else if (!isText(data.category)){
        message = 'กรุณาเลือกหมสดหมู่'
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
        message = 'วันที่ต้องอยู่ในรูปแบบ ปี-เดือน-วัน'
    }

    if (message) {
        throw createError({ statusCode: 400, message })
    }

    return {
        title: data.title.trim(),
        amount: data.amount,
        type: data.type,
        category: data.category.trim(),
        date: data.date
    }
}