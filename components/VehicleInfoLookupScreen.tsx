// /components/VehicleInfoLookupScreen.js

import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { styles } from '../styles/appStyles';
import { mockVehicleData } from '../data/mockData';

const showMessageBox = (title, message) => {
  console.log(`--- ${title} ---`);
  console.log(message);
};

const VehicleInfoLookupScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vehicleResult, setVehicleResult] = useState(null);

  const handleSearch = () => {
    const result = mockVehicleData[searchQuery.toUpperCase()];
    if (result) {
      setVehicleResult(result);
    } else {
      setVehicleResult(null);
      showMessageBox('Not Found', 'No vehicle found with that number.');
    }
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Vehicle Info Lookup</Text>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Vehicle Number"
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="characters"
        />
        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {vehicleResult && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Vehicle Details</Text>
          <Text style={styles.detailText}><Text style={styles.detailLabel}>Registration:</Text> {vehicleResult.registration}</Text>
          <Text style={styles.detailText}><Text style={styles.detailLabel}>Owner:</Text> {vehicleResult.owner}</Text>
          <Text style={styles.detailText}><Text style={styles.detailLabel}>Model:</Text> {vehicleResult.model}</Text>
          <Text style={styles.detailText}><Text style={styles.detailLabel}>Color:</Text> {vehicleResult.color}</Text>
          <Text style={styles.detailText}><Text style={styles.detailLabel}>Traffic History:</Text></Text>
          {vehicleResult.trafficHistory.map((event, index) => (
            <Text key={index} style={styles.historyItem}>• {event}</Text>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default VehicleInfoLookupScreen;