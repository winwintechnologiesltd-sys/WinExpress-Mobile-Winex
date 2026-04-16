import { StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ForgetPasswordPage from '@/components/screens/Auth/login/ForgetPassword'

const ForgetPassword = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ForgetPasswordPage />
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