import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import DiscoverDetails from '@/components/screens/Discover/DiscoverDetails'

const DiscoverDetailsPage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <DiscoverDetails />
    </SafeAreaView>
  )
}

export default DiscoverDetailsPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})