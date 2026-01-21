const express = require('express');
const multer = require('multer');
const { logMeal, getMeals, getDailyNutrition } = require('../controllers/meal.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(protect);

router.post('/log', upload.single('image'), logMeal);
router.get('/', getMeals);
router.get('/daily/:date', getDailyNutrition);

module.exports = router;
