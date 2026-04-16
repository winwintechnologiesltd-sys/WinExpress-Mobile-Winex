import {  StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import OnboardingSteps from './gesture'
import { useTheme } from '@/hooks/useTheme'

const Onboarding = () => {
    const [screenIndex, setScreenIndex] = useState(0);

  

  return (
    <View style={styles.container}>
     <OnboardingSteps
        screenIndex={screenIndex}
      />
    </View>
  )
}

export default Onboarding

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})