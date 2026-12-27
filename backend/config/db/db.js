const mongoose = require('mongoose')

const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.DB_CONNECT, {
      dbName: 'chat_app'
    })
    console.log('Connected to MongoDB (chat_app)')
  } catch (err) {
    console.error('Database connection error:', err.message)
    process.exit(1)
  }
}

module.exports = connectToDb
