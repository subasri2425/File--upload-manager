const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '..', 'uploads');

exports.uploadFile = (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const fileInfo = {
    filename: req.file.filename,
    originalName: req.file.originalname,
    size: req.file.size,
    mimetype: req.file.mimetype,
    url: `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
  };

  res.status(201).json({ success: true, file: fileInfo });
};

exports.getFiles = (req, res) => {
  const files = fs.readdirSync(uploadDir).map(name => ({
    name,
    url: `${req.protocol}://${req.get('host')}/uploads/${name}`
  }));
  res.json({ files });
};

exports.deleteFile = (req, res) => {
  const filePath = path.join(uploadDir, req.params.filename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }
  fs.unlinkSync(filePath);
  res.json({ success: true });
};
