import { Ionicons } from '@expo/vector-icons';
const PRIMARY_COLOR = '#1e1c1b'; // Dark brown/black for buttons
const SECONDARY_COLOR = '#ff9900'; // Orange for points icon and accents


export interface MoreItem {
    id: string;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    iconBgColor: string;
    iconColor: string;
    labelColor?: string;
    tier?: string;
  }

export const moreData: MoreItem[] = [
    { id: '1', label: 'Personal Information', icon: 'person-circle-outline', iconBgColor: '#fef1e5', iconColor: PRIMARY_COLOR },
    { id: '2', label: 'Account Details', icon: 'business-outline', iconBgColor: '#fef1e5', iconColor: PRIMARY_COLOR },
    { id: '3', label: 'Account Limit', icon: 'infinite-outline', iconBgColor: '#fef1e5', iconColor: SECONDARY_COLOR, tier: 'Tier 1' },
    { id: '4', label: 'Support', icon: 'help-circle-outline', iconBgColor: '#fef1e5', iconColor: SECONDARY_COLOR },
    { id: '5', label: 'Settings', icon: 'options-outline', iconBgColor: '#fef1e5', iconColor: PRIMARY_COLOR },
    { id: '6', label: 'Logout', icon: 'log-out-outline', iconBgColor: '#fef1e5', iconColor: '#ff5c5c', labelColor: '#ff5c5c' },
  ];