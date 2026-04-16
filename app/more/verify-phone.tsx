import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import VerifyPhoneNumber from '@/components/screens/Menu/VerifyPhone'

const VerifyPhone = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <VerifyPhoneNumber />
    </SafeAreaView>
  )
}

export default VerifyPhone

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})