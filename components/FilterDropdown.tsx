// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const FilterDropdown = () => {
//   return (
//     <View>
//       <Text>FilterDropdown</Text>
//     </View>
//   )
// }

// export default FilterDropdown

// const styles = StyleSheet.create({})


import { Modal, Pressable, StyleSheet, Text, View } from "react-native"

const FilterDropdown = ({
  visible,
  onClose,
}: {
  visible: boolean
  onClose: () => void
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View style={styles.dropdown}>
          <Text style={styles.filterTitle}>Date Range</Text>

          <View style={styles.dateRow}>
            <Text style={styles.label}>Start Date</Text>
            <Text style={styles.value}>02-03-2024</Text>
          </View>

          <View style={styles.dateRow}>
            <Text style={styles.label}>End Date</Text>
            <Text style={styles.value}>02-03-2025</Text>
          </View>

          <View style={styles.applyButton}>
            <Text style={styles.applyButtonText}>Apply</Text>
          </View>
        </View>
      </Pressable>
    </Modal>
  )
}

export default FilterDropdown

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    paddingTop: 100,
    paddingRight: 16,
  },
  
  dropdown: {
    width: 220,
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  
  filterTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "#111",
  },
  
  dateRow: {
    marginBottom: 12,
  },
  
  label: {
    fontSize: 13,
    color: "#9CA3AF",
    marginBottom: 4,
  },
  
  value: {
    fontSize: 14,
    color: "#111",
    fontWeight: "500",
  },

  applyButton: {
    backgroundColor: "#1E1C1B",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  
  applyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFF",
  },
})
  