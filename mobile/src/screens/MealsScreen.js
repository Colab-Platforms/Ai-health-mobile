import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import api from '../services/api';

export default function MealsScreen() {
  const [meals, setMeals] = useState([]);
  const [todayNutrition, setTodayNutrition] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
  });

  useEffect(() => {
    fetchMeals();
    fetchTodayNutrition();
  }, []);

  const fetchMeals = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await api.get(`/meals?startDate=${today}&endDate=${today}`);
      setMeals(response.data.meals);
    } catch (error) {
      console.error('Error fetching meals:', error);
    }
  };

  const fetchTodayNutrition = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await api.get(`/meals/daily/${today}`);
      setTodayNutrition(response.data.totalNutrition);
    } catch (error) {
      console.error('Error fetching nutrition:', error);
    }
  };

  const pickImage = async (mealType) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      logMeal(result.assets[0].uri, mealType);
    }
  };

  const logMeal = async (uri, mealType) => {
    try {
      const formData = new FormData();
      formData.append('image', {
        uri,
        type: 'image/jpeg',
        name: 'meal.jpg',
      });
      formData.append('mealType', mealType);

      await api.post('/meals/log', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      Alert.alert('Success', 'Meal logged successfully!');
      fetchMeals();
      fetchTodayNutrition();
    } catch (error) {
      Alert.alert('Error', 'Failed to log meal');
    }
  };

  const renderMeal = ({ item }) => (
    <View style={styles.mealCard}>
      <View style={styles.mealHeader}>
        <Text style={styles.mealType}>{item.mealType}</Text>
        <Text style={styles.mealTime}>
          {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
      {item.nutrition && (
        <View style={styles.nutritionRow}>
          <Text style={styles.nutritionText}>
            {item.nutrition.calories} cal
          </Text>
          <Text style={styles.nutritionText}>
            P: {item.nutrition.protein}g
          </Text>
          <Text style={styles.nutritionText}>
            C: {item.nutrition.carbs}g
          </Text>
          <Text style={styles.nutritionText}>
            F: {item.nutrition.fats}g
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meal Tracker</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Today's Nutrition</Text>
        <View style={styles.nutritionGrid}>
          <View style={styles.nutritionItem}>
            <Text style={styles.nutritionValue}>{todayNutrition.calories}</Text>
            <Text style={styles.nutritionLabel}>Calories</Text>
          </View>
          <View style={styles.nutritionItem}>
            <Text style={styles.nutritionValue}>{todayNutrition.protein}g</Text>
            <Text style={styles.nutritionLabel}>Protein</Text>
          </View>
          <View style={styles.nutritionItem}>
            <Text style={styles.nutritionValue}>{todayNutrition.carbs}g</Text>
            <Text style={styles.nutritionLabel}>Carbs</Text>
          </View>
          <View style={styles.nutritionItem}>
            <Text style={styles.nutritionValue}>{todayNutrition.fats}g</Text>
            <Text style={styles.nutritionLabel}>Fats</Text>
          </View>
        </View>
      </View>

      <View style={styles.mealButtons}>
        <TouchableOpacity 
          style={styles.mealButton}
          onPress={() => pickImage('breakfast')}
        >
          <Ionicons name="sunny" size={24} color={COLORS.primary} />
          <Text style={styles.mealButtonText}>Breakfast</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.mealButton}
          onPress={() => pickImage('lunch')}
        >
          <Ionicons name="partly-sunny" size={24} color={COLORS.primary} />
          <Text style={styles.mealButtonText}>Lunch</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.mealButton}
          onPress={() => pickImage('dinner')}
        >
          <Ionicons name="moon" size={24} color={COLORS.primary} />
          <Text style={styles.mealButtonText}>Dinner</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.mealButton}
          onPress={() => pickImage('snack')}
        >
          <Ionicons name="fast-food" size={24} color={COLORS.primary} />
          <Text style={styles.mealButtonText}>Snack</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={meals}
        renderItem={renderMeal}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  summaryCard: {
    margin: 20,
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 15,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 15,
  },
  nutritionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionItem: {
    alignItems: 'center',
  },
  nutritionValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  nutritionLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  mealButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  mealButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  mealButtonText: {
    fontSize: 12,
    color: COLORS.black,
    marginTop: 5,
  },
  list: {
    paddingHorizontal: 20,
  },
  mealCard: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  mealType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
    textTransform: 'capitalize',
  },
  mealTime: {
    fontSize: 14,
    color: COLORS.gray,
  },
  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionText: {
    fontSize: 14,
    color: COLORS.gray,
  },
});
