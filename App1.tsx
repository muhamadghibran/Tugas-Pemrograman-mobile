import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const colors = {
  primary: '#4F46E5',
  secondary: '#3882F6',
  background: '#F3F4F6',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
};

const App = () => {
  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: '600',
          color: colors.textPrimary,
          marginBottom: 12,
        }}
      >
        Contoh
      </Text>
    </View>
  );
};

export default App;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
});
