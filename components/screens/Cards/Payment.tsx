import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import Header from "@/components/Header";
import { useRouter } from "expo-router";
import PinModal from "../PinModal";

const Payment = () => {
  const router = useRouter();
  const [showPinModal, setShowPinModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // const handleConfirmPayment = () => {
  //   router.push("/cards/payment-success");
  // };

  const handleConfirmPayment = () => {
    // Show PIN modal instead of directly routing
    setShowPinModal(true);
  };

  const handlePinSubmit = async (pin: string) => {
    try {
      setIsProcessing(true);
      
      // Log the PIN (in production, you would verify this with your backend)
      console.log("PIN entered for payment:", pin);
      
      // TODO: Add your PIN verification logic here
      // Example: const isValid = await verifyPin(pin);
      // if (!isValid) {
      //   showToast("Invalid PIN", "error");
      //   return;
      // }
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // If PIN is valid, route to success page
      router.push("/cards/payment-success");

      setShowPinModal(false);

      
    } catch (error) {
      console.error("Payment error:", error);
      // Handle error (show toast, etc.)
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePinModalClose = () => {
    setShowPinModal(false);
  };

  return (
    <View style={styles.container}>
      <Header title="Confirm Payment" showBackButton={true} titleAlignment="left" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Winex Balance Section */}
        <View style={styles.balanceCard}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoV}>V</Text>
            </View>
            <Text style={styles.logoText}>Express</Text>
          </View>
          <View style={styles.balanceInfo}>
            <Text style={styles.balanceLabel}>Winex Balance</Text>
            <Text style={styles.balanceAmount}>₦24,000</Text>
          </View>
        </View>

        {/* Total Payment Amount */}
        <View style={styles.totalContainer}>
          <Text style={styles.totalAmount}>₦5,000</Text>
        </View>

        {/* Payment Breakdown */}
        <View style={styles.breakdownCard}>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Card Cost</Text>
            <Text style={styles.breakdownValue}>₦2,000</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Service charge</Text>
            <Text style={styles.breakdownValue}>₦1,500</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Delivery fee</Text>
            <Text style={styles.breakdownValue}>₦1,500</Text>
          </View>
        </View>
      </ScrollView>

      {/* Confirm Payment Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirmPayment}
        >
          <Text style={styles.confirmButtonText}>Confirm payment</Text>
        </TouchableOpacity>
      </View>

        {/* PIN Modal */}
        <PinModal
        visible={showPinModal}
        onClose={handlePinModalClose}
        onComplete={handlePinSubmit}
        title="Enter PIN to Confirm"
        subtitle="Please enter your 4-digit PIN to confirm payment of ₦5,000"
        pinLength={4}
        showCloseButton={true}
        allowDismiss={true}
      />
    </View>
  );
};

export default Payment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 100,
  },
  balanceCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    flexDirection: "row",
    alignItems: "center",
  },
  logoContainer: {
    marginRight: 12,
    alignItems: "center",
  },
  logo: {
    width: 40,
    height: 40,
    backgroundColor: "#1E1C1B",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  logoV: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFA500",
  },
  logoText: {
    fontSize: 10,
    fontWeight: "500",
    color: "#111827",
  },
  balanceInfo: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
  },
  totalContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  totalAmount: {
    fontSize: 48,
    fontWeight: "700",
    color: "#111827",
  },
  breakdownCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 16,
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  breakdownLabel: {
    fontSize: 16,
    color: "#6B7280",
  },
  breakdownValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  confirmButton: {
    backgroundColor: "#1E1C1B",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
