import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Typography } from '@/constants/Typography';
import { Colors } from '@/constants/Color';
import { Collapsible } from '@/components/ui/collapsible';
import { useRouter } from 'expo-router';

const TEXT_COLOR = '#333';


const BalanceHeader = () => {
  const router = useRouter();

    const opacity = useSharedValue(0);
    const translateY = useSharedValue(50);
  
    // Start animation when component mounts
    React.useEffect(() => {
      opacity.value = withTiming(1, { duration: 800 });
      translateY.value = withSpring(0, { damping: 10, stiffness: 100 });
    }, []);
  
    const animatedStyle = useAnimatedStyle(() => {
      return {
        opacity: opacity.value,
        transform: [{ translateY: translateY.value }],
      };
    });

    const addMoney = () => {
      router.push('/more/account-details');
    };

    const sendMoney = () => {
      router.push('/transfer/send-money');
    };
  return (
    <>
    <Animated.View style={[styles.balanceSection, animatedStyle]}>
        <Text style={styles.balanceLabel}>Your Balance</Text>
      <View style={styles.balanceRow}>
        <Text style={styles.balanceAmount}>₦24,000</Text>
        <Ionicons name="information-circle-outline" size={16} color={TEXT_COLOR} style={{ marginLeft: 8 }} />
      </View>
    </Animated.View>


    <View style={styles.actionButtonsContainer}>
      <TouchableOpacity style={[styles.actionButton, styles.addMoneyButton]} onPress={addMoney}>
        <Ionicons name="add" size={20} color="white" />
        <Text style={styles.addMoneyText}>Add Money</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.actionButton, styles.sendMoneyButton]} onPress={sendMoney}>
        <Ionicons name="paper-plane-outline" size={20} color={Colors.primary['0']} />
        <Text style={styles.sendMoneyText}>Send Money</Text>
      </TouchableOpacity>
  </View>
  </>

  )
}

export default BalanceHeader

const styles = StyleSheet.create({
    balanceSection: {
      paddingHorizontal: 20,
      marginTop: 20,
      marginBottom: 20,
    },
    balanceLabel: {
      fontSize: Typography.fontSize.base,
      fontFamily: Typography.fontFamily.regular,
      color: 'gray',
      textAlign: 'center',
      marginBottom: 5,
    },
    balanceRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    balanceAmount: {
      fontSize: Typography.fontSize['3xl'],
      fontFamily: Typography.fontFamily.bold,
      color: '#1e1c1b',
      lineHeight: 40,
    },
    actionButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      marginBottom: 25,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 14,
      borderRadius: 12,
      flex: 1,
      marginHorizontal: 5,
    },
    addMoneyButton: {
      backgroundColor: '#1e1c1b',
    },
    sendMoneyButton: {
      backgroundColor: 'white',
      borderColor: '#eee',
      borderWidth: 1,
    },
    addMoneyText: {
      color: Colors.text.white,
      marginLeft: 8,
      fontSize: Typography.fontSize.lg,
      fontFamily: Typography.fontFamily.bold,
    },
    sendMoneyText: {
      color: '#1e1c1b',
      marginLeft: 8,
      fontSize: Typography.fontSize.lg,
      fontFamily: Typography.fontFamily.bold,
    },
})