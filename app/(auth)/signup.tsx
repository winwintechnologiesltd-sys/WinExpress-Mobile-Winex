import { StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CreateAccount from '@/components/screens/Auth/create-account'

const Signup = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CreateAccount />
    </SafeAreaView>
  )
}

export default Signup

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
   paddingBottom: 40

  },
})