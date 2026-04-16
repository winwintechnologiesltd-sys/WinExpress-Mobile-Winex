import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import DetailsCards from '@/components/screens/Cards/DetailsCards'

const CardDetails = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <DetailsCards />
    </SafeAreaView>
  )
}

export default CardDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})