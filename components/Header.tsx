// components/Header.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';

interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  backButtonStyle?: ViewStyle;
  backIconColor?: string;
  backIconSize?: number;
  showBorderBottom?: boolean;
  titleAlignment?: 'left' | 'center';
}

const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = true,
  onBackPress,
  rightComponent,
  containerStyle,
  titleStyle,
  backButtonStyle,
  backIconColor,
  backIconSize = 24,
  showBorderBottom = false,
  titleAlignment = 'left',
}) => {
  const { colors } = useTheme();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    }
  };

  const getTitleAlignment = () => {
    if (titleAlignment === 'center') {
      return styles.titleCenter;
    }
    return styles.titleLeft;
  };

  return (
    <View
      style={[
        styles.container,
        showBorderBottom && styles.borderBottom,
        containerStyle,
      ]}
    >
      <View style={styles.content}>
        {/* Left Section - Back Button */}
        <View style={styles.leftSection}>
          {showBackButton && (
            <TouchableOpacity
              onPress={handleBackPress}
              style={[styles.backButton, backButtonStyle]}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel="Go back"
              accessibilityRole="button"
            >
              <Ionicons
                name="arrow-back"
                size={backIconSize}
                color={backIconColor || colors.text.title}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Middle Section - Title */}
        <View style={[styles.middleSection, { flex: titleAlignment === 'center' ? 1 : 0 }]}>
          <Text
            style={[
              styles.title,
              getTitleAlignment(),
              { color: colors.text.title },
              titleStyle,
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
            accessibilityRole="header"
          >
            {title}
          </Text>
        </View>

        {/* Right Section - Optional Component */}
        <View style={styles.rightSection}>
          {rightComponent || <View style={styles.placeholder} />}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 56,
    justifyContent: 'center',
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flex: 0.15,
    alignItems: 'flex-start',
  },
  middleSection: {
    flex: 0.7,
    justifyContent: 'center',
  },
  rightSection: {
    flex: 0.15,
    alignItems: 'flex-end',
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  },
  titleLeft: {
    textAlign: 'left',
  },
  titleCenter: {
    textAlign: 'center',
  },
  placeholder: {
    width: 32, // Same as back button for balance
  },
});

export default Header;