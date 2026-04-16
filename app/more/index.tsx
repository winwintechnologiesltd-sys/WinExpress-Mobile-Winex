import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import PersonalInformation from '@/components/screens/Menu/PersonalInformation'

const PersonalInfo = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <PersonalInformation />
    </SafeAreaView>
  )
}

export default PersonalInfo

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})