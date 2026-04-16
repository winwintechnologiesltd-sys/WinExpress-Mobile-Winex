import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import TierUpgrade from '@/components/screens/Menu/TierUpgrade'

const TierUpgradePage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TierUpgrade />
    </SafeAreaView>
  )
}

export default TierUpgradePage

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})