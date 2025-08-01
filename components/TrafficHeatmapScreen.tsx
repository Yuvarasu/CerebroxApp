// /components/TrafficHeatmapScreen.js

import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { styles } from '../styles/appStyles';

const TrafficHeatmapScreen = () => {
  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Traffic Heatmap</Text>
      <View style={styles.mapContainer}>
        <Image
          source={{ uri: 'https://placehold.co/400x300/333333/ffffff?text=Interactive+Traffic+Map' }}
          style={styles.fullMapImage}
        />
        <Text style={styles.mapLegend}>Red: High Congestion, Yellow: Moderate, Green: Clear</Text>
      </View>
      <Text style={styles.sectionTitle}>Construction/Diversion Alerts</Text>
      <View style={styles.diversionAlert}>
        <Text style={styles.diversionText}>🏗️ Road construction on North Avenue until July 30th. Diversion active.</Text>
      </View>
      <View style={styles.diversionAlert}>
        <Text style={styles.diversionText}>🚧 Major protest near City Hall. Avoid area. Diversions in place.</Text>
      </View>
    </ScrollView>
  );
};

export default TrafficHeatmapScreen;