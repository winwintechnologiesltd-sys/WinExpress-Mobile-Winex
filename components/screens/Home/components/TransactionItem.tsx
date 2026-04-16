import { Ionicons } from '@expo/vector-icons';
import { Text, View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Colors } from '../../../../constants/Color';
import { Typography } from '../../../../constants/Typography';

const { width } = Dimensions.get('window');


interface Transaction {
    id: string;
    description: string;
    time: string;
    amount: string;
    type: 'credit' | 'debit';
    icon: keyof typeof Ionicons.glyphMap;
  }
  
  export const transactionData: Transaction[] = [
    { id: '1', description: 'Sent money to John Ahm...', time: '07:40 pm', amount: '-₦3,000', type: 'debit', icon: 'paper-plane-outline' },
    { id: '2', description: 'Card Payment at Molabat...', time: '04:30 pm', amount: '-₦3,000', type: 'debit', icon: 'card-outline' },
    { id: '3', description: 'Card Payment at Molabat...', time: '04:30 pm', amount: '-₦3,000', type: 'debit', icon: 'card-outline' },
    { id: '4', description: 'Money added from Danny...', time: '04:30 pm', amount: '+₦3,000', type: 'credit', icon: 'add-circle-outline' },
  ];
  

  const TransactionItem: React.FC<Transaction> = ({ description, time, amount, type, icon }) => {
    const isCredit = type === 'credit';
    return (
      <TouchableOpacity style={styles.transactionRow}>
        <View style={styles.transactionIconContainer}>
          <Ionicons
            name={icon}
            size={20}
            color={isCredit ? Colors.success.text : Colors.secondary.orange}
          />
        </View>
        <View style={styles.transactionDetails}>
          <Text style={styles.transactionDescription}>{description}</Text>
          <Text style={styles.transactionTime}>{time}</Text>
        </View>
        <Text
          style={[
            styles.transactionAmount,
            { color: isCredit ? Colors.success.text : Colors.text.body },
          ]}
        >
          {amount}
        </Text>
      </TouchableOpacity>
    );
  };


  export default TransactionItem;

  const styles = StyleSheet.create({
    transactionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: Colors.gray["3"],
    },
    transactionIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: Colors.info.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 15,
    },
    transactionDetails: {
      flex: 1,
    },
    transactionDescription: {
      fontSize: 14,
      fontWeight: '500',
      color: Colors.text.body,
    },
    transactionTime: {
      fontSize: 12,
      color: Colors.gray["2"],
      marginTop: 2,
    },
    transactionAmount: {
      fontSize: 16,
      fontWeight: '600',
    },
  })