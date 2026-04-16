

//  const [showPinModal, setShowPinModal] = useState(false)
 
//  <PinModal
//    visible={showPinModal}
//    onClose={() => setShowPinModal(false)}
//    onComplete={(pin) => {
//      console.log('PIN entered:', pin)
//      setShowPinModal(false)
//      // Handle PIN verification or processing
//    }}
//    title="Enter your PIN"
//    subtitle="Please enter your 4-digit PIN to continue"
//    pinLength={4}
//    showCloseButton={true}
//    allowDismiss={true}
//  />


import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal as RNModal,
  Pressable,
} from 'react-native'
import React, { useState, useEffect } from 'react'
import { Ionicons } from '@expo/vector-icons'

interface PinModalProps {
  visible: boolean
  onClose: () => void
  onComplete: (pin: string) => void
  title?: string
  subtitle?: string
  pinLength?: number
  showCloseButton?: boolean
  allowDismiss?: boolean
}

const PinModal: React.FC<PinModalProps> = ({
  visible,
  onClose,
  onComplete,
  title = 'Enter PIN',
  subtitle,
  pinLength = 4,
  showCloseButton = true,
  allowDismiss = true,
}) => {
  const [pin, setPin] = useState('')

  // Reset PIN when modal opens/closes
  useEffect(() => {
    if (!visible) {
      setPin('')
    }
  }, [visible])

  // Auto-complete when PIN is full
  useEffect(() => {
    if (pin.length === pinLength) {
      const timer = setTimeout(() => {
        onComplete(pin)
        setPin('')
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [pin, pinLength, onComplete])

  const handleKeyPress = (value: string) => {
    if (pin.length < pinLength) {
      setPin(pin + value)
    }
  }

  const handleDelete = () => {
    setPin(pin.slice(0, -1))
  }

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
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={allowDismiss ? onClose : undefined}
    >
      <Pressable
        style={styles.overlay}
        onPress={allowDismiss ? onClose : undefined}
      >
        <Pressable style={styles.modalView} onPress={(e) => e.stopPropagation()}>
          {/* Header */}
          {(title || showCloseButton) && (
            <View style={styles.header}>
              {title && <Text style={styles.title}>{title}</Text>}
              {showCloseButton && (
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Ionicons name="close" size={24} color="#111827" />
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* Subtitle */}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}

          {/* PIN Indicator */}
          <View style={styles.pinIndicator}>
            {Array.from({ length: pinLength }).map((_, index) => (
              <View
                key={index}
                style={[
                  styles.pinDot,
                  pin.length > index && styles.pinDotFilled,
                  index < pinLength - 1 && { marginRight: 16 },
                ]}
              />
            ))}
          </View>

          {/* Keypad */}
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
        </Pressable>
      </Pressable>
    </RNModal>
  )
}

export default PinModal

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalView: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 32,
  },
  pinIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 40,
    marginBottom: 32,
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
    marginTop: 8,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  keypadButton: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    marginHorizontal: 6,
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