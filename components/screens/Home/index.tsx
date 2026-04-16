import { StyleSheet, Text, View, Dimensions, Image, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import ServiceItem, { serviceData } from './components/ServiceItem';
import DiscoverItemCard, { discoverData } from './components/DiscoverItemCard';
import TransactionItem, { transactionData } from './components/TransactionItem';
import BalanceHeader from './components/BalanceHeader';
import PointsPage from './components/Points';
import { router } from 'expo-router';


const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.45;
const PRIMARY_COLOR = '#1e1c1b'; // Dark brown/black for buttons
const SECONDARY_COLOR = '#ff9900'; // Orange for points icon and accents
const LIGHT_BACKGROUND = '#fcf8f3'; // Very light background for service icons
const TEXT_COLOR = '#333';
const SUCCESS_GREEN = '#4CAF50';
const DEBIT_RED = '#DC3545';
const SCREEN_PADDING_HORIZONTAL = 20;

const HomeScreen = () => {
      // Reanimated setup for balance card entrance animation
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

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <View style={styles.profileInfo}>
          <Image
            source={{ uri: 'https://placehold.co/100x100/333/ffffff?text=C' }}
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.greetingText}>Hey, Chris</Text>
            <View style={styles.tierTag}>
              <Text style={styles.tierText}>Tier 1</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={TEXT_COLOR} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.contentScrollView}>


        <BalanceHeader />

        <PointsPage />


        
        <View style={styles.servicesGrid}>
          {serviceData.map(item => (
            <ServiceItem key={item.id} {...item} />
          ))}
        </View>

    <View style={styles.discoverHeader}>
          <Text style={styles.sectionTitle}>Discover</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/(discover)')}>
            <Text style={styles.viewMoreText} >View More</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          horizontal
          data={discoverData}
          renderItem={({ item }) => <DiscoverItemCard {...item} />}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.discoverListContent}
        />

     <View style={styles.transactionsContainer}>
          {transactionData.map(item => (
            <TransactionItem key={item.id} {...item} />
          ))}
        </View>

        <View style={{ height: 100 }} /> 
      </ScrollView>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    contentScrollView: {
      flex: 1,
    },
  
    // 1. Header
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: SCREEN_PADDING_HORIZONTAL,
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    profileInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    profileImage: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: 10,
      backgroundColor: '#ccc',
    },
    greetingText: {
      fontSize: 16,
      fontWeight: '500',
      color: TEXT_COLOR,
    },
    tierTag: {
      backgroundColor: SECONDARY_COLOR,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 10,
      alignSelf: 'flex-start',
      marginTop: 2,
    },
    tierText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: PRIMARY_COLOR,
    },
    notificationButton: {
      padding: 5,
    },
  
    // 2. Balance Section
    balanceSection: {
      paddingHorizontal: SCREEN_PADDING_HORIZONTAL,
      marginTop: 20,
      marginBottom: 20,
    },
    balanceLabel: {
      fontSize: 14,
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
      fontSize: 32,
      fontWeight: '900',
      color: PRIMARY_COLOR,
      lineHeight: 38,
    },
  
    // 3. Action Buttons
    actionButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: SCREEN_PADDING_HORIZONTAL,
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
      backgroundColor: PRIMARY_COLOR,
    },
    sendMoneyButton: {
      backgroundColor: 'white',
      borderColor: '#eee',
      borderWidth: 1,
    },
    addMoneyText: {
      color: 'white',
      marginLeft: 8,
      fontSize: 16,
      fontWeight: '600',
    },
    sendMoneyText: {
      color: PRIMARY_COLOR,
      marginLeft: 8,
      fontSize: 16,
      fontWeight: '600',
    },
  
    // 4. Points Card
    pointsCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: LIGHT_BACKGROUND,
      marginHorizontal: SCREEN_PADDING_HORIZONTAL,
      padding: 15,
      borderRadius: 12,
      marginBottom: 30,
      overflow: 'hidden',
    },
    pointsText: {
      fontSize: 16,
      color: TEXT_COLOR,
    },
    pointsHighlight: {
      fontWeight: 'bold',
      color: TEXT_COLOR,
    },
    viewPointsButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    viewPointsText: {
      fontSize: 14,
      color: 'gray',
    },
    coinStackMock: {
      position: 'relative',
      height: 60,
      width: 60,
    },
  
    servicesGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: SCREEN_PADDING_HORIZONTAL,
        marginBottom: 30,
      },
  
    // 6. Discover Section
    discoverHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: SCREEN_PADDING_HORIZONTAL,
      marginBottom: 15,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: PRIMARY_COLOR,
    },
    viewMoreText: {
      color: SECONDARY_COLOR,
      fontSize: 14,
      fontWeight: '600',
    },
    discoverListContent: {
      paddingHorizontal: SCREEN_PADDING_HORIZONTAL,
      paddingBottom: 20,
    },
    discoverCard: {
      width: CARD_WIDTH,
      height: CARD_WIDTH * 1.2,
      backgroundColor: '#fff',
      borderRadius: 12,
      marginRight: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    discoverImage: {
      width: '100%',
      height: '70%',
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    cashbackTag: {
      position: 'absolute',
      top: '60%', // Adjust position to be on the image boundary
      left: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderTopRightRadius: 8,
      borderBottomRightRadius: 8,
    },
    cashbackText: {
      color: 'white',
      fontSize: 12,
      fontWeight: '600',
    },
    discoverTitle: {
      padding: 8,
      fontSize: 14,
      fontWeight: '500',
      color: PRIMARY_COLOR,
    },
  
    // 7. Transaction History
    transactionsContainer: {
      paddingHorizontal: SCREEN_PADDING_HORIZONTAL,
      paddingTop: 10,
      paddingBottom: 20,
    },
    transactionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    transactionIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: LIGHT_BACKGROUND,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 15,
    },
    transactionDetails: {
      flex: 1,
    },
    transactionDescription: {
      fontSize: 14,
      fontWeight: '500',
      color: TEXT_COLOR,
    },
    transactionTime: {
      fontSize: 12,
      color: 'gray',
      marginTop: 2,
    },
    transactionAmount: {
      fontSize: 16,
      fontWeight: '600',
    },
  
    // 8. Bottom Tab
    bottomTabContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingBottom: 30, // For iPhone X+ safety
      paddingTop: 10,
      backgroundColor: 'white',
      borderTopWidth: 1,
      borderTopColor: '#eee',
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
    },
    tabItem: {
      alignItems: 'center',
      justifyContent: 'center',
      width: '18%', // Distribute space
    },
    tabLabel: {
      fontSize: 10,
      marginTop: 4,
    },
    activeTabIndicator: {
      position: 'absolute',
      top: 0,
      left: 35, // Adjusted to visually center on the Home icon
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: PRIMARY_COLOR,
    },
  });
  