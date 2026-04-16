import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

const TierUpgrade = () => {
  const router = useRouter();

  const handlePassportPress = () => {
    // Navigate to passport upload screen
    console.log('Navigate to passport upload')
  }

  const handleNINPress = () => {
    router.push('/more/nin-details')
  }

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
        <Text style={styles.instructionText}>Complete all the verification below to upgrade</Text>

        <View>
          <TouchableOpacity 
            style={styles.verificationItem}
            onPress={handlePassportPress}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Ionicons name="person" size={24} color="#F97316" />
            </View>
            <Text style={styles.verificationText}>Upload passport photograph</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.verificationItem}
            onPress={handleNINPress}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Ionicons name="business" size={24} color="#F97316" />
            </View>
            <Text style={styles.verificationText}>National Identity Number (NIN)</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}

export default TierUpgrade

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
  instructionText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  verificationItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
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
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  verificationText: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    fontWeight: '400',
  },
})