// /components/EChallanScreen.js

import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { styles } from '../styles/appStyles';
import { mockChallans } from '../data/mockData';

const showMessageBox = (title, message) => {
  console.log(`--- ${title} ---`);
  console.log(message);
};

const EChallanScreen = () => {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [violationType, setViolationType] = useState('');
  const [fineAmount, setFineAmount] = useState('');

  const issueChallan = () => {
    if (vehicleNumber && violationType && fineAmount) {
      const newChallan = {
        id: `c${mockChallans.length + 1}`,
        vehicle: vehicleNumber.toUpperCase(),
        violation: violationType,
        time: 'Just now',
        amount: `₹${fineAmount}`,
      };
      mockChallans.unshift(newChallan);
      showMessageBox('Challan Issued', `Challan for ${newChallan.vehicle} (${newChallan.violation}) issued successfully.`);
      setVehicleNumber('');
      setViolationType('');
      setFineAmount('');
    } else {
      showMessageBox('Error', 'Please fill all challan details.');
    }
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>E-Challan Dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Issue New Challan</Text>
        <TextInput
          style={styles.input}
          placeholder="Vehicle Number (e.g., TN04CR5061)"
          placeholderTextColor="#888"
          value={vehicleNumber}
          onChangeText={setVehicleNumber}
          autoCapitalize="characters"
        />
        <TextInput
          style={styles.input}
          placeholder="Violation Type (e.g., Illegal Parking)"
          placeholderTextColor="#888"
          value={violationType}
          onChangeText={setViolationType}
        />
        <TextInput
          style={styles.input}
          placeholder="Fine Amount (e.g., 200)"
          placeholderTextColor="#888"
          keyboardType="numeric"
          value={fineAmount}
          onChangeText={setFineAmount}
        />
        <TouchableOpacity style={styles.button} onPress={issueChallan}>
          <Text style={styles.buttonText}>Issue Challan</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Recent Challans</Text>
      <FlatList
        data={mockChallans}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.challanItemFull}>
            <View style={styles.challanDetails}>
              <Text style={styles.challanVehicleFull}>{item.vehicle}</Text>
              <Text style={styles.challanViolationFull}>{item.violation}</Text>
            </View>
            <View style={styles.challanRight}>
              <Text style={styles.challanAmountFull}>{item.amount}</Text>
              <Text style={styles.challanTimeFull}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
};

export default EChallanScreen;