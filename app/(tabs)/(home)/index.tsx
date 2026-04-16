import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomeScreen from '@/components/screens/Home'
import { SafeAreaView } from 'react-native-safe-area-context'

const Home = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
   
      <HomeScreen />
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})