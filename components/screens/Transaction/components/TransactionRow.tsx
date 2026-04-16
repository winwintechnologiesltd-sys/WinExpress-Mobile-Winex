import { Ionicons } from '@expo/vector-icons';
import { Text, View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Transaction } from './data';
import { useRouter } from 'expo-router';



const iconMap = {
    send: "paper-plane-outline",
    card: "card-outline",
    add: "add",
  } as const



const TransactionRow = ({ item }: { item: Transaction }) => {
  const router = useRouter()

  const handlePress = () => {
    router.push({
      pathname: '/tranx',
      params: { id: item.id }
    });
  };
  const isCredit = item.amount > 0;

  return (
      <TouchableOpacity style={styles.row} onPress={handlePress}>
        <View style={styles.iconWrapper}>
          <Ionicons
            name={iconMap[item.type]}
            size={20}
            color="#E6953A"
          />
        </View>
  
        <View style={styles.rowContent}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
  
        <Text
          style={[
            styles.amount,
            isCredit ? styles.credit : styles.debit,
          ]}
        >
          {isCredit ? "+" : "-"}₦{Math.abs(item.amount).toLocaleString()}
        </Text>
      </TouchableOpacity>
    )
  }

  export default TransactionRow;

  const styles = StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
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