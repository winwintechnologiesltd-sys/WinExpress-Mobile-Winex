import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SettingsPage from '@/components/screens/Menu/SettingsPage'
import { SafeAreaView } from 'react-native-safe-area-context'

const Settings = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SettingsPage />
    </SafeAreaView>
  )
}

export default Settings

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        paddingHorizontal: 10,
      },
})