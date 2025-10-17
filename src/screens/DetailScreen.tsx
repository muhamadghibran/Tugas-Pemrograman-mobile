// File: ../components/Detail/HeaderSection.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { Destination } from '../types/Destinasi';
import { useNavigation } from '@react-navigation/native';

interface HeaderProps {
  destination: Destination;
}

const HeaderSection = ({ destination }: HeaderProps) => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      style={styles.imageHeader}
      source={{ uri: destination.image }}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{destination.name}</Text>
    </ImageBackground>
  );
};

export default HeaderSection;

const styles = StyleSheet.create({
  imageHeader: {
    height: 300,
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 50,
  },
  backButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
});
