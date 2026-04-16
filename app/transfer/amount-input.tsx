import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AmountInputPage from '@/components/screens/Transfer/AmountInputPage'

const AmountInput = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AmountInputPage /> 
    </SafeAreaView>
  )
}

export default AmountInput

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})