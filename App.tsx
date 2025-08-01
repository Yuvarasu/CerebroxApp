// App.js

import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import { styles } from './styles/appStyles';

// Import all screen components
import DashboardScreen from './components/DashboardScreen';
import AlertsScreen from './components/AlertsScreen';
import TrafficHeatmapScreen from './components/TrafficHeatmapScreen';
import EChallanScreen from './components/EChallanScreen';
import VehicleInfoLookupScreen from './components/VehicleInfoLookupScreen';
import OfficerChatScreen from './components/OfficerChatScreen';
import TrafficSignalControlScreen from './components/TrafficSignalControlScreen';
import ViolationEvidenceScreen from './components/ViolationEvidenceScreen';
import BottomNav from './components/BottomNav';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Dashboard':
        return <DashboardScreen onNavigate={setCurrentScreen} />;
      case 'Alerts':
        return <AlertsScreen />;
      case 'Traffic':
        return <TrafficHeatmapScreen />;
      case 'E-Challan':
        return <EChallanScreen />;
      case 'Number':
        return <VehicleInfoLookupScreen />;
      case 'Chat':
        return <OfficerChatScreen />;
      case 'Signals':
        return <TrafficSignalControlScreen />;
      case 'Evidence':
        return <ViolationEvidenceScreen />;
      default:
        return <DashboardScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderScreen()}
      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </SafeAreaView>
  );
}