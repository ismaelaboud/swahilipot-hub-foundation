const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET
});

const uploadImage = async (filePath, options = {}) => {
  return await cloudinary.uploader.upload(filePath, options);
};

const deleteImage = async (publicId) => {
  return await cloudinary.uploader.destroy(publicId);
};

const getImageUrl = (publicId, transformations = {}) => {
  return cloudinary.url(publicId, transformations);
};

module.exports = { uploadImage, deleteImage, getImageUrl };
