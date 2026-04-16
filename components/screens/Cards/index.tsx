import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

const Cards = () => {
  const router = useRouter()

  const handleGetCard = () => {
    router.push('/cards/card-details')
  }

  const handleLinkCard = () => {
    // Handle link card functionality
    console.log('Link card')
  }

  return (
    <View style={styles.container}>
      <Header 
        title="Cards" 
        showBackButton={false}
        titleAlignment="left"
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Card Display */}
        <View style={styles.cardContainer}>
          <View style={styles.card}>
            {/* Chip */}
            <View style={styles.chipContainer}>
              <View style={styles.chip}>
            <View style={styles.chipLines}>
              <View style={[styles.chipLine, { marginRight: 2 }]} />
              <View style={[styles.chipLine, { marginRight: 2 }]} />
              <View style={[styles.chipLine, { marginRight: 2 }]} />
              <View style={styles.chipLine} />
            </View>
              </View>
            </View>

            {/* Logo */}
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Text style={styles.logoW}>W</Text>
                <Text style={styles.logoE}>€</Text>
              </View>
              <Text style={styles.logoText}>WinExpress Corporate</Text>
            </View>

            {/* Card Number */}
            <View style={styles.cardNumberContainer}>
              <Text style={styles.cardNumber}>1234 5678 9101 1234</Text>
            </View>

            {/* Dotted Pattern Overlay */}
            <View style={styles.dottedPattern} />
          </View>
        </View>

        {/* Reward Card Section */}
        <View style={styles.rewardSection}>
          <Text style={styles.rewardTitle}>Get your reward card</Text>

          <View style={styles.benefitItem}>
            <View style={styles.benefitIconContainer}>
              <Ionicons name="cash" size={24} color="#F97316" />
            </View>
            <Text style={styles.benefitText}>
              Cashback points anytime you spend at a WineEx vendor
            </Text>
          </View>

          <View style={styles.benefitItem}>
            <View style={styles.benefitIconContainer}>
              <Ionicons name="basket" size={24} color="#F97316" />
            </View>
            <Text style={styles.benefitText}>
              Shop at all your favorite stores
            </Text>
          </View>

          <View style={styles.benefitItem}>
            <View style={styles.benefitIconContainer}>
              <Ionicons name="lock-closed" size={24} color="#F97316" />
            </View>
            <Text style={styles.benefitText}>
              Heavily secure
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.getCardButton}
            onPress={handleGetCard}
          >
            <Text style={styles.getCardButtonText}>Get Card</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.linkCardButton}
            onPress={handleLinkCard}
          >
            <Text style={styles.linkCardText}>Link Card</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}

export default Cards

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
    paddingBottom: 40,
  },
  cardContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    height: 200,
    backgroundColor: '#1E3A5F',
    borderRadius: 16,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  chipContainer: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  chip: {
    width: 40,
    height: 32,
    backgroundColor: '#FFD700',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  chipLines: {
    flexDirection: 'row',
  },
  chipLine: {
    width: 3,
    height: 20,
    backgroundColor: '#B8860B',
    borderRadius: 1,
  },
  logoContainer: {
    position: 'absolute',
    bottom: 60,
    left: 20,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  logoW: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F97316',
  },
  logoE: {
    fontSize: 20,
    fontWeight: '700',
    color: '#DC2626',
    marginLeft: -4,
  },
  logoText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '500',
    marginTop: 2,
  },
  cardNumberContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  cardNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  dottedPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.15,
    backgroundColor: 'transparent',
    borderRadius: 16,
  },
  rewardSection: {
    marginBottom: 32,
  },
  rewardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  benefitIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  benefitText: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
  },
  buttonContainer: {
    marginTop: 8,
  },
  getCardButton: {
    backgroundColor: '#8B4513',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  getCardButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  linkCardButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkCardText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
})