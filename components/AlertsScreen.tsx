// /components/AlertsScreen.js

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { styles } from '../styles/appStyles';
import { mockAlerts } from '../data/mockData';

const showMessageBox = (title, message) => {
  console.log(`--- ${title} ---`);
  console.log(message);
};

const AlertsScreen = () => {
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);

  const triggerEmergency = () => {
    setIsEmergencyMode(true);
    showMessageBox('Emergency Mode Activated', 'Remote signal override activated for emergency vehicle presence.');
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Alerts</Text>
      {isEmergencyMode && (
        <View style={styles.emergencyBanner}>
          <Text style={styles.emergencyText}>EMERGENCY</Text>
          <Text style={styles.emergencySubText}>Protocols Triggered Alert</Text>
          <Text style={styles.ambulanceDetected}>Ambulance Detected</Text>
          <Text style={styles.emergencyTimeLocation}>10:45 AM | Zone 2</Text>
          <TouchableOpacity style={styles.clearEmergencyButton} onPress={() => setIsEmergencyMode(false)}>
            <Text style={styles.clearEmergencyButtonText}>Clear Emergency</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={styles.emergencyTriggerButton} onPress={triggerEmergency}>
        <Text style={styles.emergencyTriggerButtonText}>Trigger Emergency Mode</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>All Alerts</Text>
      <FlatList
        data={mockAlerts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.alertItem, item.status === 'Live' ? styles.liveAlert : styles.resolvedAlert]}>
            <Text style={styles.alertType}>{item.type}</Text>
            <Text style={styles.alertLocation}>{item.location}</Text>
            <Text style={styles.alertTime}>{item.time}</Text>
            <Text style={styles.alertStatus}>{item.status}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
};

export default AlertsScreen;