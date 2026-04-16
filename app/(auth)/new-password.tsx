import { StyleSheet } from 'react-native'
import React from 'react'
import ResetPassword from '@/components/screens/Auth/login/ResetPassword'
import { SafeAreaView } from 'react-native-safe-area-context'

const PasswordReset = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ResetPassword />
    </SafeAreaView>
  )
}

export default PasswordReset

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
})