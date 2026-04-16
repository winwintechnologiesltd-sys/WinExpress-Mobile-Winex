import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

interface Vendor {
  id: string
  name: string
  distance: string
  cashback: string
  imageUri: string
}

const vendorData: Vendor[] = [
  {
    id: '1',
    name: "Chioma's Flora",
    distance: '1.4 miles away',
    cashback: '30% cashback',
    imageUri: 'https://placehold.co/400x300/8fbc8f/ffffff?text=Flower+Shop',
  },
  {
    id: '2',
    name: 'Chicken Republic',
    distance: '0.8 miles away',
    cashback: '20% cashback',
    imageUri: 'https://placehold.co/400x300/ff6b35/ffffff?text=Restaurant',
  },
  {
    id: '3',
    name: 'Shoprite',
    distance: '1.4 miles away',
    cashback: '20% cashback',
    imageUri: 'https://placehold.co/400x300/4a90e2/ffffff?text=Supermarket',
  },
]

const Discover = () => {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const handleVendorPress = (vendorId: string) => {
    router.push({
      pathname: '/discover' as any,
      params: { id: vendorId },
    })
  }

  return (
    <View style={styles.container}>
      <Header 
        title="Discover" 
        showBackButton={false}
        titleAlignment="left"
      />

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search vendors"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {vendorData.map((vendor) => (
          <TouchableOpacity
            key={vendor.id}
            style={styles.vendorCard}
            onPress={() => handleVendorPress(vendor.id)}
            activeOpacity={0.7}
          >
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: vendor.imageUri }}
                style={styles.vendorImage}
                resizeMode="cover"
              />
              <View style={styles.cashbackBadge}>
                <Text style={styles.cashbackText}>{vendor.cashback}</Text>
              </View>
            </View>
            <View style={styles.vendorInfo}>
              <Text style={styles.vendorName}>{vendor.name}</Text>
              <Text style={styles.vendorDistance}>{vendor.distance}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}

export default Discover

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  vendorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  vendorImage: {
    width: '100%',
    height: '100%',
  },
  cashbackBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: '#8B4513',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  cashbackText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  vendorInfo: {
    padding: 16,
  },
  vendorName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  vendorDistance: {
    fontSize: 14,
    color: '#6B7280',
  },
})