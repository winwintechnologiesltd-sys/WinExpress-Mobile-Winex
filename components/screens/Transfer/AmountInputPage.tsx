// import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useState } from 'react'
// import Header from '@/components/Header'
// import { Ionicons } from '@expo/vector-icons'

// const AmountInputPage = () => {
//     const [pin, setPin] = useState('')

//     const handleKeyPress = (value: string) => {
//         if (pin.length < 4) {
//           setPin(pin + value)
//         }
//       }

//       const handleDelete = () => {
//         setPin(pin.slice(0, -1))
//       }
    
//       const handleComplete = () => {
//         if (pin.length === 4) {
//           // Handle PIN completion
//           console.log('PIN completed:', pin)
//           // Navigate to next screen or handle PIN reset
//         }
//       }


//         // Auto-navigate when PIN is complete
//   React.useEffect(() => {
//     if (pin.length === 4) {
//       // Small delay to show the complete PIN
//       const timer = setTimeout(() => {
//         handleComplete()
//       }, 300)
//       return () => clearTimeout(timer)
//     }
//   }, [pin])

//   const renderKeypadButton = (value: string, onPress: () => void, style?: any) => (
//     <TouchableOpacity
//       style={[styles.keypadButton, style]}
//       onPress={onPress}
//       activeOpacity={0.7}
//     >
//       <Text style={styles.keypadButtonText}>{value}</Text>
//     </TouchableOpacity>
//   )
    
//   return (
//     <View style={styles.container}>
//         <Header 
//         title="Enter Amount" 
//         showBackButton={true} 
//         titleAlignment="left" 
//         showBorderBottom={true}
//         />

//       <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
//               {/* Winex Balance Section */}
//         <View style={styles.balanceCard}>
//           <View style={styles.logoContainer}>
//             <View style={styles.logo}>
//               <Text style={styles.logoV}>V</Text>
//             </View>
//             <Text style={styles.logoText}>Express</Text>
//           </View>
//           <View style={styles.balanceInfo}>
//             <Text style={styles.balanceLabel}>Winex Balance</Text>
//             <Text style={styles.balanceAmount}>₦24,000</Text>
//           </View>
//         </View>

//         <View style={styles.pinIndicator}>
//           {[0, 1, 2, 3].map((index) => (
//             <View
//               key={index}
//               style={[
//                 styles.pinDot,
//                 pin.length > index && styles.pinDotFilled,
//                 index < 3 && { marginRight: 16 },
//               ]}
//             />
//           ))}
//         </View>


//         <View style={styles.keypad}>
//         <View style={styles.keypadRow}>
//           {renderKeypadButton('1', () => handleKeyPress('1'))}
//           {renderKeypadButton('2', () => handleKeyPress('2'))}
//           {renderKeypadButton('3', () => handleKeyPress('3'))}
//         </View>
//         <View style={styles.keypadRow}>
//           {renderKeypadButton('4', () => handleKeyPress('4'))}
//           {renderKeypadButton('5', () => handleKeyPress('5'))}
//           {renderKeypadButton('6', () => handleKeyPress('6'))}
//         </View>
//         <View style={styles.keypadRow}>
//           {renderKeypadButton('7', () => handleKeyPress('7'))}
//           {renderKeypadButton('8', () => handleKeyPress('8'))}
//           {renderKeypadButton('9', () => handleKeyPress('9'))}
//         </View>
//         <View style={styles.keypadRow}>
//           <View style={[styles.keypadButton, styles.keypadButtonEmpty]}>
//             <Text style={styles.keypadButtonText}>.</Text>
//           </View>
//           {renderKeypadButton('0', () => handleKeyPress('0'))}
//           <TouchableOpacity
//             style={styles.keypadButton}
//             onPress={handleDelete}
//             activeOpacity={0.7}
//           >
//             <Ionicons name="backspace-outline" size={24} color="#111827" />
//           </TouchableOpacity>
//         </View>
//       </View>

//       </ScrollView>
//     </View>
//   )
// }

// export default AmountInputPage

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//       },
//       scrollView: {
//         flex: 1,
//       },
//       content: {
//         paddingHorizontal: 16,
//         paddingTop: 16,
//         paddingBottom: 100,
//       },
//       balanceCard: {
//         backgroundColor: '#F3F4F6',
//         borderRadius: 12,
//         padding: 16,
//         marginBottom: 32,
//         flexDirection: 'row',
//         alignItems: 'center',
//       },
//       logoContainer: {
//         marginRight: 12,
//         alignItems: 'center',
//       },
//       logo: {
//         width: 40,
//         height: 40,
//         backgroundColor: '#1E1C1B',
//         borderRadius: 8,
//         alignItems: 'center',
//         justifyContent: 'center',
//         marginBottom: 4,
//       },
//       logoV: {
//         fontSize: 20,
//         fontWeight: '700',
//         color: '#FFA500',
//       },

//       logoText: {
//         fontSize: 10,
//         fontWeight: '500',
//         color: '#111827',
//       },
//       balanceInfo: {
//         flex: 1,
//       },
//       balanceLabel: {
//         fontSize: 14,
//         color: '#6B7280',
//         marginBottom: 4,
//       },
//       balanceAmount: {
//         fontSize: 20,
//         fontWeight: '600',
//         color: '#111827',
//       },
//       pinIndicator: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#F3F4F6',
//         borderRadius: 12,
//         paddingVertical: 20,
//         paddingHorizontal: 40,
//         marginBottom: 32,
//       },
//       pinDot: {
//         width: 16,
//         height: 16,
//         borderRadius: 8,
//         backgroundColor: '#D1D5DB',
//       },
//       pinDotFilled: {
//         backgroundColor: '#111827',
//       },
//       keypad: {
//         marginTop: 8,
//       },
//       keypadRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginBottom: 16,
//       },
//       keypadButton: {
//         flex: 1,
//         aspectRatio: 1,
//         maxWidth: 80,
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#F3F4F6',
//         borderRadius: 12,
//         marginHorizontal: 6,
//       },
//       keypadButtonEmpty: {
//         backgroundColor: 'transparent',
//       },
//       keypadButtonText: {
//         fontSize: 28,
//         fontWeight: '400',
//         color: '#111827',
//       },
// })


import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import Button from '@/components/Button'

const AmountInputPage = () => {
  const [amount, setAmount] = useState('') // Stores raw digits as string (e.g., "12500")

  // Format amount for display (adds commas and ₦ symbol)
  const formattedAmount = amount === '' 
    ? '₦0' 
    : '₦' + parseFloat(amount).toLocaleString('en-NG')

  const handleKeyPress = (value: string) => {
    // Allow only numbers and limit reasonable length
    if (value === '.' && amount.includes('.')) return // Prevent multiple decimals
    if (amount.length >= 12) return // Prevent overly large numbers

    setAmount(prev => prev + value)
  }

  const handleDelete = () => {
    setAmount(prev => prev.slice(0, -1))
  }

  const handleContinue = () => {
    if (amount && parseFloat(amount) > 0) {
      console.log('Amount entered:', parseFloat(amount))
      // Navigate to next screen or proceed
    }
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
    <View style={styles.container}>
      <Header 
        title="Enter Amount" 
        showBackButton={true} 
        titleAlignment="left" 
        showBorderBottom={true}
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Winex Balance Section */}
        <View style={styles.balanceCard}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoV}>V</Text>
            </View>
            <Text style={styles.logoText}>Express</Text>
          </View>
          <View style={styles.balanceInfo}>
            <Text style={styles.balanceLabel}>Winex Balance</Text>
            <Text style={styles.balanceAmount}>₦24,000</Text>
          </View>
        </View>

        {/* Amount Display */}
        <View style={styles.amountContainer}>
          <Text style={styles.amountText}>{formattedAmount}</Text>
          {amount === '' && <Text style={styles.placeholderText}>Enter amount</Text>}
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
            {renderKeypadButton('.', () => handleKeyPress('.'), styles.keypadButtonEmpty)}
            {renderKeypadButton('0', () => handleKeyPress('0'))}
            <TouchableOpacity
              style={styles.keypadButton}
              onPress={handleDelete}
              activeOpacity={0.7}
            >
              <Ionicons name="backspace-outline" size={28} color="#111827" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Continue Button - Fixed at bottom */}
      {/* <TouchableOpacity
        style={[
          styles.continueButton,
          { backgroundColor: amount && parseFloat(amount) > 0 ? '#111827' : '#D1D5DB' }
        ]}
        onPress={handleContinue}
        disabled={!amount || parseFloat(amount) <= 0}
      >
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity> */}

      <Button text="Continue" onPress={handleContinue} style={styles.continueButton} />
    </View>
  )
}

export default AmountInputPage

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  balanceCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    marginRight: 12,
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    backgroundColor: '#1E1C1B',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  logoV: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFA500',
  },
  logoText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#111827',
  },
  balanceInfo: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  amountContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    paddingVertical: 40,
    marginBottom: 40,
    minHeight: 120,
  },
  amountText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#111827',
  },
  placeholderText: {
    fontSize: 24,
    color: '#9CA3AF',
    fontWeight: '500',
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
    fontSize: 32,
    fontWeight: '500',
    color: '#111827',
  },
  continueButton: {
    marginHorizontal: 16,
    marginBottom: 30,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  continueText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
})