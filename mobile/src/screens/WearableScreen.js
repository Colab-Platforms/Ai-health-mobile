import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { COLORS } from '../constants/theme';
import api from '../services/api';

const screenWidth = Dimensions.get('window').width;

export default function WearableScreen() {
  const [weekData, setWeekData] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState('steps');

  useEffect(() => {
    fetchWeekData();
  }, []);

  const fetchWeekData = async () => {
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 7);

      const response = await api.get('/wearables/data', {
        params: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        },
      });

      setWeekData(response.data.data);
    } catch (error) {
      console.error('Error fetching wearable data:', error);
    }
  };

  const getChartData = () => {
    const labels = weekData.map(d => new Date(d.date).getDate().toString());
    let data;

    switch (selectedMetric) {
      case 'steps':
        data = weekData.map(d => d.steps || 0);
        break;
      case 'calories':
        data = weekData.map(d => d.caloriesBurned || 0);
        break;
      case 'sleep':
        data = weekData.map(d => (d.sleep?.duration || 0) / 60);
        break;
      default:
        data = weekData.map(d => d.steps || 0);
    }

    return { labels, datasets: [{ data }] };
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wearable Devices</Text>
      </View>

      <View style={styles.devicesSection}>
        <Text style={styles.sectionTitle}>Connected Devices</Text>
        
        <TouchableOpacity style={styles.deviceCard}>
          <Ionicons name="watch" size={30} color={COLORS.primary} />
          <View style={styles.deviceInfo}>
            <Text style={styles.deviceName}>Fitbit</Text>
            <Text style={styles.deviceStatus}>Not Connected</Text>
          </View>
          <TouchableOpacity style={styles.connectButton}>
            <Text style={styles.connectButtonText}>Connect</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deviceCard}>
          <Ionicons name="fitness" size={30} color={COLORS.primary} />
          <View style={styles.deviceInfo}>
            <Text style={styles.deviceName}>Google Fit</Text>
            <Text style={styles.deviceStatus}>Not Connected</Text>
          </View>
          <TouchableOpacity style={styles.connectButton}>
            <Text style={styles.connectButtonText}>Connect</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </View>

      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Weekly Trends</Text>
        
        <View style={styles.metricButtons}>
          <TouchableOpacity
            style={[styles.metricButton, selectedMetric === 'steps' && styles.metricButtonActive]}
            onPress={() => setSelectedMetric('steps')}
          >
            <Text style={[styles.metricButtonText, selectedMetric === 'steps' && styles.metricButtonTextActive]}>
              Steps
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.metricButton, selectedMetric === 'calories' && styles.metricButtonActive]}
            onPress={() => setSelectedMetric('calories')}
          >
            <Text style={[styles.metricButtonText, selectedMetric === 'calories' && styles.metricButtonTextActive]}>
              Calories
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.metricButton, selectedMetric === 'sleep' && styles.metricButtonActive]}
            onPress={() => setSelectedMetric('sleep')}
          >
            <Text style={[styles.metricButtonText, selectedMetric === 'sleep' && styles.metricButtonTextActive]}>
              Sleep
            </Text>
          </TouchableOpacity>
        </View>

        {weekData.length > 0 && (
          <LineChart
            data={getChartData()}
            width={screenWidth - 40}
            height={220}
            chartConfig={{
              backgroundColor: COLORS.white,
              backgroundGradientFrom: COLORS.white,
              backgroundGradientTo: COLORS.white,
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
              style: { borderRadius: 16 },
            }}
            bezier
            style={styles.chart}
          />
        )}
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  devicesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 15,
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  deviceInfo: {
    flex: 1,
    marginLeft: 15,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  deviceStatus: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 5,
  },
  connectButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  connectButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  chartSection: {
    padding: 20,
  },
  metricButtons: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  metricButton: {
    flex: 1,
    padding: 10,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  metricButtonActive: {
    backgroundColor: COLORS.primary,
  },
  metricButtonText: {
    color: COLORS.gray,
    fontWeight: 'bold',
  },
  metricButtonTextActive: {
    color: COLORS.white,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
});
