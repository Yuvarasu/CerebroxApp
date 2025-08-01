// /components/TrafficSignalControlScreen.js

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from '../styles/appStyles';

const showMessageBox = (title, message) => {
  console.log(`--- ${title} ---`);
  console.log(message);
};

const TrafficSignalControlScreen = () => {
  const [signalStatus, setSignalStatus] = useState('Normal');

  const overrideSignal = (action) => {
    setSignalStatus(action);
    showMessageBox('Signal Override', `Signal set to: ${action}`);
  };

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Traffic Signal Control</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Signal Status:</Text>
        <Text style={styles.signalStatusText}>{signalStatus}</Text>
      </View>
      <View style={styles.signalControlButtons}>
        <TouchableOpacity style={styles.signalButton} onPress={() => overrideSignal('Clear Signal')}>
          <Text style={styles.signalButtonText}>Clear Signal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.signalButton} onPress={() => overrideSignal('Trigger Alert')}>
          <Text style={styles.signalButtonText}>Trigger Alert</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.signalButton} onPress={() => overrideSignal('Emergency Lane')}>
          <Text style={styles.signalButtonText}>Emergency Lane</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.signalButton, styles.resetButton]} onPress={() => overrideSignal('Normal')}>
          <Text style={styles.signalButtonText}>Reset to Normal</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default TrafficSignalControlScreen;