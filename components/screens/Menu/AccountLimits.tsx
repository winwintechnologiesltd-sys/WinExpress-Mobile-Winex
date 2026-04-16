import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useRouter } from 'expo-router'

const AccountLimits = () => {
  const [expandedTier, setExpandedTier] = useState<number | null>(1)
  const router = useRouter();

  const toggleTier = (tierNumber: number) => {
    setExpandedTier(expandedTier === tierNumber ? null : tierNumber)
  }

  const handleUpgrade = () => {
    router.push('/more/tier-upgrade');
  }

  const tierData = [
    {
      tier: 1,
      dailyLimit: '₦50,000',
      maxBalance: '₦300,000',
      isCurrent: true,
    },
    {
      tier: 2,
      dailyLimit: '₦200,000',
      maxBalance: '₦1,000,000',
      isCurrent: false,
    },
    {
      tier: 3,
      dailyLimit: '₦500,000',
      maxBalance: '₦5,000,000',
      isCurrent: false,
    },
  ]

  return (
    <View style={styles.container}>
      <Header 
        title="Account Limit" 
        showBackButton={false}
        titleAlignment="center"
        rightComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        }
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* KYC Level Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>KYC Level</Text>
            <Text style={styles.summaryTier}>Tier 1</Text>
          </View>
          <View style={styles.summaryLimitRow}>
            <Text style={styles.summaryLimitLabel}>Daily limit</Text>
            <Text style={styles.summaryLimitValue}>₦50,000</Text>
          </View>
          <View style={styles.summaryLimitRow}>
            <Text style={styles.summaryLimitLabel}>Max Balance</Text>
            <Text style={styles.summaryLimitValue}>₦300,000</Text>
          </View>
        </View>

        {/* Tier Cards */}
        {tierData.map((tier) => {
          const isExpanded = expandedTier === tier.tier
          return (
            <TouchableOpacity
              key={tier.tier}
              style={styles.tierCard}
              onPress={() => toggleTier(tier.tier)}
              activeOpacity={0.7}
            >
              <View style={styles.tierHeader}>
                <View style={styles.tierTitleRow}>
                  <Text style={styles.tierTitle}>Tier {tier.tier}</Text>
                  {tier.isCurrent && (
                    <View style={styles.currentBadge}>
                      <Text style={styles.currentBadgeText}>Current tier</Text>
                    </View>
                  )}
                </View>
                <Ionicons
                  name={isExpanded ? "chevron-up" : "chevron-down"}
                  size={20}
                  color="#6B7280"
                />
              </View>

              {isExpanded && (
                <View style={styles.tierContent}>
                  <View style={styles.tierLimitRow}>
                    <Text style={styles.tierLimitLabel}>Daily limit</Text>
                    <Text style={styles.tierLimitValue}>{tier.dailyLimit}</Text>
                  </View>
                  <View style={styles.tierLimitRow}>
                    <Text style={styles.tierLimitLabel}>Max Balance</Text>
                    <Text style={styles.tierLimitValue}>{tier.maxBalance}</Text>
                  </View>
                </View>
              )}
            </TouchableOpacity>
          )
        })}
      </ScrollView>

      {/* Upgrade Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
          <Text style={styles.upgradeButtonText}>Upgrade to Tier 2</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default AccountLimits

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  summaryCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryTier: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F97316',
  },
  summaryLimitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLimitLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryLimitValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  tierCard: {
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
  tierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tierTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tierTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginRight: 8,
  },
  currentBadge: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  currentBadgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  tierContent: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  tierLimitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tierLimitLabel: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  tierLimitValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 12,
    backgroundColor: '#F5F5F5',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  upgradeButton: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upgradeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
})