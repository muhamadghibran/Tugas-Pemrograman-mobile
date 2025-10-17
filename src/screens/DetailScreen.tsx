import React from 'react';
import { ScrollView, StatusBar, View, StyleSheet } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Destination } from '../types/Destinasi';
import HeaderSection from '../components/Detail/HeaderSection';
import Section from '../components/Detail/Section';
import List from '../components/Detail/List';
import RekomList from '../components/Detail/RekomList';
import Bar from '../components/Detail/Bar';

type DetailRouteParams = {
  DetailDestination: {
    destination: Destination;
  };
};

const DetailDestinationScreen = () => {
  const route = useRoute<RouteProp<DetailRouteParams, 'DetailDestination'>>();
  const { destination } = route.params;

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <HeaderSection destination={destination} />
      <ScrollView
        style={styles.detailContent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Section destination={destination} />
        <List destination={destination} />
        <RekomList destination={destination} />
      </ScrollView>
      <Bar destination={destination} />
    </View>
  );
};

export default DetailDestinationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6EF',
  },
  detailContent: {
    flex: 1,
    backgroundColor: '#F7F6EF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -32,
    paddingTop: 24,
    paddingHorizontal: 20,
    marginBottom: 110,
  },
  scrollContent: {
    paddingBottom: 120,
  },
});
