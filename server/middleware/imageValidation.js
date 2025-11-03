const validateImage = (req, res, next) => {
  const file = req.file;
  if (!file) return next();
  if (!['image/jpeg', 'image/png'].includes(file.mimetype)) {
    return res.status(400).json({ error: 'Invalid file type' });
  }
  if (file.size > 2 * 1024 * 1024) {
    return res.status(400).json({ error: 'File too large' });
  }
  next();
};

module.exports = validateImage;
