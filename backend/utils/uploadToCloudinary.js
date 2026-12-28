const cloudinary = require('../config/cloudinary');

const uploadToCloudinary = (fileBuffer, folder = 'gift_store') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto', // images + videos dono support karta hai
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(fileBuffer);
  });
};

module.exports = uploadToCloudinary;
