import { StyleSheet } from 'react-native'
import React from 'react'
import LoginPage from '@/components/screens/Auth/login'
import { SafeAreaView } from 'react-native-safe-area-context'

const Login = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LoginPage />
    </SafeAreaView>
  )
}

export default Login


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
})