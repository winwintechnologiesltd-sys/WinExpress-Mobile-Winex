import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AccountDetails from '@/components/screens/Menu/AccountDetails'

const AccountDetailsPage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AccountDetails />
    </SafeAreaView>
  )
}

export default AccountDetailsPage

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})