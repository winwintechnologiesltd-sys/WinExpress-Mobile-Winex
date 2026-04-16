import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import Header from '@/components/Header'
import { useRouter } from 'expo-router'

const NinDeatils = () => {
  const router = useRouter()
  const [nin, setNin] = useState('')

  const handleContinue = () => {
    // Handle NIN submission
    console.log('NIN submitted:', nin)
  }

  const handleCheckNIN = () => {
    // Handle dial *346# action
    console.log('Dial *346# to check NIN')
  }

  return (
    <View style={styles.container}>
      <Header 
        title=""
        showBackButton={true}
        titleAlignment="center"
      />

      <View style={styles.content}>
        <Text style={styles.title}>Enter your NIN</Text>
        <Text style={styles.subtitle}>Please enter your NIN to verify your identity</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="0000000000"
            placeholderTextColor="#9CA3AF"
            value={nin}
            onChangeText={setNin}
            keyboardType="numeric"
            maxLength={11}
          />
        </View>

        <TouchableOpacity onPress={handleCheckNIN} style={styles.linkContainer}>
          <Text style={styles.linkText}>Dial *346# to check your NIN</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.continueButton, !nin && styles.continueButtonDisabled]} 
          onPress={handleContinue}
          disabled={!nin}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default NinDeatils

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  linkContainer: {
    marginTop: 8,
  },
  linkText: {
    fontSize: 14,
    color: '#F97316',
    fontWeight: '400',
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 12,
    backgroundColor: '#F5F5F5',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  continueButton: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
})