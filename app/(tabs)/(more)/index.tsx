import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import More from '@/components/screens/Menu'
import { SafeAreaView } from 'react-native-safe-area-context'

const Explore = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <More />
    </SafeAreaView>
  )
}

export default Explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})