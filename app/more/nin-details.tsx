import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import NinDeatils from '@/components/screens/Menu/NinDeatils'

const NinDetails = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <NinDeatils />
    </SafeAreaView>
  )
}

export default NinDetails

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})