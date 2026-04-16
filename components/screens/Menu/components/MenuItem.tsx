import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { MoreItem } from './data';
import { useRouter } from 'expo-router';
const PRIMARY_COLOR = '#1e1c1b'; // Dark brown/black for buttons
const SECONDARY_COLOR = '#ff9900'; // Orange for points icon and accents
const TEXT_COLOR = '#333';


const MoreMenuItem: React.FC<MoreItem> = ({ label, icon, iconBgColor, iconColor, labelColor, tier }) => {
  const router = useRouter();
  const handlePress = () => {
    if (label === 'Personal Information') {
      router.push('/more');
    }
    else if (label === 'Account Details') {
      router.push('/more/account-details');
    }
    else if (label === 'Account Limit') {
      router.push('/more/account-limit');
    }
    else if (label === 'Support') {
      //@ts-ignore
      router.push('/more/support');
    }
    else if (label === 'Settings') {
      router.push('/more/settings');
    }
    else if (label === 'Logout') {
      router.replace('/(auth)/login');
    }
  };



  return (
    <TouchableOpacity style={styles.moreItemRow} onPress={handlePress}>
      <View style={[styles.moreIconWrapper, { backgroundColor: iconBgColor }]}>
        <Ionicons name={icon} size={22} color={iconColor} />
      </View>
      <Text style={[styles.moreItemLabel, labelColor ? { color: labelColor } : {}]}>{label}</Text>
      <View style={styles.moreItemRight}>
        {tier && (
          <View style={[styles.tierTag, { marginRight: 10, backgroundColor: SECONDARY_COLOR }]}>
            <Text style={styles.tierText}>{tier}</Text>
          </View>
        )}
        <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
      </View>
    </TouchableOpacity>
  );

}
  
export default MoreMenuItem;

const styles = StyleSheet.create({

      moreItemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f5f5f5',
      },
      moreIconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
      },
      moreItemLabel: {
        flex: 1,
        fontSize: 16,
        color: TEXT_COLOR,
        fontWeight: '500',
      },
      moreItemRight: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      tierTag: {
        backgroundColor: SECONDARY_COLOR,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        alignSelf: 'flex-start',
        marginTop: 2,
      },
      tierText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: PRIMARY_COLOR,
      },
})