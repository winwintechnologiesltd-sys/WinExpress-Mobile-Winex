import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '@/components/Header';

// Mock recent beneficiaries data
const recentBeneficiaries = [
  { id: 1, network: 'MTN', number: '08105269208' },
  { id: 2, network: 'Airtel', number: '070116789234' },
  { id: 3, network: 'MTN', number: '08105269208' },
];

const AirtimePage = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Header 
        title="Airtime" 
        showBackButton={true} 
        titleAlignment="left" 
        showBorderBottom={true}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Buy From Section */}
        <Text style={styles.sectionTitle}>Buy from</Text>
        <View style={styles.balanceCard}>
          <View style={styles.logoContainer}>
            <Image
              source={{ uri: 'https://via.placeholder.com/40' }} // Replace with actual Winex logo
              style={styles.networkLogo}
            />
            <Text style={styles.networkName}>WinExpress</Text>
          </View>
          <View style={styles.balanceInfo}>
            <Text style={styles.balanceLabel}>Winex Balance</Text>
            <Text style={styles.balanceAmount}>₦24,000</Text>
          </View>
        </View>

        {/* For Section - Phone Number Input */}
        <Text style={styles.sectionTitle}>For</Text>
        <TouchableOpacity style={styles.phoneInputCard}>
          <View style={styles.networkBadge}>
            <Image
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/MTN_logo.svg' }}
              style={styles.mtnLogo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.phoneInputContent}>
            {/* <Text style={styles.countryCode}>+234</Text>
            <Text style={styles.phonePlaceholder}>Phone number</Text> */}
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
            />
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        {/* Recent Section */}
        <Text style={styles.sectionTitle}>Recent</Text>
        <View style={styles.recentList}>
          {recentBeneficiaries.map((item) => (
            <TouchableOpacity key={item.id} style={styles.recentItem}>
              <View style={styles.recentNetworkBadge}>
                {item.network === 'MTN' ? (
                  <Image
                    source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/MTN_logo.svg' }}
                    style={styles.recentMtnLogo}
                    resizeMode="contain"
                  />
                ) : (
                  <Image
                    source={{ uri: 'https://upload.wikimedia.org/wikipedia/en/e/e8/Airtel_Logo.svg' }}
                    style={styles.recentAirtelLogo}
                    resizeMode="contain"
                  />
                )}
              </View>
              <Text style={styles.recentNumber}>{item.number}</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 32,
    marginBottom: 12,
  },
  balanceCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginRight: 16,
  },
  networkLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#000',
  },
  networkName: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  balanceInfo: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666',
  },
  balanceAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginTop: 4,
  },
  phoneInputCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  networkBadge: {
    width: 40,
    height: 40,
    backgroundColor: '#FFD100',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mtnLogo: {
    width: 32,
    height: 32,
  },
  phoneInputContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCode: {
    fontSize: 16,
    color: '#000',
    marginRight: 8,
  },
  phonePlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  recentList: {
    marginBottom: 40,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  recentNetworkBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  recentMtnLogo: {
    width: 34,
    height: 34,
    backgroundColor: '#FFD100',
  },
  recentAirtelLogo: {
    width: 34,
    height: 34,
    backgroundColor: '#E31E24',
  },
  recentNumber: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
});

export default AirtimePage;