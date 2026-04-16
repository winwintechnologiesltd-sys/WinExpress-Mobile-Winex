import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import SendMoney from '@/components/screens/Transfer/SendMoney'

const SendMoneyPage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SendMoney />
    </SafeAreaView>
  )
}

export default SendMoneyPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})