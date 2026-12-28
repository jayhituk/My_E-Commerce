const multer = require('multer');

const storage = multer.memoryStorage(); // file ko direct RAM buffer me rakhta hai (disk clutter nahi hota)

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB max (videos ke liye)
  },
});

module.exports = upload;
