import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../constants/theme';

export default function RegisterScreen({ navigation }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    dietType: 'non-vegetarian',
    smokingStatus: 'non-smoker',
    activityLevel: 'moderate',
    healthHistory: '',
  });

  const { register } = useContext(AuthContext);

  const handleRegister = async () => {
    try {
      const userData = {
        email: formData.email,
        password: formData.password,
        role: 'patient',
        profile: {
          name: formData.name,
          age: parseInt(formData.age),
          gender: formData.gender,
          height: parseFloat(formData.height),
          weight: parseFloat(formData.weight),
          dietType: formData.dietType,
          smokingStatus: formData.smokingStatus,
          activityLevel: formData.activityLevel,
          healthHistory: formData.healthHistory.split(',').map(h => h.trim()),
        }
      };

      await register(userData);
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Fill in your details</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={formData.name}
        onChangeText={(text) => setFormData({ ...formData, name: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={formData.email}
        onChangeText={(text) => setFormData({ ...formData, email: text })}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={formData.password}
        onChangeText={(text) => setFormData({ ...formData, password: text })}
        secureTextEntry
      />

      <TextInput
        style={styles.input}
        placeholder="Age"
        value={formData.age}
        onChangeText={(text) => setFormData({ ...formData, age: text })}
        keyboardType="numeric"
      />

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.gender}
          onValueChange={(value) => setFormData({ ...formData, gender: value })}
        >
          <Picker.Item label="Male" value="male" />
          <Picker.Item label="Female" value="female" />
          <Picker.Item label="Other" value="other" />
        </Picker>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Height (cm)"
        value={formData.height}
        onChangeText={(text) => setFormData({ ...formData, height: text })}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Weight (kg)"
        value={formData.weight}
        onChangeText={(text) => setFormData({ ...formData, weight: text })}
        keyboardType="numeric"
      />

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.dietType}
          onValueChange={(value) => setFormData({ ...formData, dietType: value })}
        >
          <Picker.Item label="Vegetarian" value="vegetarian" />
          <Picker.Item label="Non-Vegetarian" value="non-vegetarian" />
          <Picker.Item label="Vegan" value="vegan" />
        </Picker>
      </View>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.smokingStatus}
          onValueChange={(value) => setFormData({ ...formData, smokingStatus: value })}
        >
          <Picker.Item label="Non-Smoker" value="non-smoker" />
          <Picker.Item label="Smoker" value="smoker" />
          <Picker.Item label="Ex-Smoker" value="ex-smoker" />
        </Picker>
      </View>

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.activityLevel}
          onValueChange={(value) => setFormData({ ...formData, activityLevel: value })}
        >
          <Picker.Item label="Sedentary" value="sedentary" />
          <Picker.Item label="Light" value="light" />
          <Picker.Item label="Moderate" value="moderate" />
          <Picker.Item label="Active" value="active" />
          <Picker.Item label="Very Active" value="very-active" />
        </Picker>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Health History (comma separated)"
        value={formData.healthHistory}
        onChangeText={(text) => setFormData({ ...formData, healthHistory: text })}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>
          Already have an account? <Text style={styles.linkBold}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 40,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkText: {
    textAlign: 'center',
    marginBottom: 30,
    color: COLORS.gray,
  },
  linkBold: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});
