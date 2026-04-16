import { StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import VerifyPhoneNumber from '@/components/screens/Auth/login/VerifyPhone'

const ForgetPassword = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <VerifyPhoneNumber />
    </SafeAreaView>
  )
}

export default ForgetPassword

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})