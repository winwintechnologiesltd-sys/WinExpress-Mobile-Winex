import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '@/constants/Typography';
import { Colors } from '@/constants/Color';
import Points from '@/assets/svg/image';
import { useRouter } from 'expo-router';



const PointsPage = () => {
  const router = useRouter()

  const handleViewPoints = () => {
    router.push('/transfer/points');
  }
  return (
    <View style={styles.pointsCard}>
    <View style={styles.pointsContainer}>
      <Text style={styles.pointsText}>
        <Text style={styles.pointsHighlight}>3000</Text> points earned
      </Text>
      <TouchableOpacity style={styles.viewPointsButton} onPress={handleViewPoints}>
        <Text style={styles.viewPointsText}>View points</Text>
        <Ionicons name="chevron-forward-outline" size={16} color={Colors.text.body} style={{ marginLeft: 4 }} />
      </TouchableOpacity>
    </View>

   
    <Points />
  </View>

  )
}

export default PointsPage

const styles = StyleSheet.create({
    pointsCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: Colors.gray[4],
      marginHorizontal: Typography.fontSize.sm,
      padding: Typography.fontSize.sm,
      borderRadius: 12,
      marginBottom: 30,
      overflow: 'hidden',
    },
    pointsContainer: {
      flex: 1,
    },
    pointsText: {
      fontSize: 16,
      color: Colors.text.body,
    },
    pointsHighlight: {
      fontWeight: 'bold',
      color: Colors.text.title,
    },
    viewPointsButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    viewPointsText: {
      fontSize: 14,
      color: 'gray',
    },
})