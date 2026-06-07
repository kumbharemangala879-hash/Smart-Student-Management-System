const express = require('express');
const { getAttendance, getMarks, getActivities, getDepartments, getLeaderboard } = require('../controllers/extraController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/attendance', getAttendance);
router.get('/marks', getMarks);
router.get('/activities', getActivities);
router.get('/departments', getDepartments);
router.get('/leaderboard', getLeaderboard);

module.exports = router;
