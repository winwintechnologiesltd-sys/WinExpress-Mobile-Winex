import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AccountLimits from '@/components/screens/Menu/AccountLimits'
import { SafeAreaView } from 'react-native-safe-area-context'

const AccountLimitPage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AccountLimits />
    </SafeAreaView>
  )
}

export default AccountLimitPage

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})