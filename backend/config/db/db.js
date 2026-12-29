const mongoose = require('mongoose')

const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.DB_CONNECT, {
      dbName: 'jk_gift_store'
    })
    console.log('Connected to MongoDB (jk_gift_store)')
  } catch (err) {
    console.error('Database connection error:', err.message)
    process.exit(1)
  }
}

module.exports = connectToDb
