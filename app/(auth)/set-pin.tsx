import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import SetPinPage from '@/components/screens/Auth/create-account/SetPin'

const SetPin = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SetPinPage />
    </SafeAreaView>
  )
}

export default SetPin

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
})