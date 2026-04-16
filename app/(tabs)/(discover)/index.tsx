import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Discover from '@/components/screens/Discover'

const DiscoverPage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Discover />
    </SafeAreaView>
  )
}

export default DiscoverPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})