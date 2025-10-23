import React from 'react';
import { ScrollView, StatusBar, View, StyleSheet } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Destination } from '../types/Destinasi';
import HeaderSection from '../components/Detail/HeaderSection';
import DetailInfoSection from '../components/Detail/Section';
import CommentList from '../components/Detail/List';
import RecommendationList from '../components/Detail/RekomList';
import BottomBar from '../components/Detail/Bar';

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
        <DetailInfoSection destination={destination} />
        <View style={styles.commentsSection}>
          <CommentList destination={destination} />
        </View>
        <RecommendationList destination={destination} />
      </ScrollView>
      <BottomBar destination={destination} />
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
  commentsSection: {
    marginBottom: 16,
  },
});
