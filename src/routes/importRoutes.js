const express = require('express');
const { importData } = require('../controllers/importController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.use(protect);
router.post('/upload', upload.single('file'), importData);

module.exports = router;
