// /components/BottomNav.js

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/appStyles';

const BottomNav = ({ currentScreen, setCurrentScreen }) => {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('Dashboard')}>
        <Text style={[styles.navIcon, currentScreen === 'Dashboard' && styles.activeNavIcon]}>🏠</Text>
        <Text style={[styles.navText, currentScreen === 'Dashboard' && styles.activeNavText]}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('Alerts')}>
        <Text style={[styles.navIcon, currentScreen === 'Alerts' && styles.activeNavIcon]}>🚨</Text>
        <Text style={[styles.navText, currentScreen === 'Alerts' && styles.activeNavText]}>Alerts</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('Traffic')}>
        <Text style={[styles.navIcon, currentScreen === 'Traffic' && styles.activeNavIcon]}>🚦</Text>
        <Text style={[styles.navText, currentScreen === 'Traffic' && styles.activeNavText]}>Traffic</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('E-Challan')}>
        <Text style={[styles.navIcon, currentScreen === 'E-Challan' && styles.activeNavIcon]}>🧾</Text>
        <Text style={[styles.navText, currentScreen === 'E-Challan' && styles.activeNavText]}>Challans</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('Number')}>
        <Text style={[styles.navIcon, currentScreen === 'Number' && styles.activeNavIcon]}>🔢</Text>
        <Text style={[styles.navText, currentScreen === 'Number' && styles.activeNavText]}>Vehicle</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('Chat')}>
        <Text style={[styles.navIcon, currentScreen === 'Chat' && styles.activeNavIcon]}>💬</Text>
        <Text style={[styles.navText, currentScreen === 'Chat' && styles.activeNavText]}>Chat</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('Signals')}>
        <Text style={[styles.navIcon, currentScreen === 'Signals' && styles.activeNavIcon]}>🚥</Text>
        <Text style={[styles.navText, currentScreen === 'Signals' && styles.activeNavText]}>Signals</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => setCurrentScreen('Evidence')}>
        <Text style={[styles.navIcon, currentScreen === 'Evidence' && styles.activeNavIcon]}>📂</Text>
        <Text style={[styles.navText, currentScreen === 'Evidence' && styles.activeNavText]}>Evidence</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BottomNav;