import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import TranxDetails from '@/components/screens/Transaction/TranxDetails'
import { useLocalSearchParams } from 'expo-router'

const TransactionDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();

    console.log("transaction id", id);
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TranxDetails  id={id} />
    </SafeAreaView>
  )
}

export default TransactionDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})