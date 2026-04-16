import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import TransactionPage from '@/components/screens/Transaction'

const Transaction = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TransactionPage />
    </SafeAreaView>
  )
}

export default Transaction

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
      },
})