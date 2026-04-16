import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '@/components/Header'
import Points from '@/assets/svg/image'
import { Colors } from '@/constants/Color'
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons'
import { Typography } from '@/constants/Typography'
import Button from '@/components/Button'

const ConvertPoints = () => {
    const [cryptoAmount, setCryptoAmount] = React.useState('0')
    const [nairaAmount, setNairaAmount] = React.useState('0')



      // Example conversion rate (replace with real API rate)
  const rate = 1000; // 1 crypto unit = ₦1000
  const nairaAmounts = cryptoAmount === '0' 
    ? '₦0' 
    : '₦' + (parseFloat(cryptoAmount) * rate).toLocaleString('en-NG');

    const handleCryptoPress = () => {
        setCryptoAmount('100')
        setNairaAmount('3000')
      }
 

 

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="Points"
      showBackButton={true}
      titleAlignment="left"
      showBorderBottom={true}
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.pointsContainer}>
        <Text style={styles.pointsText}>My Points</Text>
    </View>


    <View style={styles.points}>
        <Text   style={styles.pointsText}>N 3,000</Text>
        <FontAwesome5 name="coins" size={24} color={Colors.secondary.orange} />
        </View>


        <Text style={styles.pointsText}> Converts</Text>

        {/* View to conver poinst to naira  */}
      {/* You Pay Card */}
      <TouchableOpacity style={styles.card} onPress={handleCryptoPress}>
          <Text style={styles.label}>You Pay</Text>
          <View style={styles.amountRow}>
            <Text style={styles.amountText}>
              {cryptoAmount === '0' ? '0' : cryptoAmount}
            </Text>
            {/* Orange crypto coin icon */}
            <Image
              source={{ uri: 'https://png.pngtree.com/png-vector/20251222/ourlarge/pngtree-minimalist-black-icon-with-orange-circle-and-white-bitcoin-symbol-png-image_18278601.webp' }}
              style={styles.coinIcon}
              resizeMode="contain"
            />
          </View>
        </TouchableOpacity>

        <View   style={styles.swapIcon}>
        <MaterialIcons name="swap-vert-circle" size={24} color="black" />

        </View>


        {/* You Receive Card */}
        <View style={styles.card}>
          <Text style={styles.label}>You Receive</Text>
          <Text style={styles.nairaAmount}>{nairaAmount}</Text>
        </View>




        <Button text="Convert Points"  style={styles.button}/>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ConvertPoints

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
      scrollView: {
        flex: 1,
      },
      content: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 100,
      },
      pointsContainer: {
        marginBottom: 20,
      },
      pointsText: {
        fontSize: Typography.fontSize.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.gray[1],
        marginBottom: 8,
        lineHeight: 24,
      },
      points: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: Colors.gray[4],
        borderRadius: 12,
        padding: 16,
      },
      pointsAmount: {
        fontSize: 48,
        fontWeight: 'bold',
      },
      button: {
        marginTop: 20,
      },
      card: {
        backgroundColor: Colors.gray[4],
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        alignItems: 'center',
      },
      label: {
        fontSize: 16,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.gray[1],
        marginBottom: 8,
      },
      amountRow: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      amountText: {
        fontSize: 24,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.gray[1],
        marginRight: 8,
      },
      coinIcon: {
        width: 24,
        height: 24,
      },
      swapIcon: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
      },
      nairaAmount: {
        fontSize: 24,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.gray[1],
      },
})