import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Payment from "@/components/screens/Cards/Payment";

const PaymentDetails = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Payment />
    </SafeAreaView>
  );
};

export default PaymentDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
});
