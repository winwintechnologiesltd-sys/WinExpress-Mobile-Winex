import React, { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import FilterDropdown from "@/components/FilterDropdown"
import SECTIONS from "./components/data"
import TransactionRow from "./components/TransactionRow"



const TransactionPage = () => {
    const [showFilter, setShowFilter] = useState(false)

  return (
    <View style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transactions</Text>
        <TouchableOpacity onPress={() => setShowFilter(true)}>
          <Ionicons name="filter-outline" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent} showsVerticalScrollIndicator={false}>
      <FlatList
        data={SECTIONS}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View>
            <Text style={styles.sectionTitle}>{item.title}</Text>
            {item.data.map((tx) => (
              <TransactionRow key={tx.id} item={tx} />
            ))}
          </View>
        )}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        contentContainerStyle={styles.listContent}
      />

      </ScrollView>

   

<FilterDropdown
  visible={showFilter}
  onClose={() => setShowFilter(false)}
/>

    </View>
  )
}

export default TransactionPage


const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    scrollView: {
      flex: 1,
    },
    scrollViewContent: {
      paddingBottom: 40,
    },
  
    /* Header */
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    //   paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: "#EEE",
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: "600",
      color: "#111",
    },
  
    /* Sections */
    listContent: {
      paddingBottom: 40,
    },
    sectionTitle: {
      marginTop: 24,
      marginBottom: 12,
      fontSize: 16,
      color: "#9CA3AF",
      fontWeight: "500",
    },
  
    /* Row */
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 14,
    },
    iconWrapper: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: "#FFF4E5",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 14,
    },
    rowContent: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      color: "#333",
      marginBottom: 4,
    },
    time: {
      fontSize: 14,
      color: "#9CA3AF",
    },
  
    /* Amount */
    amount: {
      fontSize: 16,
      fontWeight: "600",
    },
    debit: {
      color: "#3F3F3F",
    },
    credit: {
      color: "#3B8E2D",
    },
  })
  
