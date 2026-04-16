

import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View, StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../../../../constants/Color';
import { Typography } from '../../../../constants/Typography';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.45;
const PRIMARY_COLOR = '#1e1c1b'; // Dark brown/black for buttons
const SECONDARY_COLOR = '#ff9900'; // Orange for points icon and accents
const LIGHT_BACKGROUND = '#fcf8f3'; // Very light background for service icons
const TEXT_COLOR = '#333';
const SUCCESS_GREEN = '#4CAF50';
const DEBIT_RED = '#DC3545';
const SCREEN_PADDING_HORIZONTAL = 20;

  interface Service {
    id: string;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
  }
  

  export const serviceData: Service[] = [
    { id: '1', label: 'Airtime', icon: 'call-outline' },
    { id: '2', label: 'Data', icon: 'wifi-outline' },
    { id: '3', label: 'TV', icon: 'tv-outline' },
    { id: '4', label: 'Bills', icon: 'receipt-outline' },
  ];
  

  const ServiceItem: React.FC<Service> = ({ label, icon }) => {
    const router = useRouter();
    const handlePress = () => {
      if (label === 'Airtime') {
        router.push('/transfer/airtime');
      }
      else if (label === 'Data') {

        // router.push('/transfer/data');
      }
      else if (label === 'TV') {
        // router.push('/transfer/tv');
      }
      else if (label === 'Bills') {
        // router.push('/transfer/bills');
      }
    };
    return    (
      <TouchableOpacity style={styles.serviceContainer} onPress={handlePress}>
        <View style={styles.serviceIconWrapper}>
          <Ionicons name={icon} size={22} color={Colors.text.body} />
        </View>
        <Text style={styles.serviceLabel}>{label}</Text>
      </TouchableOpacity>
    );
  }
    
 

  export default ServiceItem;

  const styles = StyleSheet.create({
          serviceContainer: {
            alignItems: 'center',
            width: '23%', 
          },
          serviceIconWrapper: {
            backgroundColor: Colors.warning.border,
            padding: 15,
            borderRadius: 12,
            marginBottom: 5,
            aspectRatio: 1,
            justifyContent: 'center',
            alignItems: 'center',
          },
          serviceLabel: {
            fontSize: Typography.fontSize.sm,
            color: Colors.text.body,
            fontWeight: '500',
          },
  })