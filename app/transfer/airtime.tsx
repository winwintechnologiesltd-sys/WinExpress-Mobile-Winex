import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AirtimePage from '@/components/screens/Transaction/AirtimePage'


const Airtime = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AirtimePage />
    </SafeAreaView>
  )
}

export default Airtime

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})