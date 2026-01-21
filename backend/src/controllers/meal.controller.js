const Meal = require('../models/Meal.model');
const { analyzeMeal } = require('../services/ai.service');
const { uploadImage } = require('../services/upload.service');

exports.logMeal = async (req, res) => {
  try {
    const { mealType, description } = req.body;
    let imageUrl = null;
    let aiAnalysis = null;

    if (req.file) {
      imageUrl = await uploadImage(req.file);
      aiAnalysis = await analyzeMeal(imageUrl, description);
    }

    const meal = await Meal.create({
      userId: req.user.id,
      mealType,
      description,
      imageUrl,
      nutrition: aiAnalysis?.nutrition || {},
      aiAnalysis
    });

    res.status(201).json({ success: true, meal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMeals = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = { userId: req.user.id };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const meals = await Meal.find(query).sort({ date: -1 });
    res.json({ success: true, meals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDailyNutrition = async (req, res) => {
  try {
    const date = new Date(req.params.date);
    const startOfDay = new Date(date.setHours(0, 0, 0, 0));
    const endOfDay = new Date(date.setHours(23, 59, 59, 999));

    const meals = await Meal.find({
      userId: req.user.id,
      date: { $gte: startOfDay, $lte: endOfDay }
    });

    const totalNutrition = meals.reduce((acc, meal) => {
      acc.calories += meal.nutrition.calories || 0;
      acc.protein += meal.nutrition.protein || 0;
      acc.carbs += meal.nutrition.carbs || 0;
      acc.fats += meal.nutrition.fats || 0;
      return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 });

    res.json({ success: true, meals, totalNutrition });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
