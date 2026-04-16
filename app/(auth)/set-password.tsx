import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SetPasswordPage from '@/components/screens/Auth/create-account/SetPassword'
import { SafeAreaView } from 'react-native-safe-area-context'

const SetPassword = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SetPasswordPage />
    </SafeAreaView>
  )
}

export default SetPassword

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
})