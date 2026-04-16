import { StyleSheet } from 'react-native'
import React from 'react'
import VerifyPhoneNumber from '@/components/screens/Auth/create-account/VerifyPhone'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams } from 'expo-router'

const VerifyPhone = () => {
  const { phoneNumber } = useLocalSearchParams<{ phoneNumber: string }>();
  console.log("phone number", phoneNumber);
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <VerifyPhoneNumber phoneNumber={phoneNumber} />
    </SafeAreaView>
  )
}

export default VerifyPhone

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
})