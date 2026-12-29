const mongoose = require('mongoose');

let cachedPromise = null;

const connectToDb = async () => {
  // 1 = connected: dobara connect karne ki zaroorat nahi
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // Agar connection already chal raha hai, toh usi promise ka wait karo
  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.DB_CONNECT, {
        dbName: 'jk_gift_store',
      })
      .then((conn) => {
        console.log('Connected to MongoDB (jk_gift_store)');
        return conn;
      })
      .catch((err) => {
        cachedPromise = null; // next request par retry ho sake
        console.error('Database connection error:', err.message);
        throw err;
      });
  }

  return cachedPromise;
};

module.exports = connectToDb;
