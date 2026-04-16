import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ResetPin from '@/components/screens/Menu/ResetPin'

const ResetPinPage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ResetPin />
    </SafeAreaView>
  )
}

export default ResetPinPage

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})