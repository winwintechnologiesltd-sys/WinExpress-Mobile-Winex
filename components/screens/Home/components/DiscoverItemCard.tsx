import { Image, Text, TouchableOpacity, View, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.45;
const PRIMARY_COLOR = '#1e1c1b'; // Dark brown/black for buttons
const SECONDARY_COLOR = '#ff9900'; // Orange for points icon and accents
const LIGHT_BACKGROUND = '#fcf8f3'; // Very light background for service icons
const TEXT_COLOR = '#333';
const SUCCESS_GREEN = '#4CAF50';
const DEBIT_RED = '#DC3545';
const SCREEN_PADDING_HORIZONTAL = 20;

interface DiscoverItem {
    id: string;
    title: string;
    imageUri: string;
    cashback: string;
  }

  export const discoverData: DiscoverItem[] = [
    { id: '1', title: 'Chicken Republic', imageUri: 'https://placehold.co/400x300/ff7f50/ffffff?text=Food', cashback: '20% cashback' },
    { id: '2', title: 'Mary\'s Flora', imageUri: 'https://placehold.co/400x300/8fbc8f/ffffff?text=Plants', cashback: '35% cashback' },
    { id: '3', title: 'Car Wash', imageUri: 'https://placehold.co/400x300/add8e6/000000?text=Car', cashback: '15% cashback' },
  ];
  

  const DiscoverItemCard: React.FC<DiscoverItem> = ({ title, imageUri, cashback }) => (
    <TouchableOpacity style={styles.discoverCard}>
      <Image
        source={{ uri: imageUri }}
        style={styles.discoverImage}
      />
      <View style={styles.cashbackTag}>
        <Text style={styles.cashbackText}>{cashback}</Text>
      </View>
      <Text style={styles.discoverTitle}>{title}</Text>
    </TouchableOpacity>
  );

  export default DiscoverItemCard;

  const styles = StyleSheet.create({
  
      discoverCard: {
        width: CARD_WIDTH,
        height: CARD_WIDTH * 1.2,
        backgroundColor: '#fff',
        borderRadius: 12,
        marginRight: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      },
      discoverImage: {
        width: '100%',
        height: '70%',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
      },
      cashbackTag: {
        position: 'absolute',
        top: '60%', // Adjust position to be on the image boundary
        left: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
      },
      cashbackText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
      },
      discoverTitle: {
        padding: 8,
        fontSize: 14,
        fontWeight: '500',
        color: PRIMARY_COLOR,
      },
    
  })