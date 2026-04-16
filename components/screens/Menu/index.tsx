import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { moreData } from './components/data';
import MoreMenuItem from './components/MenuItem';

const More = () => {
  return (
   
    <ScrollView style={styles.contentScrollView}>
    <View style={styles.moreHeader}>
      <Text style={styles.moreTitle}>More</Text>
    </View>
    <View style={styles.moreItemsContainer}>
      {moreData.map(item => (
        <MoreMenuItem key={item.id} {...item} />
      ))}
    </View>
    <View style={{ height: 10 }} /> 
  </ScrollView> 
  )
}

export default More

const styles = StyleSheet.create({
  contentScrollView: {
    flex: 1,
  },
  moreHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  moreTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  moreItemsContainer: {
    paddingHorizontal: 20,
  },
})