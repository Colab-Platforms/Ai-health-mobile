const express = require('express');
const { syncWearableData, getWearableData, connectDevice } = require('../controllers/wearable.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.post('/connect', connectDevice);
router.post('/sync', syncWearableData);
router.get('/data', getWearableData);

module.exports = router;
