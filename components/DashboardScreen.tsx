// /components/DashboardScreen.js

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { styles } from '../styles/appStyles';
import { mockAlerts, mockChallans } from '../data/mockData';

const DashboardScreen = ({ onNavigate }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.headerText}>STM Traffic Police</Text>
        <Text style={styles.goodMorning}>Good Morning</Text>
        <View style={styles.profileSection}>
          <Image
            source={{ uri: 'https://placehold.co/60x60/007bff/ffffff?text=AK' }}
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.profileName}>Akhil</Text>
            <Text style={styles.profileRole}>Traffic Officer</Text>
          </View>
        </View>
        <Text style={styles.dateText}>{formattedDate}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Live Alerts</Text>
          <Text style={styles.cardSubtitle}>{mockAlerts.filter(a => a.status === 'Live').length} Alerts</Text>
        </View>
        {mockAlerts.filter(a => a.status === 'Live').map(alert => (
          <View key={alert.id} style={styles.alertItem}>
            <Text style={styles.alertType}>{alert.type}</Text>
            <Text style={styles.alertLocation}>{alert.location}</Text>
            <Text style={styles.alertTime}>{alert.time}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.viewAllButton} onPress={() => onNavigate('Alerts')}>
          <Text style={styles.viewAllButtonText}>View All Alerts</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Traffic Heatmap</Text>
        </View>
        <View style={styles.heatmapPlaceholder}>
          <Image
            source={{ uri: 'https://placehold.co/300x200/333333/ffffff?text=Traffic+Heatmap+Simulation' }}
            style={styles.heatmapImage}
          />
          <Text style={styles.heatmapText}>Simulated congestion zones</Text>
        </View>
        <TouchableOpacity style={styles.viewAllButton} onPress={() => onNavigate('Traffic')}>
          <Text style={styles.viewAllButtonText}>View Full Heatmap</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>E-Challan Dashboard</Text>
        </View>
        <FlatList
          data={mockChallans.slice(0, 2)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.challanItem}>
              <Text style={styles.challanVehicle}>{item.vehicle}</Text>
              <Text style={styles.challanViolation}>{item.violation}</Text>
              <Text style={styles.challanAmount}>{item.amount}</Text>
            </View>
          )}
        />
        <TouchableOpacity style={styles.viewAllButton} onPress={() => onNavigate('E-Challan')}>
          <Text style={styles.viewAllButtonText}>View All Challans</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default DashboardScreen;