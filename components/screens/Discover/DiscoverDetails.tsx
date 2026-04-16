import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { useRouter, useLocalSearchParams } from 'expo-router'

const DiscoverDetails = () => {
  const router = useRouter()
  const params = useLocalSearchParams()
  
  // In a real app, you'd fetch vendor data based on the ID
  // For now, using sample data
  const vendor = {
    id: params.id || '1',
    name: "Chioma's Flora",
    distance: '1.4 miles away',
    cashback: '30%',
    imageUri: 'https://placehold.co/400x300/8fbc8f/ffffff?text=Flower+Shop',
  }

  const handleGetDirections = () => {
    // Handle get directions functionality
    console.log('Get directions to', vendor.name)
  }

  return (
    <View style={styles.container}>
      <Header 
        title="Vendor details" 
        showBackButton={false}
        titleAlignment="left"
        rightComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        }
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: vendor.imageUri }}
            style={styles.vendorImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.vendorInfo}>
          <Text style={styles.vendorName}>{vendor.name}</Text>
          <Text style={styles.vendorDistance}>{vendor.distance}</Text>
        </View>

        <Text style={styles.cashbackText}>
          Get {vendor.cashback} cashback when you use your WinEx card here
        </Text>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.directionsButton}
          onPress={handleGetDirections}
        >
          <Text style={styles.directionsButtonText}>Get Directions</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default DiscoverDetails

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: 100,
  },
  imageContainer: {
    width: '100%',
    height: 300,
  },
  vendorImage: {
    width: '100%',
    height: '100%',
  },
  vendorInfo: {
    padding: 16,
  },
  vendorName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  vendorDistance: {
    fontSize: 16,
    color: '#6B7280',
  },
  cashbackText: {
    fontSize: 16,
    color: '#111827',
    paddingHorizontal: 16,
    lineHeight: 24,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  directionsButton: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  directionsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
})