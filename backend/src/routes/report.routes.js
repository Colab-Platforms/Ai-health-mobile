const express = require('express');
const multer = require('multer');
const { uploadReport, getReports, getReportById } = require('../controllers/report.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(protect);

router.post('/upload', upload.single('report'), uploadReport);
router.get('/', getReports);
router.get('/:id', getReportById);

module.exports = router;
