import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

const ResetPin = () => {
  const router = useRouter()
  const [pin, setPin] = useState('')

  const handleKeyPress = (value: string) => {
    if (pin.length < 4) {
      setPin(pin + value)
    }
  }

  const handleDelete = () => {
    setPin(pin.slice(0, -1))
  }

  const handleComplete = () => {
    if (pin.length === 4) {
      // Handle PIN completion
      console.log('PIN completed:', pin)
      // Navigate to next screen or handle PIN reset
    }
  }

  // Auto-navigate when PIN is complete
  React.useEffect(() => {
    if (pin.length === 4) {
      // Small delay to show the complete PIN
      const timer = setTimeout(() => {
        handleComplete()
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [pin])

  const renderKeypadButton = (value: string, onPress: () => void, style?: any) => (
    <TouchableOpacity
      style={[styles.keypadButton, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.keypadButtonText}>{value}</Text>
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      <Header 
        title="Pin"
        showBackButton={true}
        titleAlignment="center"
      />

      <View style={styles.content}>
        <Text style={styles.title}>Create your 4 Digit transfer PIN</Text>

        <View style={styles.pinIndicator}>
          {[0, 1, 2, 3].map((index) => (
            <View
              key={index}
              style={[
                styles.pinDot,
                pin.length > index && styles.pinDotFilled,
                index < 3 && { marginRight: 16 },
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.keypad}>
        <View style={styles.keypadRow}>
          {renderKeypadButton('1', () => handleKeyPress('1'))}
          {renderKeypadButton('2', () => handleKeyPress('2'))}
          {renderKeypadButton('3', () => handleKeyPress('3'))}
        </View>
        <View style={styles.keypadRow}>
          {renderKeypadButton('4', () => handleKeyPress('4'))}
          {renderKeypadButton('5', () => handleKeyPress('5'))}
          {renderKeypadButton('6', () => handleKeyPress('6'))}
        </View>
        <View style={styles.keypadRow}>
          {renderKeypadButton('7', () => handleKeyPress('7'))}
          {renderKeypadButton('8', () => handleKeyPress('8'))}
          {renderKeypadButton('9', () => handleKeyPress('9'))}
        </View>
        <View style={styles.keypadRow}>
          <View style={[styles.keypadButton, styles.keypadButtonEmpty]}>
            <Text style={styles.keypadButtonText}>.</Text>
          </View>
          {renderKeypadButton('0', () => handleKeyPress('0'))}
          <TouchableOpacity
            style={styles.keypadButton}
            onPress={handleDelete}
            activeOpacity={0.7}
          >
            <Ionicons name="backspace-outline" size={24} color="#111827" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default ResetPin

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 48,
  },
  pinIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 40,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#D1D5DB',
  },
  pinDotFilled: {
    backgroundColor: '#111827',
  },
  keypad: {
    paddingBottom: 32,
    paddingHorizontal: 16,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  keypadButton: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 8,
  },
  keypadButtonEmpty: {
    backgroundColor: 'transparent',
  },
  keypadButtonText: {
    fontSize: 28,
    fontWeight: '400',
    color: '#111827',
  },
})