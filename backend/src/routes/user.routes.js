const express = require('express');
const { updateProfile, getHealthScore } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.put('/profile', updateProfile);
router.get('/health-score', getHealthScore);

module.exports = router;
