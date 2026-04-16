import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import PaymentSucessful from "@/components/screens/Cards/PaymentSucessful";

const PaymentSuccessPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <PaymentSucessful />
    </SafeAreaView>
  );
};

export default PaymentSuccessPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
});
