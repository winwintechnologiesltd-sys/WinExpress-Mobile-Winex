import { StyleSheet, Text, View, TouchableOpacity, Switch } from 'react-native'
import React, { useState } from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

const SettingsPage = () => {
  const router = useRouter()
  const [faceIdEnabled, setFaceIdEnabled] = useState(true)

  const handleChangePassword = () => {
    router.push('/more/change-password')
  }

  const handleResetPin = () => {
    router.push('/more/verify-phone')
  }

  return (
    <View style={styles.container}>
      <Header 
        title="Settings" 
        showBackButton={false}
        titleAlignment="left"
        rightComponent={
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color="#111827" />
          </TouchableOpacity>
        }
      />

      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={handleChangePassword}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Ionicons name="lock-closed" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.menuText}>Change Password</Text>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={handleResetPin}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Ionicons name="keypad" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.menuText}>Reset Pin</Text>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <View style={styles.menuItem}>
          <View style={styles.iconContainer}>
            <Ionicons name="scan" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.menuText}>Enable Face ID</Text>
          <Switch
            value={faceIdEnabled}
            onValueChange={setFaceIdEnabled}
            trackColor={{ false: '#D1D5DB', true: '#F97316' }}
            thumbColor="#FFFFFF"
            ios_backgroundColor="#D1D5DB"
          />
        </View>
      </View>
    </View>
  )
}

export default SettingsPage

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    fontWeight: '400',
  },
})