const express = require('express');
const router = express.Router();
const multer = require('multer');
const { generateReport, getReports, getReportById, downloadResumePdf, deleteReport } = require('../controllers/reportController');
const { protect } = require('../middlewares/authMiddleware');

// Set up Multer for temporary storage
const upload = multer({ dest: 'uploads/' });

router.post('/generate', protect, upload.single('resume'), generateReport);
router.get('/', protect, getReports);
router.get('/:id', protect, getReportById);
router.get('/:id/pdf', protect, downloadResumePdf);
router.delete('/:id', protect, deleteReport);

module.exports = router;
