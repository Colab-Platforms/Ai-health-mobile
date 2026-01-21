import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../constants/theme';
import api from '../services/api';

export default function HomeScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [healthScore, setHealthScore] = useState(0);
  const [todayStats, setTodayStats] = useState({
    steps: 0,
    calories: 0,
    sleep: 0,
  });

  useEffect(() => {
    fetchHealthData();
  }, []);

  const fetchHealthData = async () => {
    try {
      const scoreRes = await api.get('/users/health-score');
      setHealthScore(scoreRes.data.healthScore?.overall || 0);

      const today = new Date().toISOString().split('T')[0];
      const wearableRes = await api.get(`/wearables/data?startDate=${today}&endDate=${today}`);
      if (wearableRes.data.data.length > 0) {
        const data = wearableRes.data.data[0];
        setTodayStats({
          steps: data.steps || 0,
          calories: data.caloriesBurned || 0,
          sleep: data.sleep?.duration || 0,
        });
      }
    } catch (error) {
      console.error('Error fetching health data:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.profile?.name}!</Text>
        <Text style={styles.subtitle}>Here's your health overview</Text>
      </View>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>Health Score</Text>
        <Text style={styles.scoreValue}>{healthScore}/100</Text>
        <View style={styles.scoreBar}>
          <View style={[styles.scoreProgress, { width: `${healthScore}%` }]} />
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="footsteps" size={30} color={COLORS.primary} />
          <Text style={styles.statValue}>{todayStats.steps}</Text>
          <Text style={styles.statLabel}>Steps</Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="flame" size={30} color={COLORS.accent} />
          <Text style={styles.statValue}>{todayStats.calories}</Text>
          <Text style={styles.statLabel}>Calories</Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="moon" size={30} color={COLORS.secondary} />
          <Text style={styles.statValue}>{Math.round(todayStats.sleep / 60)}h</Text>
          <Text style={styles.statLabel}>Sleep</Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => navigation.navigate('Reports')}
        >
          <Ionicons name="document-text" size={24} color={COLORS.primary} />
          <Text style={styles.actionText}>Upload Report</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => navigation.navigate('Meals')}
        >
          <Ionicons name="restaurant" size={24} color={COLORS.primary} />
          <Text style={styles.actionText}>Log Meal</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionCard}
          onPress={() => navigation.navigate('Wearable')}
        >
          <Ionicons name="watch" size={24} color={COLORS.primary} />
          <Text style={styles.actionText}>Connect Device</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
        </TouchableOpacity>
      </View>
    </ScrollView>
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
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 5,
  },
  scoreCard: {
    margin: 20,
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 16,
    color: COLORS.gray,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginVertical: 10,
  },
  scoreBar: {
    width: '100%',
    height: 10,
    backgroundColor: COLORS.lightGray,
    borderRadius: 5,
    overflow: 'hidden',
  },
  scoreProgress: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 10,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  quickActions: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 15,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.black,
    marginLeft: 15,
  },
});
