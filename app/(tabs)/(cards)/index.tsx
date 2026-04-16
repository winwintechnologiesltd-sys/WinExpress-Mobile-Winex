import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Cards from '@/components/screens/Cards'

const CardsPage = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Cards />
    </SafeAreaView>
  )
}

export default CardsPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
})