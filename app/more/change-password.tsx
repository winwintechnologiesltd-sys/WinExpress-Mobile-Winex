import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ChangePasswordandVerify from '@/components/screens/Menu/ChangePasswordandVerify'

const ChangePassword = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ChangePasswordandVerify />
    </SafeAreaView>
  )
}

export default ChangePassword

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})