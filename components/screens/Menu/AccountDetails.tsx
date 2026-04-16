import { StyleSheet, Text, View, TouchableOpacity, Pressable } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'

const AccountDetails = () => {
  const handleCopy = () => {
    // Copy functionality can be added here
    console.log('Copy account number')
  }

  const handleShare = () => {
    // Share functionality can be added here
    console.log('Share account details')
  }

  return (
    <View style={styles.container}>
      <Header 
        title="Account Details" 
        showBackButton={false}
        titleAlignment="center"
        rightComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        }
      />

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Add money with transfer</Text>
        
        <View style={styles.cardContainer}>
          <View style={styles.accountNumberSection}>
            <Text style={styles.accountNumberLabel}>Account number</Text>
            <Text style={styles.accountNumber}>0237373353</Text>
            <Pressable onPress={handleCopy} style={styles.copyContainer}>
              <Ionicons name="copy-outline" size={16} color="#6B7280" style={{ marginRight: 6 }} />
              <Text style={styles.copyText}>Tap to copy</Text>
            </Pressable>
          </View>

          <View style={styles.divider}/>

          <View style={styles.accountDetailsContainer}>
            <View style={styles.accountDetailRow}>
              <Text style={styles.accountDetailLabel}>Bank</Text>
              <Text style={styles.accountDetailValue}>Providus Bank</Text>
            </View>

            <View style={styles.accountDetailRow}>
              <Text style={styles.accountDetailLabel}>Name</Text>
              <Text style={styles.accountDetailValue}>Chris Olabamiji</Text>
            </View>
          </View>

          <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
            <Ionicons name="share-outline" size={18} color="#111827" style={{ marginRight: 8 }} />
            <Text style={styles.shareButtonText}>Share</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Other methods</Text>
        
        <TouchableOpacity style={styles.cardOption}>
          <View style={styles.cardOptionContent}>
            <View style={styles.cardIconContainer}>
              <Ionicons name="card" size={24} color="#F97316" />
            </View>
            <Text style={styles.cardOptionText}>Add money with card</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default AccountDetails

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 12,
    marginTop: 8,
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  accountNumberSection: {
    marginBottom: 16,
  },
  accountNumberLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  accountNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  copyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  copyText: {
    fontSize: 14,
    color: '#6B7280',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  accountDetailsContainer: {
    marginBottom: 16,
  },
  accountDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  accountDetailLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  accountDetailValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
  },
  shareButtonText: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  cardOption: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardIconContainer: {
    marginRight: 12,
  },
  cardOptionText: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    fontWeight: '400',
  },
})