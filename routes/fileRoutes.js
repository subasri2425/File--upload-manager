const express = require('express');
const router = express.Router();
const multerUpload = require('../config/multerConfig');
const { uploadFile, getFiles, deleteFile } = require('../controllers/fileController');

router.post('/upload', multerUpload.single('file'), uploadFile);
router.get('/files', getFiles);
router.delete('/files/:filename', deleteFile);

module.exports = router;
