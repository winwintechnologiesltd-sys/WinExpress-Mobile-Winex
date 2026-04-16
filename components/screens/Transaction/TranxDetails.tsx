import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import { Ionicons, FontAwesome5 } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Typography } from '@/constants/Typography'
import { Colors } from '@/constants/Color'
import Button from '@/components/Button'

const TranxDetails = ({ id }: { id: string }) => {
  const router = useRouter()

  return (
    <View style={styles.container}>
        <Header title="Transaction Details"
        showBackButton={true}
        titleAlignment="center"
    
        />
          <ScrollView contentContainerStyle={styles.scrollContent}>

            {/* Success Badge */}
      <View style={styles.successContainer}>
        <Text style={styles.successText}>Successful</Text>
        <Ionicons name="checkmark-circle" size={28} color="#fff" />
      </View>

      {/* Amount */}
      <Text style={styles.amount}>₦5,000</Text>

      {/* Sender Card */}
      <View style={styles.senderCard}>
        <View style={styles.avatar}>
          <FontAwesome5 name="telegram-plane" size={24} color={Colors.text.body} />
        </View>
        <View style={styles.senderInfo}>
          <Text style={styles.senderName}>John Ahmadu Nicholas</Text>
          <Text style={styles.senderBank}>Guaranty Trust Bank</Text>
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Amount</Text>
          <Text style={styles.value}>₦5,000</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Reference</Text>
          <Text style={styles.value}>trx_Ud9nsna76f6x7z...</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>To</Text>
          <Text style={styles.value}>0357576723</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Bank</Text>
          <Text style={styles.value}>First Bank Limited</Text>
        </View>
      </View>

      {/* Report Problem */}
      <TouchableOpacity style={styles.reportButton}>
        <Ionicons name="flag-outline" size={20} color="#888" />
        <Text style={styles.reportText}>Report a problem</Text>
      </TouchableOpacity>

      {/* Spacer */}
      <View style={{ flex: 1 }} />
      <View style={{ height: 100 }} />

    <Button text="Share Receipt" onPress={() => router.back()} />

      </ScrollView>


    </View>
  )
}

export default TranxDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
      },
      scrollContent: {
        paddingHorizontal: 10,
        paddingTop: 16,
        paddingBottom: 100,
      },
      successContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 16,
        backgroundColor: Colors.success.background,
      },
      successText: {
        fontSize: Typography.fontSize.sm,
        fontFamily: Typography.fontFamily.bold,
      },
      amount: {
        fontSize: Typography.fontSize['4xl'],
        fontFamily: Typography.fontFamily.bold,
        textAlign: "center",
        marginVertical: 16,
      },
      senderCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
        backgroundColor: Colors.gray[4],
        borderRadius: 12,
      },
      avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "center",
      },
      senderInfo: {
        flex: 1,
        paddingHorizontal: 12,
      },
      senderName: {
        fontSize: Typography.fontSize.sm,
        fontFamily: Typography.fontFamily.bold,
      },
      senderBank: {
        fontSize: Typography.fontSize.xs,
        fontFamily: Typography.fontFamily.regular,
        color: "#9CA3AF",
      },
      detailsCard: {
        backgroundColor: Colors.gray[4],
        borderRadius: 12,
        padding: 16,
        marginTop: 16,
      },
      detailRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
      },
      label: {
        fontSize: Typography.fontSize.sm,
        fontFamily: Typography.fontFamily.bold,
        color: "#9CA3AF",
      },
      value: {
        fontSize: Typography.fontSize.sm,
        fontFamily: Typography.fontFamily.bold,
      },
      reportButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingVertical: 16,
        backgroundColor: "#eee",
        borderRadius: 12,
        marginTop: 16,
      },
      reportText: {
        fontSize: Typography.fontSize.sm,
        fontFamily: Typography.fontFamily.bold,
      },
})