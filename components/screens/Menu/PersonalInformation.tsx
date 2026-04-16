import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import { Ionicons } from '@expo/vector-icons';

const PersonalInformation = () => {
  return (
    <View style={styles.container}>
      <Header title="Personal Information" />


      {/* Profile */}
      <View style={styles.profileSection}>
        <View style={styles.avatarWrapper}>
          <Image
            source={{
              uri: "https://i.pravatar.cc/300",
            }}
            style={styles.avatar}
          />
          <View style={styles.lockBadge}>
            <Ionicons name="lock-closed" size={12} color="#fff" />
          </View>
        </View>

        <Text style={styles.userName}>Chris Olabimiji</Text>
      </View>

      {/* Info Card */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Name</Text>
          <Text style={styles.infoValue}>Chris Olabimiji</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>chrisolabimiji@gmail.com</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Phone Number</Text>
          <Text style={styles.infoValue}>+234 812 345 6789</Text>
        </View>
      </View>
    </View>
  )
}

export default PersonalInformation

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
      },
      /* Profile */
  profileSection: {
    alignItems: "center",
    marginTop: 32,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  lockBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    backgroundColor: "#F4A261",
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  userName: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: "500",
    color: "#222",
  },

  /* Info Card */
  infoCard: {
    marginTop: 32,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  infoValue: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "500",
  },
})