// /components/ViolationEvidenceScreen.js

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { styles } from '../styles/appStyles';

const ViolationEvidenceScreen = () => {
  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Violation Evidence Archive</Text>
      <View style={styles.evidenceGallery}>
        <Image
          source={{ uri: 'https://placehold.co/150x100/444444/ffffff?text=Evidence+1' }}
          style={styles.evidenceImage}
        />
        <Image
          source={{ uri: 'https://placehold.co/150x100/444444/ffffff?text=Evidence+2' }}
          style={styles.evidenceImage}
        />
        <Image
          source={{ uri: 'https://placehold.co/150x100/444444/ffffff?text=Evidence+3' }}
          style={styles.evidenceImage}
        />
        <Text style={styles.evidenceText}>Images/Videos stored for 7-30 days.</Text>
      </View>
      <Text style={styles.sectionTitle}>Upload New Evidence</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Select Photo/Video</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Upload Evidence</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ViolationEvidenceScreen;